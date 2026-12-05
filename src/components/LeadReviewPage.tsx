import React, { useEffect, useState } from 'react';
import LoadingSpinner from './LoadingSpinner';
import { ArrowLeft, CheckCircle2, Mail, RefreshCw, Send, Users } from 'lucide-react';

interface Lead {
  _id: string;
  full_name: string;
  work_email: string;
  phone_number: string;
  company_name: string;
  company_website?: string;
  interest: string;
  monthly_call_volume: string;
  use_case?: string;
  trial_used: boolean;
  trial_seconds_used: number;
  email_status: 'pending' | 'sent';
  email_sent_at?: string | null;
  created_at: string;
}

export const LeadReviewPage: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [sendingId, setSendingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch('/api/contact/leads', {
        headers: {
          'x-lead-review-password': password
        }
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to load leads');
      }

      setLeads(data.leads || []);
      setIsUnlocked(true);
    } catch (err) {
      console.error('Load leads failed:', err);
      setError(err instanceof Error ? err.message : 'Unable to load leads.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleSendEmail = async (leadId: string) => {
    try {
      setSendingId(leadId);
      setMessage('');
      setError('');

      const response = await fetch(`/api/contact/leads/${leadId}/send-email`, {
        method: 'POST',
        headers: {
          'x-lead-review-password': password
        }
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to send follow-up email');
      }

      setMessage(data.message || 'Email sent successfully.');
      await fetchLeads();
    } catch (err) {
      console.error('Manual send failed:', err);
      setError(err instanceof Error ? err.message : 'Unable to send email.');
    } finally {
      setSendingId(null);
    }
  };

  const pendingLeads = leads.filter((lead) => lead.email_status !== 'sent');
  const sentLeads = leads.filter((lead) => lead.email_status === 'sent');

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!password.trim()) {
      setError('Please enter the private password.');
      return;
    }

    await fetchLeads();
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-8 shadow-2xl">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">Private access</p>
            <h1 className="mt-2 text-2xl font-bold text-white">Lead Review Portal</h1>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-500 focus:outline-none"
                placeholder="Enter private review password"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-500"
            >
              Unlock review page
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <button
              type="button"
              onClick={() => (window.location.href = '/')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800 mb-3"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to site
            </button>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Interested Leads Review</h1>
            <p className="mt-2 text-sm text-slate-600">Review captured prospects and manually send follow-up emails when the automatic notification flow is unavailable.</p>
          </div>
          <button
            type="button"
            onClick={fetchLeads}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3 mb-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-brand-50 p-2 text-brand-700">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">Total leads</p>
                <p className="text-2xl font-bold text-slate-900">{leads.length}</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-amber-50 p-2 text-amber-700">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">Pending</p>
                <p className="text-2xl font-bold text-slate-900">{pendingLeads.length}</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-2 text-emerald-700">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">Sent</p>
                <p className="text-2xl font-bold text-slate-900">{sentLeads.length}</p>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            {message}
          </div>
        )}

        {loading ? <LoadingSpinner /> : leads.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600 shadow-sm">
            No interested leads have been captured yet.
          </div>
        ) : (
          <div className="space-y-4">
            {leads.map((lead) => (
              <div key={lead._id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-semibold text-slate-900">{lead.full_name}</h2>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                          lead.email_status === 'sent'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {lead.email_status === 'sent' ? 'Email sent' : 'Pending'}
                      </span>
                    </div>

                    <div className="grid gap-2 text-sm text-slate-600 md:grid-cols-2">
                      <p><strong className="text-slate-800">Email:</strong> {lead.work_email}</p>
                      <p><strong className="text-slate-800">Phone:</strong> {lead.phone_number}</p>
                      <p><strong className="text-slate-800">Company:</strong> {lead.company_name}</p>
                      <p><strong className="text-slate-800">Interest:</strong> {lead.interest}</p>
                      <p><strong className="text-slate-800">Monthly volume:</strong> {lead.monthly_call_volume}</p>
                      <p><strong className="text-slate-800">Demo used:</strong> {lead.trial_used ? `${lead.trial_seconds_used}s` : 'No'}</p>
                    </div>

                    {lead.company_website && (
                      <p className="text-sm text-slate-600">
                        <strong className="text-slate-800">Website:</strong> {lead.company_website}
                      </p>
                    )}

                    {lead.use_case && (
                      <div className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                        <strong className="text-slate-800">Use case:</strong>
                        <p className="mt-1 whitespace-pre-wrap">{lead.use_case}</p>
                      </div>
                    )}

                    <p className="text-xs text-slate-500">
                      Captured: {new Date(lead.created_at).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 lg:items-end">
                    {lead.email_status === 'sent' ? (
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
                        Sent on {lead.email_sent_at ? new Date(lead.email_sent_at).toLocaleString() : 'recently'}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSendEmail(lead._id)}
                        disabled={sendingId === lead._id}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-60"
                      >
                        <Send className="w-4 h-4" />
                        {sendingId === lead._id ? 'Sending...' : 'Send follow-up email'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
