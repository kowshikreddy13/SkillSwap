
import React, { useState } from 'react';
import { User } from '../types';
import { loginUser, registerUser } from '../services/api';

interface AuthProps {
  onLogin: (user: User) => void;
}

interface SocialAccount {
  name: string;
  email: string;
  avatar: string;
  provider: 'google' | 'linkedin';
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Social Auth Modal State
  const [socialModalProvider, setSocialModalProvider] = useState<'google' | 'linkedin' | null>(null);

  const sampleSocialAccounts: SocialAccount[] = [
    {
      name: 'John Student',
      email: 'john.student@university.edu',
      avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=John',
      provider: 'google',
    },
    {
      name: 'Sarah Chen',
      email: 'sarah.chen@university.edu',
      avatar: 'https://picsum.photos/id/65/200',
      provider: 'google',
    },
    {
      name: 'Marcus Bell',
      email: 'marcus.bell@university.edu',
      avatar: 'https://picsum.photos/id/103/200',
      provider: 'linkedin',
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let data;
      if (isLogin) {
        data = await loginUser(email, password);
      } else {
        data = await registerUser(name, email, password);
      }
      const user: User = { ...data.user, id: data.user._id || data.user.id };
      onLogin(user);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail.trim()) return;
    setLoading(true);
    setError('');

    // Simulate sending password reset email
    setTimeout(() => {
      setLoading(false);
      setResetSent(true);
    }, 1200);
  };

