import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { MongoClient, ObjectId } from 'mongodb';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB configuration
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const MONGODB_DATABASE = process.env.MONGODB_DATABASE || (() => {
  try {
    const uri = new URL(MONGODB_URI);
    const dbName = uri.pathname.replace(/^\//, '').split('?')[0];
    return dbName || 'natvoicedb';
  } catch {
    return 'natvoicedb';
  }
})();
const LEAD_REVIEW_PASSWORD = process.env.LEAD_REVIEW_PASSWORD || 'natvoice-durga';
const NOTIFICATION_EMAILS = (process.env.NOTIFICATION_EMAILS || 'support@natvoice.store,admin@natvoice.store,pdsaiprasad1193@gmail.com')
  .split(',')
  .map(e => e.trim())
  .filter(Boolean);

let dbClient = null;
let db = null;

// Resend SMTP configuration
const resendSMTPPort = Number(process.env.RESEND_SMTP_PORT || 587);
const resendSMTPConfig = {
  host: process.env.RESEND_SMTP_HOST || 'smtp.resend.com',
  port: resendSMTPPort,
  secure: process.env.RESEND_SMTP_SECURE
    ? process.env.RESEND_SMTP_SECURE === 'true'
    : resendSMTPPort === 465,
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 10000,
  auth: {
    user: process.env.RESEND_SMTP_USER || 'resend',
    pass: process.env.RESEND_API_KEY || ''
  }
};

// Create Resend transporter if API key is provided
const resendTransporter = resendSMTPConfig.auth.pass
  ? nodemailer.createTransport(resendSMTPConfig)
  : null;

function requireLeadReviewAuth(req, res, next) {
  const providedPassword = req.headers['x-lead-review-password'];

  if (!providedPassword || providedPassword !== LEAD_REVIEW_PASSWORD) {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized access. Provide the lead review password.'
    });
  }

  return next();
}

async function sendEmail({ to, subject, html, replyTo }) {
  if (!resendTransporter) {
    console.warn('Resend SMTP is not configured. Skipping email send.');
    return { skipped: true, reason: 'SMTP_NOT_CONFIGURED' };
  }

  const recipients = Array.isArray(to) ? to : [to];

  await resendTransporter.sendMail({
    from: `NatVoice <${process.env.RESEND_FROM_EMAIL || 'noreply@natvoice.in'}>`,
    to: recipients.join(', '),
    replyTo: replyTo || process.env.RESEND_FROM_EMAIL || 'noreply@natvoice.in',
    subject,
    html
  });

  return { skipped: false, reason: null };
}

function buildLeadEmailHtml(lead) {
  return `
    <div style="font-family: sans-serif; padding: 24px; color: #1e293b;">
      <h2 style="color: #0f172a; margin-bottom: 16px;">New Enterprise Contact Request</h2>
      <p><strong>Name:</strong> ${lead.full_name || 'N/A'}</p>
      <p><strong>Work Email:</strong> ${lead.work_email || 'N/A'}</p>
      <p><strong>Phone:</strong> ${lead.phone_number || 'N/A'} (${lead.normalized_phone || 'N/A'})</p>
      <p><strong>Company:</strong> ${lead.company_name || 'N/A'}</p>
      <p><strong>Website:</strong> ${lead.company_website || 'N/A'}</p>
      <p><strong>Interest:</strong> ${lead.interest || 'AI Voicebot'}</p>
      <p><strong>Monthly Volume:</strong> ${lead.monthly_call_volume || 'Not specified'}</p>
      <br />
      <p><strong>Use Case:</strong></p>
      <p style="white-space: pre-wrap; background: #f8fafc; padding: 12px; border-radius: 8px;">${lead.use_case || 'N/A'}</p>
      <hr style="margin: 20px 0; border-color: #e2e8f0;" />
      <p style="font-size: 12px; color: #64748b;">5-Minute Demo Used: ${lead.trial_used ? 'Yes (' + (lead.trial_seconds_used || 0) + 's)' : 'No'}</p>
    </div>
  `;
}

