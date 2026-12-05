import { Mail, MessageSquare, Send, CheckCircle, XCircle, Loader2, Phone, UserPlus } from 'lucide-react';
import { useState } from 'react';

export const Contact = () => {
  const [activeTab, setActiveTab] = useState<'signup' | 'test_call'>('signup');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  });
  
  const [testCallData, setTestCallData] = useState({
    phone: '',
    name: ''
  });

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', company: '' });
        setTimeout(() => {
            setStatus('idle');
            // Auto switch to test call tab after successful signup
            setActiveTab('test_call');
        }, 2000);
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Signup failed');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Network error occurred');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleTestCall = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch("/api/test-call", {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            phone_number: testCallData.phone,
            name: testCallData.name 
        })
      });
      
      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Test call failed');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Network error occurred');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (activeTab === 'signup') {
        setFormData(prev => ({ ...prev, [name]: value }));
    } else {
        setTestCallData(prev => ({ ...prev, [name]: value }));
    }
  };

  return (
    <section id="contact" className="py-32 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl font-bold mb-6">Get Started</h2>
            <p className="text-gray-400 text-lg mb-8 max-w-md">
              Sign up for NatVoice Enterprise and experience our AI directly through a real-time voice call demonstration.
            </p>
            
            <div className="space-y-6">
              <div 
                onClick={() => setActiveTab('signup')}
                className={`flex items-center gap-4 group cursor-pointer p-4 rounded-2xl transition-all ${activeTab === 'signup' ? 'bg-white/10 ring-1 ring-white/20' : 'hover:bg-white/5'}`}
              >
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center group-hover:bg-accent-blue/10 transition-colors">
                  <UserPlus className={`w-5 h-5 ${activeTab === 'signup' ? 'text-accent-blue' : 'text-gray-400'}`} />
                </div>
                <div>
                  <p className="font-semibold text-white">1. Create Account</p>
                  <p className="text-sm text-gray-500">Sign up and save your details</p>
                </div>
              </div>
              <div 
                onClick={() => setActiveTab('test_call')}
                className={`flex items-center gap-4 group cursor-pointer p-4 rounded-2xl transition-all ${activeTab === 'test_call' ? 'bg-white/10 ring-1 ring-white/20' : 'hover:bg-white/5'}`}
              >
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center group-hover:bg-accent-purple/10 transition-colors">
                  <Phone className={`w-5 h-5 ${activeTab === 'test_call' ? 'text-accent-purple' : 'text-gray-400'}`} />
                </div>
                <div>
                  <p className="font-semibold text-white">2. Test Call API</p>
                  <p className="text-sm text-gray-500">Receive an instant AI voice call</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-8 md:p-12 rounded-3xl relative overflow-hidden">
            <h3 className="text-2xl font-bold mb-8">
                {activeTab === 'signup' ? 'Sign Up' : 'Initiate Test Call'}
            </h3>
            
            {activeTab === 'signup' ? (
                <form onSubmit={handleSignup} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                      <input 
                        type="text" name="name"
                        value={formData.name} onChange={handleFormChange} required
                        disabled={status === 'sending'}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-blue transition-colors disabled:opacity-50" 
                        placeholder="John Doe" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                      <input 
                        type="email" name="email"
                        value={formData.email} onChange={handleFormChange} required
                        disabled={status === 'sending'}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-blue transition-colors disabled:opacity-50" 
                        placeholder="john@example.com" 
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
                        <input 
                            type="tel" name="phone"
                            value={formData.phone} onChange={handleFormChange} required
                            disabled={status === 'sending'}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-blue transition-colors disabled:opacity-50" 
                            placeholder="+1 234 567 8900" 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Company (Optional)</label>
                        <input 
                            type="text" name="company"
                            value={formData.company} onChange={handleFormChange}
                            disabled={status === 'sending'}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-blue transition-colors disabled:opacity-50" 
                            placeholder="Acme Corp" 
                        />
                    </div>
                  </div>
                  
                  {status === 'error' && errorMessage && (
                      <p className="text-red-400 text-sm">{errorMessage}</p>
                  )}

                  <button 
                    type="submit" disabled={status === 'sending'}
                    className="btn-primary w-full flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === 'idle' && (
                        <>Sign Up <UserPlus className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                    )}
                    {status === 'sending' && (
                        <>Processing... <Loader2 className="w-4 h-4 animate-spin" /></>
                    )}
                    {status === 'success' && (
                        <>Account Created! <CheckCircle className="w-4 h-4" /></>
                    )}
                    {status === 'error' && (
                        <>Failed <XCircle className="w-4 h-4" /></>
                    )}
                  </button>
                </form>
            ) : (
                <form onSubmit={handleTestCall} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number to Call</label>
                      <input 
                        type="tel" name="phone"
                        value={testCallData.phone} onChange={handleFormChange} required
                        disabled={status === 'sending'}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-blue transition-colors disabled:opacity-50" 
                        placeholder="+1 234 567 8900" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Your Name (Optional)</label>
                      <input 
                        type="text" name="name"
                        value={testCallData.name} onChange={handleFormChange}
                        disabled={status === 'sending'}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-blue transition-colors disabled:opacity-50" 
                        placeholder="John Doe" 
                      />
                    </div>

                    {status === 'error' && errorMessage && (
                      <p className="text-red-400 text-sm">{errorMessage}</p>
                    )}

                    <button 
                        type="submit" disabled={status === 'sending'}
                        className="btn-primary w-full flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed bg-accent-purple hover:bg-accent-purple/90"
                    >
                        {status === 'idle' && (
                            <>Call Me Now <Phone className="w-4 h-4 group-hover:rotate-12 transition-transform" /></>
                        )}
                        {status === 'sending' && (
                            <>Initiating Call... <Loader2 className="w-4 h-4 animate-spin" /></>
                        )}
                        {status === 'success' && (
                            <>Call Initiated! <CheckCircle className="w-4 h-4" /></>
                        )}
                        {status === 'error' && (
                            <>Call Failed <XCircle className="w-4 h-4" /></>
                        )}
                    </button>
                </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
