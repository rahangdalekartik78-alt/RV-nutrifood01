import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { ROUTES } from '../routes';
import tulsiImg from '../assets/tulsi.jpg';

export default function AuthPage({ mode = 'login', onAuthSuccess, user }) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const isLogin = mode === 'login';
  const isRegister = mode === 'register';
  const isForgot = mode === 'forgot';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (isForgot) {
      setResetSent(true);
      return;
    }

    if (isRegister && name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (isRegister && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const displayName = isRegister
      ? name.trim()
      : trimmedEmail.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    onAuthSuccess({
      name: displayName,
      email: trimmedEmail,
    });
    navigate(ROUTES.home);
  };

  return (
    <main className="min-h-screen bg-[#F7F6F0] pt-28 sm:pt-32 pb-20 px-4 sm:px-8 md:px-10 lg:px-14 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[980px] rounded-[2rem] border border-[#123D27]/12 bg-[#FBFAF6] shadow-[0_28px_70px_rgba(18,61,39,0.09)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left Botanical Editorial Panel */}
        <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-10 bg-[#123D27] text-[#F7F6F0] overflow-hidden">
          <img
            src={tulsiImg}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity"
          />
          <div className="relative z-10">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#E2D6B6] font-medium">
              RV Nutrifoods Account
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.06] text-[#F7F6F0]">
              Thoughtful Daily <span className="italic text-[#E2D6B6]">Nutrition.</span>
            </h2>
            <p className="mt-4 text-sm text-[#F7F6F0]/78 leading-relaxed font-light">
              Sign in to manage your cart, saved wishlist items, and wellness routine in one place.
            </p>
          </div>

          <div className="relative z-10 pt-8 border-t border-[#F7F6F0]/15 text-xs text-[#F7F6F0]/70 space-y-1.5">
            <p className="uppercase tracking-[0.14em] text-[#E2D6B6] font-medium">
              Transparent Formulation
            </p>
            <p>Marine collagen &amp; pure creatine supplements with clear ingredient details.</p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-6 sm:p-10 md:p-12 flex flex-col justify-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#78966B] font-medium mb-2">
            {isLogin ? 'Welcome Back' : isRegister ? 'Join RV Nutrifoods' : 'Account Recovery'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-[#123D27] leading-tight">
            {isLogin ? 'Sign In' : isRegister ? 'Create Account' : 'Reset Password'}
          </h1>
          <p className="mt-2 text-sm text-[#292D28]/70 font-light">
            {isLogin
              ? 'Enter your email and password to access your account.'
              : isRegister
                ? 'Create your account to save your wishlist and speed up checkout.'
                : 'Enter your email address and we will prepare password reset instructions.'}
          </p>

          {user && !isForgot ? (
            <div className="mt-8 rounded-2xl border border-[#123D27]/15 bg-[#F3F0E7] p-6">
              <p className="text-sm text-[#123D27] font-medium">
                You are currently signed in as <span className="font-semibold">{user.name}</span> ({user.email}).
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  to={ROUTES.shop}
                  className="inline-flex items-center gap-2 rounded-full bg-[#123D27] px-5 py-2.5 text-xs uppercase tracking-[0.12em] font-medium text-[#F7F6F0] hover:bg-[#0B2F1D] transition-colors"
                >
                  <span>Browse Shop</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to={ROUTES.home}
                  className="inline-flex items-center gap-2 rounded-full border border-[#123D27]/20 px-5 py-2.5 text-xs uppercase tracking-[0.12em] font-medium text-[#123D27] hover:bg-white/60 transition-colors"
                >
                  <span>Back to Home</span>
                </Link>
              </div>
            </div>
          ) : resetSent && isForgot ? (
            <div className="mt-8 rounded-2xl border border-[#78966B]/30 bg-[#F3F0E7] p-6 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#123D27] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-[#123D27]">Reset request recorded</p>
                  <p className="mt-1 text-xs text-[#292D28]/72 leading-relaxed">
                    In this frontend preview, no emails are sent. Connect the Express backend to enable live password reset emails for <span className="font-medium">{email}</span>.
                  </p>
                </div>
              </div>
              <Link
                to={ROUTES.login}
                className="inline-flex items-center gap-2 rounded-full bg-[#123D27] px-5 py-2.5 text-xs uppercase tracking-[0.12em] font-medium text-[#F7F6F0] hover:bg-[#0B2F1D] transition-colors"
              >
                <span>Back to Sign In</span>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
              {isRegister && (
                <div>
                  <label htmlFor="auth-name" className="block text-xs uppercase tracking-[0.12em] text-[#123D27]/80 font-medium mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#78966B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      autoComplete="name"
                      className="w-full h-12 pl-11 pr-4 rounded-xl border border-[#123D27]/16 bg-white text-sm text-[#123D27] placeholder:text-[#292D28]/40 focus:outline-none focus:border-[#123D27]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-xs uppercase tracking-[0.12em] text-[#123D27]/80 font-medium mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#78966B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="w-full h-12 pl-11 pr-4 rounded-xl border border-[#123D27]/16 bg-white text-sm text-[#123D27] placeholder:text-[#292D28]/40 focus:outline-none focus:border-[#123D27]"
                  />
                </div>
              </div>

              {!isForgot && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="auth-password" className="block text-xs uppercase tracking-[0.12em] text-[#123D27]/80 font-medium">
                      Password
                    </label>
                    {isLogin && (
                      <Link
                        to={ROUTES.forgotPassword}
                        className="text-xs text-[#78966B] hover:text-[#123D27] transition-colors"
                      >
                        Forgot password?
                      </Link>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#78966B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      autoComplete={isLogin ? 'current-password' : 'new-password'}
                      className="w-full h-12 pl-11 pr-11 rounded-xl border border-[#123D27]/16 bg-white text-sm text-[#123D27] placeholder:text-[#292D28]/40 focus:outline-none focus:border-[#123D27]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#292D28]/55 hover:text-[#123D27] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {isRegister && (
                <div>
                  <label htmlFor="auth-confirm" className="block text-xs uppercase tracking-[0.12em] text-[#123D27]/80 font-medium mb-1.5">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#78966B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-confirm"
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      autoComplete="new-password"
                      className="w-full h-12 pl-11 pr-4 rounded-xl border border-[#123D27]/16 bg-white text-sm text-[#123D27] placeholder:text-[#292D28]/40 focus:outline-none focus:border-[#123D27]"
                    />
                  </div>
                </div>
              )}

              {error && (
                <p role="alert" className="text-xs text-[#7A2E2E] bg-[#7A2E2E]/8 border border-[#7A2E2E]/20 rounded-xl px-3.5 py-2.5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-12 mt-2 rounded-full bg-[#123D27] text-[#F7F6F0] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#0B2F1D] transition-all duration-300 shadow-[0_12px_28px_rgba(18,61,39,0.2)] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isLogin ? 'Sign In' : isRegister ? 'Create Account' : 'Send Reset Link'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-[#292D28]/55 text-center pt-1">
                Frontend preview session — stored locally in your browser.
              </p>
            </form>
          )}

          <div className="mt-7 pt-5 border-t border-[#123D27]/10 text-center text-sm text-[#292D28]/75">
            {isLogin ? (
              <>
                New to RV Nutrifoods?{' '}
                <Link to={ROUTES.register} className="font-medium text-[#123D27] underline underline-offset-4 hover:text-[#78966B]">
                  Create an account
                </Link>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <Link to={ROUTES.login} className="font-medium text-[#123D27] underline underline-offset-4 hover:text-[#78966B]">
                  Sign in
                </Link>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </main>
  );
}