// -------------------------------------------------------------
// Email template for generic “Thank you” messages (e.g., sign‑in)
// -------------------------------------------------------------
function buildThankYouEmailHtml({ name }) {
  return `
    <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.08);">
      <div style="background: #0f172a; padding: 24px; text-align: center;">
        <img src="https://www.natvoice.in/natvoice-logo.png" alt="NatVoice Logo" style="height: 48px; display: block; margin: 0 auto; object-fit: contain;">
      </div>

      <div style="padding: 32px; color: #1e293b; line-height: 1.6;">
      
        <p style="font-size: 16px; margin: 0 0 16px;">Hello ${name || 'there'},</p>

        <p style="font-size: 16px; margin: 0 0 16px;">
          Thank you for signing up with <strong>NatVoice</strong>. We’re excited to have you with us.
        </p>

        <p style="font-size: 16px; margin: 0 0 16px;">
          We have received your details successfully, and our team will review your information and get back to you shortly.
        </p>

        <p style="font-size: 16px; margin: 0 0 16px;">
          If you have any questions in the meantime, please feel free to contact our support team.
        </p>

        <p style="font-size: 16px; margin: 0;">
          Best regards,<br>
          <strong>NatVoice Support</strong>
        </p>
      </div>
    </div>
  `;
}


// Phone Number Normalization Utility
export function normalizePhoneNumber(phone) {
  if (!phone || typeof phone !== 'string') return '';
  // Strip non-digit characters except leading '+'
  let cleaned = phone.replace(/[\s\-\(\)\.]/g, '');

  if (cleaned.startsWith('00')) {
    cleaned = '+' + cleaned.slice(2);
  } else if (cleaned.startsWith('0') && cleaned.length > 10) {
    cleaned = '+' + cleaned.slice(1);
  }

  if (!cleaned.startsWith('+')) {
    if (cleaned.length === 10) {
      cleaned = '+91' + cleaned; // default region formatting for 10-digit numbers
    } else {
      cleaned = '+' + cleaned;
    }
  }
  return cleaned;
}

// Database Connection Helper
async function getDb() {
  if (db) return db;
  try {
    dbClient = new MongoClient(MONGODB_URI);
    await dbClient.connect();
    db = dbClient.db(MONGODB_DATABASE);

    // Initialize Collections & Indexes
    await db.collection('voice_demo_trials').createIndex({ normalized_phone: 1 }, { unique: true });
    await db.collection('contact_leads').createIndex({ work_email: 1 });
    await db.collection('contact_leads').createIndex({ normalized_phone: 1 });
    await db.collection('users').createIndex({ email: 1 }, { unique: true });

    console.log(`Connected successfully to MongoDB database: ${MONGODB_DATABASE}`);
    return db;
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    return null;
  }
}

// Ensure DB is initialized on server startup
getDb().catch(console.error);

