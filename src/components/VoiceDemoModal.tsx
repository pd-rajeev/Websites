import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  PhoneCall, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  PhoneOff, 
  Mic, 
  Building2, 
  Mail, 
  User, 
  Globe, 
  ShieldCheck
} from 'lucide-react';

interface VoiceDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPhone?: string;
  initialMode?: 'demo' | 'contact';
}

export const VoiceDemoModal: React.FC<VoiceDemoModalProps> = ({
  isOpen,
  onClose,
  initialPhone = '',
  initialMode = 'demo'
}) => {
  // Modal step state: 'phone' | 'calling' | 'blocked' | 'contact' | 'submitted'
  const [step, setStep] = useState<'phone' | 'calling' | 'blocked' | 'contact' | 'submitted'>('phone');
  
  // Phone form state
  const [phoneNumber, setPhoneNumber] = useState(initialPhone);
  const [userName, setUserName] = useState('');
  const [userCountry, setUserCountry] = useState('India (+91)');
  const [phoneError, setPhoneError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Call & Trial state (Backend enforcement source of truth)
  const [callId, setCallId] = useState<string | null>(null);
  const [totalAllowedSeconds, setTotalAllowedSeconds] = useState(300); // 5 minutes
  const [remainingSeconds, setRemainingSeconds] = useState(300);
  const [elapsedCallSeconds, setElapsedCallSeconds] = useState(0);
  const [show30sWarning, setShow30sWarning] = useState(false);
  const [isCallEnding, setIsCallEnding] = useState(false);

  // Contact form state
  const [contactForm, setContactForm] = useState({
    fullName: '',
    workEmail: '',
    phone: '',
    companyName: '',
    companyWebsite: '',
    interest: 'AI Voice Calling (Inbound/Outbound)',
    monthlyVolume: '1000-5000',
    useCase: ''
  });
  const [contactError, setContactError] = useState('');
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);

  // Interval timer ref for backend sync
  const timerRef = useRef<any>(null);

  // Reset or prefill when modal opens
  useEffect(() => {
    if (isOpen) {
      if (initialPhone) {
        setPhoneNumber(initialPhone);
        setContactForm(prev => ({ ...prev, phone: initialPhone }));
      }
      if (initialMode === 'contact') {
        setStep('contact');
      } else {
        // If initial mode is demo, check phone status if available
        if (initialPhone) {
          checkPhoneStatus(initialPhone);
        } else {
          setStep('phone');
        }
      }
    } else {
      stopCallTimer();
    }
  }, [isOpen, initialPhone, initialMode]);

  // Handle phone format & sync with contact form
  const handlePhoneChange = (val: string) => {
    setPhoneNumber(val);
    setPhoneError('');
    setContactForm(prev => ({ ...prev, phone: val }));
  };

  // Check backend for existing trial status
  const checkPhoneStatus = async (phone: string) => {
    try {
      const res = await fetch('/api/demo/check-phone', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone_number: phone })
      });
      const data = await res.json();
      if (data.status === 'COMPLETED' || data.remaining_seconds <= 0) {
        setRemainingSeconds(0);
        setStep('blocked');
      } else {
        setRemainingSeconds(data.remaining_seconds || 300);
      }
    } catch (err) {
      console.warn('Backend check status fallback:', err);
    }
  };

  // Start Voicebot Trial Call (Calls backend authorization)
  // const handleStartCall = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (!phoneNumber.trim()) {
  //     setPhoneError('Please enter your phone number to start the demo call.');
  //     return;
  //   }

  //   setIsLoading(true);
  //   setPhoneError('');

  //   try {
  //     const response = await fetch('/api/demo/start-call', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify({ phone_number: phoneNumber })
  //     });

  //     const data = await response.json();

  //     if (!response.ok || !data.success) {
  //       if (data.error === 'TRIAL_EXHAUSTED' || data.status === 'COMPLETED') {
  //         setRemainingSeconds(0);
  //         setStep('blocked');
  //       } else if (data.error === 'CALL_IN_PROGRESS') {
  //         setPhoneError('A test call is already active for this number. Please wait or try again.');
  //       } else {
  //         setPhoneError(data.message || data.error || 'Failed to start demo call. Please try again.');
  //       }
  //       setIsLoading(false);
  //       return;
  //     }

  //     // Backend authorized call!
  //     setCallId(data.call_id);
  //     const remaining = data.remaining_seconds;
  //     setRemainingSeconds(remaining);
  //     setTotalAllowedSeconds(300);
  //     setElapsedCallSeconds(0);
  //     setShow30sWarning(remaining <= 30 && remaining > 0);
  //     setStep('calling');

  //     // Start live countdown timer
  //     startCallTimer(remaining);

  //   } catch (err) {
  //     console.error('Call initiation error:', err);
  //     setPhoneError('Network error connecting to NatVoice calling engine. Please try again.');
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };
const handleStartCall = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!phoneNumber.trim()) {
    setPhoneError('Please enter your phone number to start the demo call.');
    return;
  }

  setIsLoading(true);
  setPhoneError('');

  try {
    // STEP 1: Reserve/authorize the demo call
    const response = await fetch('/api/demo/start-call', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone_number: phoneNumber
      })
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      if (
        data.error === 'TRIAL_EXHAUSTED' ||
        data.status === 'COMPLETED'
      ) {
        setRemainingSeconds(0);
        setStep('blocked');
      } else if (data.error === 'CALL_IN_PROGRESS') {
        setPhoneError(
          'A test call is already active for this number. Please wait or try again.'
        );
      } else {
        setPhoneError(
          data.message ||
          data.error ||
          'Failed to start demo call. Please try again.'
        );
      }

      setIsLoading(false);
      return;
    }

    // STEP 2: Actually initiate the phone call
    const callResponse = await fetch('/api/test-call', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone_number: phoneNumber,
        name: userName || 'Demo User'
      })
    });

    const callData = await callResponse.json();

    if (!callResponse.ok || !callData.success) {
      console.error('Actual call initiation failed:', callData);

      // Release the reservation because the real call failed
      await fetch('/api/demo/update-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone_number: phoneNumber,
          duration_seconds: 0,
          is_final: true
        })
      });

      setPhoneError(
        callData.message ||
        callData.error ||
        'Failed to initiate the actual phone call. Please try again.'
      );

      setIsLoading(false);
      return;
    }

    // STEP 3: Call successfully initiated
    console.log('Actual call initiated:', callData);

    setCallId(data.call_id);

    const remaining = data.remaining_seconds;

    setRemainingSeconds(remaining);
    setTotalAllowedSeconds(300);
    setElapsedCallSeconds(0);
    setShow30sWarning(remaining <= 30 && remaining > 0);
    setStep('calling');

    // STEP 4: Start live countdown timer
    startCallTimer(remaining);

  } catch (err) {
    console.error('Call initiation error:', err);

    setPhoneError(
      'Network error connecting to NatVoice calling engine. Please try again.'
    );
  } finally {
    setIsLoading(false);
  }
};
  // Timer function for live call
  const startCallTimer = (initialRemaining: number) => {
    stopCallTimer();

    let currentRemaining = initialRemaining;
    let elapsed = 0;

    timerRef.current = setInterval(async () => {
      elapsed += 1;
      currentRemaining = Math.max(0, currentRemaining - 1);

      setElapsedCallSeconds(elapsed);
      setRemainingSeconds(currentRemaining);

      // Warning alert trigger at 30 seconds
      if (currentRemaining <= 30 && currentRemaining > 0) {
        setShow30sWarning(true);
      }

      // Periodic backend usage update every 10 seconds
      if (elapsed % 10 === 0 && currentRemaining > 0) {
        syncCallUsageToBackend(10, false);
      }

      // Hard Cutoff at 0 seconds
      if (currentRemaining <= 0) {
        stopCallTimer();
        setIsCallEnding(true);
        await syncCallUsageToBackend(10, true);
        setTimeout(() => {
          setIsCallEnding(false);
          setStep('blocked');
        }, 1500);
      }
    }, 1000);
  };

  const stopCallTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  // Sync consumed seconds to server MongoDB record
  const syncCallUsageToBackend = async (secondsUsed: number, isFinal: boolean) => {
    try {
      await fetch('/api/demo/update-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone_number: phoneNumber,
          call_id: callId,
          duration_seconds: secondsUsed,
          is_final: isFinal
        })
      });
    } catch (err) {
      console.warn('Call usage sync warning:', err);
    }
  };

  // User manually hangs up call
  const handleHangup = async () => {
    stopCallTimer();
    setIsLoading(true);
    await syncCallUsageToBackend(elapsedCallSeconds % 10 || 1, true);
    setIsLoading(false);

    // If remaining time is 0, show blocked screen, otherwise offer contact form or back
    if (remainingSeconds <= 0) {
      setStep('blocked');
    } else {
      setStep('blocked');
    }
  };

  // Submit Business Contact Form to MongoDB (`contact_leads`)
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.fullName || !contactForm.workEmail || !contactForm.phone || !contactForm.companyName) {
      setContactError('Please fill in all required fields (Name, Work Email, Phone, Company).');
      return;
    }

    setIsSubmittingContact(true);
    setContactError('');

    try {
      const response = await fetch('/api/contact/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: contactForm.fullName,
          work_email: contactForm.workEmail,
          phone_number: contactForm.phone,
          company_name: contactForm.companyName,
          company_website: contactForm.companyWebsite,
          interest: contactForm.interest,
          monthly_call_volume: contactForm.monthlyVolume,
          use_case: contactForm.useCase
        })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setStep('submitted');
      } else {
        setContactError(data.error || 'Failed to submit request. Please try again.');
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      setContactError('Network error submitting contact request. Please try again.');
    } finally {
      setIsSubmittingContact(false);
    }
  };

  // Helper formatting for MM:SS
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 text-slate-900 box-border">
        
        {/* Top Modal Navigation Header */}
        <div className="bg-slate-900 text-white p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white font-bold shadow-xs shrink-0">
              <PhoneCall className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg text-white leading-tight">
                {step === 'phone' && 'Test AI Voicebot — 5-Min Trial'}
                {step === 'calling' && 'AI Voicebot — Live Call Demo'}
                {step === 'blocked' && 'NatVoice Trial Status'}
                {step === 'contact' && 'Connect With NatVoice'}
                {step === 'submitted' && 'Request Confirmation'}
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                {step === 'phone' && 'Real-time AI Calling Experience'}
                {step === 'calling' && 'RTP Audio &bull; Sub-200ms Latency'}
                {step === 'blocked' && 'Demo limit reached'}
                {step === 'contact' && 'Enterprise Voice & SIP Setup'}
                {step === 'submitted' && 'Saved to NatVoice System'}
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: PHONE NUMBER ENTRY & 5-MINUTE TRIAL RULES */}
        {step === 'phone' && (
          <div className="p-6 space-y-5">
            <div className="p-4 bg-brand-50/80 border border-brand-200 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-brand-900">
                <Clock className="w-4 h-4 text-brand-600 shrink-0" />
                <span>Try a real AI voice conversation with NatVoice</span>
              </div>
              <p className="text-xs text-brand-950/80 leading-relaxed">
                Get up to <strong>5 minutes of test calling</strong> to experience natural AI voice responses, instant interruption handling, and dynamic knowledge lookup live on your phone.
              </p>
            </div>

            {phoneError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{phoneError}</span>
              </div>
            )}

            <form onSubmit={handleStartCall} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Phone Number <span className="text-rose-500">*</span>
                </label>
                <div className="flex gap-2">
                  <input 
                    type="tel"
                    placeholder="+91 98765 43210 or +1 (555) 000-0000"
                    value={phoneNumber}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-3 text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
                <p className="text-[11px] text-slate-500 mt-1 font-mono">
                  Include country code (+91, +1, +44, etc.) for instant automated dispatch.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Your Name (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="Alex Morgan" 
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600" 
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Country / Region</label>
                  <select 
                    value={userCountry}
                    onChange={(e) => setUserCountry(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600"
                  >
                    <option>India (+91)</option>
                    <option>United States (+1)</option>
                    <option>United Kingdom (+44)</option>
                    <option>United Arab Emirates (+971)</option>
                    <option>Other International</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="btn-primary w-full py-3.5 text-xs font-bold justify-center bg-brand-600 hover:bg-brand-700 shadow-md disabled:opacity-50"
                >
                  {isLoading ? (
                    <span>Verifying Demo Allowance...</span>
                  ) : (
                    <>
                      <span>Test Voicebot Now</span>
                      <PhoneCall className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Backend Enforced 5-Min Limit
                </span>
                <span>No Credit Card Required</span>
              </div>
            </form>
          </div>
        )}

        {/* STEP 2: LIVE CALLING TIMER SCREEN */}
        {step === 'calling' && (
          <div className="p-6 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold font-mono">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span>AI Voicebot — Live ● Connected</span>
            </div>

            {/* Audio Signal Pulse */}
            <div className="w-20 h-20 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center mx-auto shadow-inner border-2 border-brand-300 relative">
              <Mic className="w-9 h-9 animate-pulse" />
              <div className="absolute inset-0 rounded-full border-4 border-brand-500/20 animate-ping" />
            </div>

            <div className="space-y-1">
              <h4 className="text-xl font-bold text-slate-900">
                Calling <span className="font-mono text-brand-700">{phoneNumber}</span>
              </h4>
              <p className="text-xs text-slate-500">
                Pick up your phone to converse with NatVoice Inbound Support AI.
              </p>
            </div>

            {/* Dual Timer UI Box */}
            <div className="p-4 bg-slate-900 text-white rounded-2xl border border-slate-800 space-y-3">
              <div className="grid grid-cols-2 gap-4 text-center divide-x divide-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">Call Duration</span>
                  <span className="text-xl font-extrabold font-mono text-slate-100">
                    {formatTime(elapsedCallSeconds)} / {formatTime(totalAllowedSeconds)}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">Remaining Demo Time</span>
                  <span className={`text-xl font-extrabold font-mono ${remainingSeconds <= 30 ? 'text-amber-400 animate-pulse' : 'text-emerald-400'}`}>
                    {formatTime(remainingSeconds)}
                  </span>
                </div>
              </div>

              {/* Visual Progress Bar */}
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${remainingSeconds <= 30 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                  style={{ width: `${Math.max(0, Math.min(100, (remainingSeconds / totalAllowedSeconds) * 100))}%` }}
                />
              </div>
            </div>

            {/* 30-Second Warning Notification */}
            {show30sWarning && (
              <div className="p-3 bg-amber-50 border border-amber-300 rounded-xl text-xs text-amber-800 flex items-center justify-center gap-2 font-semibold animate-pulse">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Your demo will end in 30 seconds.</span>
              </div>
            )}

            {isCallEnding && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 font-bold">
                Your 5-minute demo has ended. Terminating call...
              </div>
            )}

            <div className="pt-2">
              <button
                onClick={handleHangup}
                disabled={isLoading}
                className="btn-primary w-full py-3 text-xs bg-rose-600 hover:bg-rose-700 border-rose-600 justify-center shadow-md"
              >
                <PhoneOff className="w-4 h-4" />
                <span>End Call Demo</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: DEMO BLOCKED / TRIAL COMPLETED UI */}
        {step === 'blocked' && (
          <div className="p-6 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-brand-50 border border-brand-200 text-brand-600 flex items-center justify-center mx-auto">
              <Clock className="w-8 h-8 text-brand-600" />
            </div>

            <div className="space-y-2">
              <h4 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Your free voice demo is complete.
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
                You've used your 5-minute NatVoice test calling allowance. Want to see how NatVoice can be deployed for your business phone lines & workflows?
              </p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-left space-y-2 text-xs text-slate-700">
              <span className="font-bold text-slate-900 block">Next Steps for Your Business:</span>
              <ul className="space-y-1.5 list-disc list-inside text-slate-600">
                <li>Deploy custom AI Voicebots on Twilio, Exotel, or SIP trunks</li>
                <li>Connect knowledge bases & CRM webhooks</li>
                <li>Set up real-time inbound & outbound AI calling queues</li>
              </ul>
            </div>

            <div className="space-y-2 pt-2">
              <button 
                onClick={() => setStep('contact')}
                className="btn-primary w-full py-3.5 text-xs font-bold justify-center bg-brand-600 hover:bg-brand-700 shadow-md"
              >
                <span>Connect With NatVoice</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button 
                onClick={onClose}
                className="btn-secondary w-full py-2.5 text-xs justify-center"
              >
                Back to Platform
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: ENTERPRISE BUSINESS CONTACT CAPTURE FORM */}
        {step === 'contact' && (
          <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            <div className="space-y-1">
              <h4 className="text-xl font-bold text-slate-900">
                Want to use NatVoice for your business?
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tell us a little about your business and we'll help you explore the right voice, calling, chatbot, and integration setup.
              </p>
            </div>

            {contactError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{contactError}</span>
              </div>
            )}

            <form onSubmit={handleContactSubmit} className="space-y-3 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    <input 
                      type="text" 
                      required 
                      placeholder="John Doe"
                      value={contactForm.fullName}
                      onChange={(e) => setContactForm({ ...contactForm, fullName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600" 
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Work Email <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    <input 
                      type="email" 
                      required 
                      placeholder="john@company.com"
                      value={contactForm.workEmail}
                      onChange={(e) => setContactForm({ ...contactForm, workEmail: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600" 
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="+91 98765 43210"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600 font-mono" 
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Company Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    <input 
                      type="text" 
                      required 
                      placeholder="Acme Enterprises"
                      value={contactForm.companyName}
                      onChange={(e) => setContactForm({ ...contactForm, companyName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600" 
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">I'm interested in</label>
                  <select 
                    value={contactForm.interest}
                    onChange={(e) => setContactForm({ ...contactForm, interest: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600"
                  >
                    <option value="AI Voice Calling (Inbound/Outbound)">AI Voice Calling (Inbound/Outbound)</option>
                    <option value="Bulk Scheduled Calling Campaigns">Bulk Scheduled Calling Campaigns</option>
                    <option value="Customized WhatsApp Business Bot">Customized WhatsApp Business Bot</option>
                    <option value="Automated SMS & Web Chat">Automated SMS & Web Chat</option>
                    <option value="Complete Business Communication Suite">Complete Business Communication Suite</option>
                    <option value="Other / Custom Solution">Other / Custom Solution</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Approx. Monthly Call Volume</label>
                  <select 
                    value={contactForm.monthlyVolume}
                    onChange={(e) => setContactForm({ ...contactForm, monthlyVolume: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600"
                  >
                    <option value="1000-5000">1,000 – 5,000 minutes</option>
                    <option value="5000-25000">5,000 – 25,000 minutes</option>
                    <option value="25000-100000">25,000 – 100,000 minutes</option>
                    <option value="100000+">100,000+ enterprise minutes</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Company Website (Optional)</label>
                <div className="relative">
                  <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  <input 
                    type="url" 
                    placeholder="https://company.com"
                    value={contactForm.companyWebsite}
                    onChange={(e) => setContactForm({ ...contactForm, companyWebsite: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600" 
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Tell us about your use case</label>
                <textarea 
                  rows={3}
                  placeholder="Describe your telephony stack, expected inbound/outbound workflow..."
                  value={contactForm.useCase}
                  onChange={(e) => setContactForm({ ...contactForm, useCase: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600 resize-none"
                />
              </div>

              <div className="pt-2">
                <button 
                  type="submit" 
                  disabled={isSubmittingContact}
                  className="btn-primary w-full py-3.5 text-xs font-bold justify-center bg-brand-600 hover:bg-brand-700 shadow-md disabled:opacity-50"
                >
                  {isSubmittingContact ? (
                    <span>Saving Business Request...</span>
                  ) : (
                    <>
                      <span>Connect With NatVoice</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 5: SUCCESSFUL SUBMISSION STATE */}
        {step === 'submitted' && (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-emerald-600" />
            </div>

            <div className="space-y-2">
              <h4 className="text-2xl font-bold text-slate-900">
                Thanks — we've received your request.
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                Our Telephony Solutions team will get in touch with you shortly to configure your enterprise voicebot & SIP sandbox environment.
              </p>
            </div>

            <div className="pt-4">
              <button 
                onClick={onClose}
                className="btn-primary w-full py-3 text-xs justify-center"
              >
                Return to Website
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
