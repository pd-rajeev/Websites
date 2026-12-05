import React, { useState } from 'react';
import { X, PhoneCall, ArrowRight, CheckCircle2, Sparkles, Loader2, UserPlus } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialAction?: string;
}

export const GetStartedModal: React.FC<ModalProps> = ({ isOpen, onClose, initialAction = 'get-started' }) => {
  const [submitted, setSubmitted] = useState(false);
  const [phoneSubmitted, setPhoneSubmitted] = useState(false);
  const [testPhoneNumber, setTestPhoneNumber] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  });

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      
      if (response.ok && data.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(data.error || 'Signup failed');
      }
    } catch (err) {
      setErrorMessage('Network error, please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSimulateCall = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testPhoneNumber) return;
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/test-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone_number: testPhoneNumber })
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setPhoneSubmitted(true);
      } else {
        setErrorMessage(data.error || 'Test call failed');
      }
    } catch (err) {
      setErrorMessage('Network error, please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-elevated max-w-lg w-full relative animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Top Header */}
        <div className="bg-slate-900 text-white p-6 rounded-t-2xl border-b border-slate-800 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${initialAction === 'signin' ? 'bg-accent-blue' : 'bg-brand-600'} flex items-center justify-center text-white font-bold`}>
              {initialAction === 'signin' ? <UserPlus className="w-5 h-5" /> : <PhoneCall className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">
                {initialAction === 'talk-sales' ? 'Talk to Solutions Team' : initialAction === 'signin' ? 'Sign In / Sign Up' : 'NatVoice Enterprise Access'}
              </h3>
              <p className="text-xs text-slate-400">Deploy AI voicebots & real-time calling</p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-slate-900">Account Created Successfully</h4>
              <p className="text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                Welcome to NatVoice Enterprise. Your details have been saved, and our team will provision your sandbox credentials shortly.
              </p>
              <button onClick={onClose} className="btn-primary w-full mt-4">
                Close
              </button>
            </div>
          ) : phoneSubmitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center mx-auto animate-pulse">
                <PhoneCall className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900">Initiating Test Call...</h4>
              <p className="text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                Calling <strong className="text-slate-900 font-mono">{testPhoneNumber}</strong> via NatVoice Voicebot. Please pick up to experience real-time AI speech synthesis.
              </p>
              <div className="p-3 bg-slate-50 rounded-xl text-xs font-mono text-slate-500 border border-slate-200">
                SIP Channel Stream: Active &bull; Sub-200ms Latency
              </div>
              <button onClick={() => setPhoneSubmitted(false)} className="btn-secondary w-full">
                Test Another Number
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* Quick Test Call Widget inside modal */}
              {initialAction !== 'signin' && (
                <div className="p-4 bg-brand-50 border border-brand-200 rounded-xl space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-brand-800">
                    <Sparkles className="w-4 h-4 text-brand-600" />
                    Try Instant AI Voice Call Demonstration
                  </div>
                  <p className="text-xs text-brand-900/80">
                    Enter your number below to receive an instant test call from NatVoice AI Support Agent.
                  </p>
                  <form onSubmit={handleSimulateCall} className="flex gap-2 pt-1">
                    <input 
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={testPhoneNumber}
                      onChange={(e) => setTestPhoneNumber(e.target.value)}
                      required
                      disabled={isSubmitting}
                      className="flex-1 bg-white border border-brand-200 rounded-lg px-3 py-2 text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600 disabled:opacity-50"
                    />
                    <button type="submit" disabled={isSubmitting} className="btn-primary py-2 px-3 text-xs shrink-0 disabled:opacity-50">
                      {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Call Me Now'}
                    </button>
                  </form>
                </div>
              )}

              {initialAction !== 'signin' && (
                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-slate-200" />
                  <span className="flex-shrink mx-4 text-[10px] text-slate-400 font-mono uppercase tracking-wider">Or Register For Access</span>
                  <div className="flex-grow border-t border-slate-200" />
                </div>
              )}

              {errorMessage && (
                <div className="p-3 bg-red-50 text-red-600 text-xs rounded-lg border border-red-200">
                  {errorMessage}
                </div>
              )}

              {/* Full Enterprise Contact / Signup Form */}
              <form onSubmit={handleSubmitForm} className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Full Name</label>
                  <input 
                    type="text" name="name"
                    required value={formData.name} onChange={handleInputChange}
                    placeholder="Jane Doe" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600" 
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Work Email</label>
                    <input 
                      type="email" name="email"
                      required value={formData.email} onChange={handleInputChange}
                      placeholder="jane@company.com" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600" 
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Phone Number</label>
                    <input 
                      type="tel" name="phone"
                      required value={formData.phone} onChange={handleInputChange}
                      placeholder="+1 234 567 890" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Company Name</label>
                    <input 
                      type="text" name="company"
                      value={formData.company} onChange={handleInputChange}
                      placeholder="Acme Corp" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-600" 
                    />
                  </div>
                </div>

                <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-3 mt-2 text-sm justify-center disabled:opacity-75">
                  {isSubmitting ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...</>
                  ) : (
                    <>
                      <span>{initialAction === 'signin' ? 'Register / Submit' : 'Submit Registration'}</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </button>
              </form>

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