// -------------------------------------------------------------
// API 1: Check Phone Number Trial Status
// -------------------------------------------------------------
app.post('/api/demo/check-phone', async (req, res) => {
  try {
    const { phone_number } = req.body;
    if (!phone_number) {
      return res.status(400).json({ error: 'Phone number is required' });
    }

    const normalized_phone = normalizePhoneNumber(phone_number);
    const database = await getDb();

    if (!database) {
      // In case MongoDB isn't connected yet, return default active state with fallback
      return res.json({
        exists: false,
        status: 'NOT_STARTED',
        remaining_seconds: 300,
        total_used_seconds: 0,
        normalized_phone
      });
    }

    const trial = await database.collection('voice_demo_trials').findOne({ normalized_phone });

    if (!trial) {
      return res.json({
        exists: false,
        status: 'NOT_STARTED',
        remaining_seconds: 300,
        total_used_seconds: 0,
        normalized_phone
      });
    }

    const totalAllowed = trial.total_allowed_seconds || 300;
    const totalUsed = trial.total_used_seconds || 0;
    const remaining = Math.max(0, totalAllowed - totalUsed);
    const isCompleted = remaining <= 0 || trial.status === 'COMPLETED' || trial.status === 'BLOCKED';

    return res.json({
      exists: true,
      status: isCompleted && trial.status !== 'MANUALLY_ENABLED' ? 'COMPLETED' : trial.status,
      remaining_seconds: trial.status === 'MANUALLY_ENABLED' ? 300 : remaining,
      total_used_seconds: totalUsed,
      normalized_phone
    });
  } catch (err) {
    console.error('Error in check-phone:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// -------------------------------------------------------------
// API 2: Backend Call Authorization & Reserve Time
// -------------------------------------------------------------
app.post('/api/demo/start-call', async (req, res) => {
  try {
    const { phone_number } = req.body;
    if (!phone_number) {
      return res.status(400).json({ success: false, error: 'Phone number is required' });
    }

    const normalized_phone = normalizePhoneNumber(phone_number);
    if (!normalized_phone || normalized_phone.length < 8) {
      return res.status(400).json({ success: false, error: 'Please enter a valid phone number with country code.' });
    }

    const database = await getDb();
    const now = new Date();

    if (!database) {
      // Fallback if MongoDB is temporarily unavailable
      return res.json({
        success: true,
        normalized_phone,
        allowed_seconds: 300,
        remaining_seconds: 300,
        total_used_seconds: 0,
        status: 'ACTIVE',
        call_id: 'call_' + Date.now()
      });
    }

    let trial = await database.collection('voice_demo_trials').findOne({ normalized_phone });

    if (!trial) {
      const newTrial = {
        phone_number,
        normalized_phone,
        status: 'ACTIVE',
        total_allowed_seconds: 300,
        total_used_seconds: 0,
        remaining_seconds: 300,
        call_count: 1,
        active_call_in_progress: true,
        active_call_start_time: now,
        first_call_at: now,
        last_call_at: now,
        trial_completed_at: null,
        created_at: now,
        updated_at: now
      };
      try {
        await database.collection('voice_demo_trials').insertOne(newTrial);
        trial = newTrial;
      } catch (insertErr) {
        trial = await database.collection('voice_demo_trials').findOne({ normalized_phone });
      }
    }

    const totalAllowed = trial.total_allowed_seconds || 300;
    const totalUsed = trial.total_used_seconds || 0;
    const remaining = Math.max(0, totalAllowed - totalUsed);

    // Hard Check 1: Has the user consumed all 5 minutes?
    if ((remaining <= 0 || trial.status === 'COMPLETED' || trial.status === 'BLOCKED') && trial.status !== 'MANUALLY_ENABLED') {
      return res.status(403).json({
        success: false,
        error: 'TRIAL_EXHAUSTED',
        message: 'Your 5-minute voice demo has already been used.',
        remaining_seconds: 0,
        status: 'COMPLETED'
      });
    }

    // Race Condition Prevention: Multiple tabs or rapid clicks
    if (trial.active_call_in_progress && trial.active_call_start_time) {
      const secondsSinceStart = (now.getTime() - new Date(trial.active_call_start_time).getTime()) / 1000;
      if (secondsSinceStart < 15) {
        return res.status(409).json({
          success: false,
          error: 'CALL_IN_PROGRESS',
          message: 'A call is already active for this phone number. Please wait a moment.',
          remaining_seconds: remaining,
          status: trial.status
        });
      }
    }

    const callId = 'call_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);

    // Update trial status to ACTIVE and lock concurrent calls
    await database.collection('voice_demo_trials').updateOne(
      { normalized_phone },
      {
        $set: {
          status: 'ACTIVE',
          active_call_in_progress: true,
          active_call_start_time: now,
          last_call_at: now,
          updated_at: now
        },
        $inc: { call_count: 1 }
      }
    );

    return res.json({
      success: true,
      normalized_phone,
      allowed_seconds: trial.status === 'MANUALLY_ENABLED' ? 300 : remaining,
      total_used_seconds: totalUsed,
      remaining_seconds: trial.status === 'MANUALLY_ENABLED' ? 300 : remaining,
      status: 'ACTIVE',
      call_id: callId
    });

  } catch (err) {
    console.error('Error in start-call:', err);
    return res.status(500).json({ success: false, error: 'Failed to initiate call demo authorization.' });
  }
});

// -------------------------------------------------------------
// API 3: Update Call Usage & Enforce 5-Minute Hard Cutoff
// -------------------------------------------------------------
app.post('/api/demo/update-call', async (req, res) => {
  try {
    const { phone_number, duration_seconds, is_final } = req.body;
    if (!phone_number) {
      return res.status(400).json({ error: 'Phone number is required' });
    }

    const normalized_phone = normalizePhoneNumber(phone_number);
    const database = await getDb();
    if (!database) {
      return res.json({ success: true, remaining_seconds: 300 });
    }

    const trial = await database.collection('voice_demo_trials').findOne({ normalized_phone });
    if (!trial) {
      return res.status(404).json({ error: 'Trial record not found' });
    }

    const addedDuration = Math.max(0, parseInt(duration_seconds) || 0);
    const totalAllowed = trial.total_allowed_seconds || 300;
    const currentUsed = trial.total_used_seconds || 0;
    const newTotalUsed = Math.min(totalAllowed, currentUsed + addedDuration);
    const remaining = Math.max(0, totalAllowed - newTotalUsed);
    const isCompleted = remaining <= 0;

    const setFields = {
      total_used_seconds: newTotalUsed,
      remaining_seconds: remaining,
      status: isCompleted ? 'COMPLETED' : (trial.status === 'MANUALLY_ENABLED' ? 'MANUALLY_ENABLED' : 'ACTIVE'),
      updated_at: new Date()
    };

    if (is_final) {
      setFields.active_call_in_progress = false;
    }

    if (isCompleted) {
      setFields.status = 'COMPLETED';
      setFields.trial_completed_at = new Date();
      setFields.active_call_in_progress = false;
    }

    await database.collection('voice_demo_trials').updateOne(
      { normalized_phone },
      { $set: setFields }
    );

    return res.json({
      success: true,
      remaining_seconds: remaining,
      total_used_seconds: newTotalUsed,
      status: setFields.status
    });

  } catch (err) {
    console.error('Error updating call duration:', err);
    return res.status(500).json({ error: 'Failed to update call session' });
  }
});

// -------------------------------------------------------------
// API 4: Contact Form Capture & Save to MongoDB (contact_leads)
// -------------------------------------------------------------
app.post('/api/contact/submit', async (req, res) => {
  try {
    const {
      full_name,
      work_email,
      phone_number,
      company_name,
      company_website,
      interest,
      monthly_call_volume,
      use_case
    } = req.body;

    if (!full_name || !work_email || !phone_number || !company_name) {
      return res.status(400).json({
        success: false,
        error: 'Please fill in all required fields (Name, Email, Phone, Company).'
      });
    }

    const normalized_phone = normalizePhoneNumber(phone_number);
    const database = await getDb();

    let trialUsed = false;
    let trialSecondsUsed = 0;

    if (database) {
      const trial = await database.collection('voice_demo_trials').findOne({ normalized_phone });
      if (trial) {
        trialUsed = (trial.total_used_seconds > 0);
        trialSecondsUsed = trial.total_used_seconds || 0;
      }
    }

    const leadDocument = {
      full_name: full_name.trim(),
      work_email: work_email.trim().toLowerCase(),
      phone_number: phone_number.trim(),
      normalized_phone,
      company_name: company_name.trim(),
      company_website: (company_website || '').trim(),
      interest: interest || 'AI Voicebot',
      monthly_call_volume: monthly_call_volume || 'Not specified',
      use_case: (use_case || '').trim(),
      source: 'website_demo_contact',
      trial_used: trialUsed,
      trial_seconds_used: trialSecondsUsed,
      email_status: 'pending',
      email_sent_at: null,
      created_at: new Date(),
      updated_at: new Date()
    };

    let insertedLead = null;

    if (database) {
      insertedLead = await database.collection('contact_leads').insertOne(leadDocument);
      leadDocument._id = insertedLead.insertedId;
    }

    // Fire-and-forget notification emails for both support and the user
    void Promise.allSettled([
      sendEmail({
        to: NOTIFICATION_EMAILS,
        subject: `New Enterprise Lead: ${full_name} (${company_name})`,
        replyTo: work_email,
        html: buildLeadEmailHtml(leadDocument)
      }),
      sendEmail({
        to: work_email,
        replyTo: 'support@natvoice.store',
        subject: 'Thank you for choosing NatVoice',
        html: buildThankYouEmailHtml({ name: full_name || 'there' })
      })
    ]).then((results) => {
      results.forEach((result, index) => {
        if (result.status === 'rejected') {
          console.warn(
            index === 0 ? 'Support contact lead email notification failed (non-fatal):' : 'User contact lead email notification failed (non-fatal):',
            result.reason?.message || result.reason
          );
        }
      });

      const supportResult = results[0];
      const skipped = (supportResult.status === 'fulfilled' && supportResult.value && supportResult.value.skipped);

      if (database && insertedLead) {
        database.collection('contact_leads').updateOne(
          { _id: insertedLead.insertedId },
          {
            $set: {
              email_status: skipped ? 'pending' : 'sent',
              email_sent_at: skipped ? null : new Date(),
              updated_at: new Date()
            }
          }
        ).catch(updateErr => console.warn('Failed to update lead email_status:', updateErr.message));
      }
    });

    return res.status(200).json({
      success: true,
      message: 'Thanks — we have received your request. Our team will get in touch with you shortly.'
    });

  } catch (err) {
    console.error('Error in contact form submission:', err);
    return res.status(500).json({
      success: false,
      error: 'Unable to submit request right now. Please try again.'
    });
  }
});

app.get('/api/contact/leads', requireLeadReviewAuth, async (req, res) => {
  try {
    const database = await getDb();
    if (!database) {
      return res.status(503).json({ success: false, error: 'Database connection failed' });
    }

    const [contactLeads, users] = await Promise.all([
      database.collection('contact_leads').find({}).sort({ created_at: -1 }).toArray(),
      database.collection('users').find({}).sort({ created_at: -1 }).toArray()
    ]);

    const normalizedLeads = [...contactLeads, ...users].map((lead) => {
      const normalizedLead = {
        ...lead,
        _id: lead._id.toString(),
        full_name: lead.full_name || lead.name || 'N/A',
        work_email: lead.work_email || lead.email || 'N/A',
        phone_number: lead.phone_number || lead.normalized_phone || 'N/A',
        company_name: lead.company_name || lead.company || 'N/A',
        interest: lead.interest || 'Signup / Interested',
        monthly_call_volume: lead.monthly_call_volume || 'Not specified',
        trial_used: Boolean(lead.trial_used),
        trial_seconds_used: lead.trial_seconds_used || 0,
        email_status: lead.email_status || 'pending',
        source: lead.source || 'signup',
        created_at: lead.created_at ? lead.created_at.toISOString() : null,
        updated_at: lead.updated_at ? lead.updated_at.toISOString() : null,
        email_sent_at: lead.email_sent_at ? lead.email_sent_at.toISOString() : null
      };

      return normalizedLead;
    });

    normalizedLeads.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));

    return res.json({
      success: true,
      leads: normalizedLeads
    });
  } catch (error) {
    console.error('Error fetching contact leads:', error);
    return res.status(500).json({ success: false, error: 'Unable to fetch leads right now.' });
  }
});

app.post('/api/contact/leads/:id/send-email', requireLeadReviewAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const database = await getDb();

    if (!database) {
      return res.status(503).json({ success: false, error: 'Database connection failed' });
    }

    const lead = await database.collection('contact_leads').findOne({ _id: new ObjectId(id) })
      || await database.collection('users').findOne({ _id: new ObjectId(id) });

    if (!lead) {
      return res.status(404).json({ success: false, error: 'Lead not found.' });
    }

    const emailResult = await sendEmail({
      to: 'support@natvoice.in',
      subject: `New Enterprise Lead: ${lead.full_name || lead.name} (${lead.company_name || lead.company || 'No company'})`,
      replyTo: lead.work_email || lead.email,
      html: buildLeadEmailHtml({
        ...lead,
        full_name: lead.full_name || lead.name,
        work_email: lead.work_email || lead.email,
        phone_number: lead.phone_number || lead.normalized_phone,
        company_name: lead.company_name || lead.company,
        interest: lead.interest || 'Signup / Interested',
        monthly_call_volume: lead.monthly_call_volume || 'Not specified',
        trial_used: Boolean(lead.trial_used),
        trial_seconds_used: lead.trial_seconds_used || 0,
        use_case: lead.use_case || 'N/A'
      })
    });

    const collectionName = await database.collection('contact_leads').findOne({ _id: new ObjectId(id) })
      ? 'contact_leads'
      : 'users';

    await database.collection(collectionName).updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          email_status: emailResult.skipped ? 'pending' : 'sent',
          email_sent_at: emailResult.skipped ? null : new Date(),
          updated_at: new Date()
        }
      }
    );

    return res.json({
      success: true,
      skipped: emailResult.skipped,
      message: emailResult.skipped
        ? 'Lead saved, but the automatic email is not configured yet. Please configure SMTP and retry.'
        : 'Manual follow-up email sent successfully.'
    });
  } catch (error) {
    console.error('Error manually sending lead email:', error);
    return res.status(500).json({ success: false, error: 'Unable to send manual follow-up email.' });
  }
});