  const handleSocialSelectAccount = async (account: SocialAccount) => {
    setLoading(true);
    setSocialModalProvider(null);
    setError('');

    try {
      let data;
      try {
        data = await loginUser(account.email, 'socialpass123');
      } catch {
        data = await registerUser(account.name, account.email, 'socialpass123');
      }
      const user: User = { ...data.user, id: data.user._id || data.user.id, avatar: account.avatar };
      onLogin(user);
    } catch (err: any) {
      setError('Social authentication failed. Please try standard sign-in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 relative overflow-hidden transition-colors">
      <div className="max-w-md w-full glass-card rounded-[2.5rem] p-10 z-10 animate-in fade-in zoom-in-95 duration-500 border border-white/50 dark:border-white/10 shadow-2xl shadow-indigo-500/10">
        
        {/* FORGOT PASSWORD SCREEN */}
        {isForgotPassword ? (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center text-white font-black text-3xl mx-auto mb-4 shadow-xl shadow-indigo-200">
                🔒
              </div>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Reset Password
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm font-medium">
                {resetSent 
                  ? 'Check your inbox for password reset instructions.' 
                  : "Enter your registered email address and we'll send you a password reset link."
                }
              </p>
            </div>

            {resetSent ? (
              <div className="space-y-6 animate-in zoom-in-95 duration-300">
                <div className="p-6 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-3xl text-center space-y-2">
                  <span className="text-4xl block mb-2">📩</span>
                  <p className="font-bold text-slate-800 dark:text-white text-sm">Reset Link Sent!</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    We sent a password reset email to: <br />
                    <strong className="text-indigo-600 dark:text-brandLime">{resetEmail}</strong>
                  </p>
                </div>

                <button 
                  onClick={() => {
                    setIsForgotPassword(false);
                    setResetSent(false);
                    setResetEmail('');
                  }}
                  className="w-full gradient-bg text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-300/50 hover:scale-[1.02] active:scale-95 transition-all text-sm"
                >
                  Back to Sign In
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotPasswordSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest px-1">Email Address</label>
                  <input 
                    required
                    type="email" 
                    placeholder="student@university.edu"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    className="w-full bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm text-black dark:text-white placeholder:text-slate-400"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full gradient-bg text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-300/50 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-70 flex items-center justify-center space-x-2 text-sm"
                >
                  {loading ? (
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    <span>Send Reset Link 📧</span>
                  )}
                </button>

                <div className="text-center pt-2">
                  <button 
                    type="button"
                    onClick={() => {
                      setIsForgotPassword(false);
                      setError('');
                    }}
                    className="text-xs font-bold text-slate-400 hover:text-indigo-600 dark:hover:text-brandLime transition-colors"
                  >
                    ← Back to Sign In
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* STANDARD SIGN IN / SIGN UP SCREEN */
          <>
            <div className="text-center mb-10">
              <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center text-white font-black text-3xl mx-auto mb-4 shadow-xl shadow-indigo-200">
                S
              </div>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                {isLogin ? 'Welcome Back' : 'Join SkillSwap'}
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm font-medium">
                {isLogin ? 'The student-driven learning community.' : 'Become a mentor and a scholar today.'}
              </p>
            </div>

            {error && (
              <div className="mb-6 px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl">
                <p className="text-sm text-red-600 dark:text-red-400 font-semibold text-center">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {!isLogin && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest px-1">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm text-black dark:text-white placeholder:text-slate-400"
                  />
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest px-1">Email Address</label>
                <input 
                  required
                  type="email" 
                  placeholder="student@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm text-black dark:text-white placeholder:text-slate-400"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between px-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Password</label>
                  {isLogin && (
                    <button 
                      type="button" 
                      onClick={() => {
                        setIsForgotPassword(true);
                        setResetEmail(email);
                        setError('');
                      }}
                      className="text-xs font-bold text-indigo-600 dark:text-brandLime hover:underline"
                    >
                      Forgot?
                    </button>
                  )}
                </div>
                <input 
                  required
                  type="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm text-black dark:text-white placeholder:text-slate-400"
                />
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full gradient-bg text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-300/50 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-70 flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                )}
              </button>
            </form>

            <div className="mt-8 relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200 dark:border-slate-700"></div></div>
              <div className="relative flex justify-center text-xs uppercase font-black text-slate-400">
                <span className="bg-white dark:bg-slate-900 px-3 transition-colors">Or continue with</span>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="mt-6 flex gap-4">
              <button 
                type="button"
                onClick={() => setSocialModalProvider('google')}
                className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 py-3.5 rounded-2xl flex items-center justify-center space-x-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
              >
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Google</span>
              </button>

              <button 
                type="button"
                onClick={() => setSocialModalProvider('linkedin')}
                className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 py-3.5 rounded-2xl flex items-center justify-center space-x-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
              >
                <img src="https://www.svgrepo.com/show/448234/linkedin.svg" className="w-5 h-5" alt="LinkedIn" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">LinkedIn</span>
              </button>
            </div>

            <p className="text-center mt-10 text-sm text-slate-500 font-medium">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
              <button 
                onClick={() => { setIsLogin(!isLogin); setError(''); }}
                className="text-indigo-600 dark:text-brandLime font-bold hover:underline"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </>
        )}
      </div>

      {/* Social Sign-In Modal */}
      {socialModalProvider && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 max-w-sm w-full shadow-2xl space-y-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center space-x-3">
                <img 
                  src={socialModalProvider === 'google' ? 'https://www.svgrepo.com/show/475656/google-color.svg' : 'https://www.svgrepo.com/show/448234/linkedin.svg'} 
                  className="w-6 h-6" 
                  alt={socialModalProvider} 
                />
                <h3 className="font-bold text-slate-800 dark:text-white capitalize">
                  Sign in with {socialModalProvider}
                </h3>
              </div>
              <button 
                onClick={() => setSocialModalProvider(null)}
                className="text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Choose an account to sign in directly to <strong>SkillSwap</strong>:
            </p>

            {/* Account List */}
            <div className="space-y-2">
              {sampleSocialAccounts.map((acc, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSocialSelectAccount(acc)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800/70 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 border border-slate-200 dark:border-slate-700 rounded-2xl flex items-center space-x-3 transition-colors text-left group"
                >
                  <img src={acc.avatar} className="w-9 h-9 rounded-full object-cover" alt={acc.name} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-800 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-brandLime">
                      {acc.name}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">{acc.email}</p>
                  </div>
                  <span className="text-xs text-indigo-600 dark:text-brandLime font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    Select →
                  </span>
                </button>
              ))}
            </div>

            <div className="pt-2 text-center">
              <button
                onClick={() => setSocialModalProvider(null)}
                className="text-xs text-slate-400 hover:underline"
              >
                Use another email address
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Decorative floating elements */}
      <div className="absolute top-1/4 left-10 w-24 h-24 bg-indigo-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-700"></div>
    </div>
  );
};

export default Auth;