// Original email fallback route
app.post('/api/send', async (req, res) => {
  const { name, email, message } = req.body;
  try {
    await sendEmail({
      to: NOTIFICATION_EMAILS,
      replyTo: email,
      subject: `New Contact Request from ${name}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p>${message}</p>`
    });

    return res.status(200).json({ success: true, message: 'Message sent successfully.' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// -------------------------------------------------------------
// API 5: User Signup (Saves to MongoDB)
// -------------------------------------------------------------
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, phone, company } = req.body;
    if (!email || !phone) {
      return res.status(400).json({ success: false, error: 'Email and phone are required' });
    }

    const database = await getDb();
    if (!database) {
      return res.status(500).json({ success: false, error: 'Database connection failed' });
    }

    const normalized_phone = normalizePhoneNumber(phone);
    const userDoc = {
      name: name || '',
      email: email.trim().toLowerCase(),
      phone_number: phone,
      normalized_phone,
      company: company || '',
      created_at: new Date()
    };

    // Check if user exists
    const existing = await database.collection('users').findOne({ email: userDoc.email });
    if (existing) {
      return res.status(409).json({ success: false, error: 'User with this email already exists' });
    }

    const result = await database.collection('users').insertOne(userDoc);

    // Fire-and-forget notification emails so the signup response is not blocked by slow SMTP responses.
    void Promise.allSettled([
      sendEmail({
        to: NOTIFICATION_EMAILS,
        replyTo: userDoc.email,
        subject: `New User Signup: ${userDoc.name || 'Customer'} (${userDoc.company || 'No company'})`,
        html: `
          <div style="font-family: sans-serif; padding: 24px; color: #1e293b;">
            <h2 style="color: #0f172a; margin-bottom: 16px;">New User Signup</h2>
            <p><strong>Name:</strong> ${userDoc.name || 'N/A'}</p>
            <p><strong>Email:</strong> ${userDoc.email}</p>
            <p><strong>Phone:</strong> ${userDoc.phone_number} (${userDoc.normalized_phone})</p>
            <p><strong>Company:</strong> ${userDoc.company || 'N/A'}</p>
            <p><strong>Created At:</strong> ${new Date(userDoc.created_at).toISOString()}</p>
          </div>
        `
      }),
      sendEmail({
        to: userDoc.email,
        replyTo: 'support@natvoice.store',
        subject: 'Thank you for choosing NatVoice',
        html: buildThankYouEmailHtml({ name: userDoc.name || 'there' })
      })
    ]).then((results) => {
      results.forEach((result, index) => {
        if (result.status === 'rejected') {
          console.warn(
            index === 0 ? 'Support signup email notification failed (non-fatal):' : 'User signup email notification failed (non-fatal):',
            result.reason?.message || result.reason
          );
        }
      });
    });

    return res.status(201).json({ success: true, message: 'Signup successful', userId: result.insertedId });
  } catch (err) {
    console.error('Signup error:', err);
    return res.status(500).json({ success: false, error: 'Internal server error during signup' });
  }
});

// -------------------------------------------------------------
// API 6: Test Call Wrapper
// -------------------------------------------------------------
app.post('/api/test-call', async (req, res) => {
  try {
    const { phone_number, name } = req.body;
    if (!phone_number) {
      return res.status(400).json({ success: false, error: 'Phone number is required' });
    }
    const normalized_phone = normalizePhoneNumber(phone_number);

    // Wrapper logic: here you call the user's actual external API to initiate the call
    // For now, simulating the external API call
    console.log(`Initiating test call to ${normalized_phone} for ${name || 'user'}`);

    // Example wrapper call:
    /*
    const externalResponse = await fetch('YOUR_API_ENDPOINT_HERE', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer YOUR_TOKEN' },
      body: JSON.stringify({ to: normalized_phone, text: "Hello, this is a test call." })
    });
    const externalData = await externalResponse.json();
    */
    const loginResponse = await fetch(
      'https://natvoice.store/api/v1/auth/login',
      {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify({
          email: 'super@admin.com',
          password: 'durga@super',
          "role": "super-admin"
        })
      }
    );

    const loginData = await loginResponse.json();

    const accessToken = loginData.token || loginData.access_token;

    if (!loginResponse.ok || !accessToken) {
      console.error('LOGIN FAILED');
      console.error('Status:', loginResponse.status);
      console.error('Response:', JSON.stringify(loginData, null, 2));

      throw new Error(
        `Login failed (${loginResponse.status}): ${JSON.stringify(loginData)}`
      );
    }

    // Now initiate the call via Asterisk Vobiz on station 1001
    const externalResponse = await fetch(
      'https://natvoice.store/api/v1/live-calls/trigger',
      {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },

        body: JSON.stringify({
          phone_number: normalized_phone,
          station_id: '1001',
          customer_name: name || 'Demo User',
          voicebot_id: '3df53dcf-b033-4cc7-8c03-3d5e6a813e5e',
          provider: 'vobiz'
        })
      }
    );

    const externalData = await externalResponse.json();

    if (!externalResponse.ok) {
      console.error('========== LIVE CALL TRIGGER FAILED ==========');
      console.error('Status:', externalResponse.status);
      console.error('Response:', JSON.stringify(externalData, null, 2));
      console.error('==============================================');

      throw new Error(
        `Live call trigger failed (${externalResponse.status}): ${JSON.stringify(externalData)}`
      );
    }

    console.log('Call initiated successfully:', externalData);

    // Notify team about test call request via email
    void sendEmail({
      to: NOTIFICATION_EMAILS,
      subject: `Live Test Call Triggered: ${normalized_phone} (${name || 'Demo User'})`,
      html: `
        <div style="font-family: sans-serif; padding: 24px; color: #1e293b;">
          <h2 style="color: #0f172a; margin-bottom: 16px;">Live Test Call Triggered</h2>
          <p><strong>Phone Number:</strong> ${normalized_phone}</p>
          <p><strong>Name:</strong> ${name || 'Demo User'}</p>
          <p><strong>Time:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
          <p><strong>Call SID:</strong> ${externalData.call_sid || 'N/A'}</p>
          <p><strong>Provider:</strong> Vobiz Asterisk (Station 1001)</p>
        </div>
      `
    });

    return res.json({
      success: true,
      message: 'Test call initiated successfully',
      normalized_phone,
      call_sid: externalData.call_sid
    });
  }
  // catch (err) {
  //   console.error('Test call error:', err);
  //   return res.status(500).json({ success: false, error: 'Failed to initiate test call' });
  // }
  catch (err) {
    console.error('========== TEST CALL ERROR ==========');
    console.error('Message:', err?.message);
    console.error('Stack:', err?.stack);
    console.error('=====================================');

    return res.status(500).json({
      success: false,
      error: 'Failed to initiate test call',
      message: err?.message || 'Unknown error'
    });
  }
});

// Serve static build files in production
app.use(express.static(path.join(__dirname, 'dist')));

app.get('/contact.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'contact.js'));
});

// SPA fallback routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});
  const PRIMARY_PORT = process.env.PORT || 2025;
  app.listen(PRIMARY_PORT, () => {
    console.log(`NatVoice backend server running on primary port ${PRIMARY_PORT}`);
  });

  // Also bind port 2000 for legacy compatibility
  if (Number(PRIMARY_PORT) !== 2000) {
    try {
      app.listen(2000, () => {
        console.log(`NatVoice backend server also listening on port 2000`);
      });
    } catch (err) {
      console.warn('Fallback port 2000 bind error:', err.message);
    }
  }
