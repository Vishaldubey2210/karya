import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Mail,
  Lock,
  User,
  KeyRound,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import {
  signupUser,
  verifySignupOtp,
  resendSignupOtp,
  loginUser,
  demoCustomerLogin,
  forgotPasswordRequest,
  resetPasswordConfirm,
} from '../services/api.js';

export default function AuthPage({ initialMode = 'login' }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { setSession } = useAuth();

  const deriveMode = () => {
    if (location.pathname.includes('signup')) return 'signup';
    if (location.pathname.includes('forgot')) return 'forgot';
    return initialMode;
  };

  const [mode, setMode] = useState(deriveMode);
  const [signupStep, setSignupStep] = useState(1); // 1: form, 2: verify OTP
  const [forgotStep, setForgotStep] = useState(1); // 1: request OTP, 2: reset with OTP

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [banner, setBanner] = useState(null);

  useEffect(() => {
    setMode(deriveMode());
    setBanner(null);
  }, [location.pathname]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setBanner(null);
    setLoading(true);

    try {
      if (mode === 'signup' && signupStep === 1) {
        const res = await signupUser({ name, email, password });
        setSignupStep(2);
        setOtp('');
        setBanner({ type: 'success', message: res.message });
      } else if (mode === 'signup' && signupStep === 2) {
        const res = await verifySignupOtp({ email, otp });
        setSession(res.token, res.user);
        navigate('/');
      } else if (mode === 'login') {
        const res = await loginUser({ email, password });
        setSession(res.token, res.user);
        navigate('/');
      } else if (mode === 'forgot' && forgotStep === 1) {
        const res = await forgotPasswordRequest(email);
        setForgotStep(2);
        setOtp('');
        setBanner({ type: 'success', message: res.message });
      } else if (mode === 'forgot' && forgotStep === 2) {
        const res = await resetPasswordConfirm({ email, otp, newPassword });
        setBanner({ type: 'success', message: res.message });
        setForgotStep(1);
        setOtp('');
        setNewPassword('');
        setMode('login');
      }
    } catch (err) {
      const data = err.response?.data;
      if (data?.requiresVerification) {
        setMode('signup');
        setSignupStep(2);
      }
      setBanner({
        type: 'error',
        message: data?.message || 'Request failed. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResendSignupOtp = async () => {
    if (loading || !email) return;
    setLoading(true);
    setBanner(null);
    try {
      const res = await resendSignupOtp(email);
      setBanner({ type: 'success', message: res.message });
    } catch (err) {
      setBanner({
        type: 'error',
        message: err.response?.data?.message || 'Could not resend OTP.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    if (loading) return;
    setLoading(true);
    setBanner(null);
    try {
      const res = await demoCustomerLogin();
      setSession(res.token, res.user);
      navigate('/');
    } catch (err) {
      setBanner({
        type: 'error',
        message: err.response?.data?.message || 'Demo login is unavailable.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Account | Nexora Store"
        description="Sign in, verify your signup via OTP, or reset your password at Nexora Store."
        path="/login"
        robots="noindex, nofollow"
      />
      <section className="mx-auto max-w-md px-4 py-16 sm:px-6 sm:py-20">
        <div className="border border-[#E5E5E0] bg-white p-7 sm:p-8">
          {/* Mode Tabs */}
          <div className="grid grid-cols-3 gap-1 border border-[#E5E5E0] bg-[#F6F6F4] p-1">
            {[
              { id: 'login', label: 'Login' },
              { id: 'signup', label: 'Sign Up' },
              { id: 'forgot', label: 'Reset' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setMode(tab.id);
                  setBanner(null);
                  if (tab.id === 'signup') setSignupStep(1);
                  if (tab.id === 'forgot') setForgotStep(1);
                }}
                className={`py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  mode === tab.id
                    ? 'bg-[#111827] text-white'
                    : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <h1 className="mt-6 font-editorial text-2xl font-semibold text-[#111827]">
            {mode === 'login' && 'Welcome back'}
            {mode === 'signup' &&
              (signupStep === 1 ? 'Create your account' : 'Verify your email')}
            {mode === 'forgot' &&
              (forgotStep === 1 ? 'Forgot your password?' : 'Enter reset code')}
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280] sm:text-sm">
            {mode === 'login' && 'Sign in to track orders and speed through checkout.'}
            {mode === 'signup' &&
              (signupStep === 1
                ? 'We will send a 6-digit verification code to your email via Gmail SMTP.'
                : `Enter the 6-digit OTP sent to ${email}.`)}
            {mode === 'forgot' &&
              (forgotStep === 1
                ? 'We will email a 6-digit verification code via Gmail SMTP.'
                : `Enter the 6-digit reset code sent to ${email}.`)}
          </p>

          {banner && (
            <div
              role={banner.type === 'error' ? 'alert' : 'status'}
              className={`mt-5 flex items-start gap-2.5 border p-3.5 text-xs ${
                banner.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {banner.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              )}
              <span>{banner.message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'signup' && signupStep === 1 && (
              <div>
                <label htmlFor="auth-name" className="block text-[11px] font-semibold tracking-wider text-[#111827] uppercase">
                  Full Name
                </label>
                <div className="relative mt-1">
                  <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                  <input
                    id="auth-name"
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Vishal Dubey"
                    className="w-full border border-[#E5E5E0] bg-[#F6F6F4] py-2.5 pl-9 pr-3 text-sm focus:border-[#111827] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            {(mode !== 'signup' || signupStep === 1) && (
              <div>
                <label htmlFor="auth-email" className="block text-[11px] font-semibold tracking-wider text-[#111827] uppercase">
                  Email Address
                </label>
                <div className="relative mt-1">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-[#E5E5E0] bg-[#F6F6F4] py-2.5 pl-9 pr-3 text-sm focus:border-[#111827] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            {((mode === 'login') || (mode === 'signup' && signupStep === 1)) && (
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="auth-password" className="block text-[11px] font-semibold tracking-wider text-[#111827] uppercase">
                    Password
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('forgot');
                        setForgotStep(1);
                        setBanner(null);
                      }}
                      className="text-xs font-medium text-[#16386D] hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative mt-1">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                  <input
                    id="auth-password"
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full border border-[#E5E5E0] bg-[#F6F6F4] py-2.5 pl-9 pr-3 text-sm focus:border-[#111827] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            {mode === 'signup' && signupStep === 2 && (
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="signup-otp" className="block text-[11px] font-semibold tracking-wider text-[#111827] uppercase">
                    6-Digit Signup OTP
                  </label>
                  <button
                    type="button"
                    onClick={handleResendSignupOtp}
                    className="text-xs font-medium text-[#16386D] hover:underline"
                  >
                    Resend OTP
                  </button>
                </div>
                <div className="relative mt-1">
                  <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                  <input
                    id="signup-otp"
                    type="text"
                    required
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="123456"
                    className="w-full border border-[#E5E5E0] bg-[#F6F6F4] py-2.5 pl-9 pr-3 text-sm tracking-[0.3em] focus:border-[#111827] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            {mode === 'forgot' && forgotStep === 2 && (
              <>
                <div>
                  <label htmlFor="auth-otp" className="block text-[11px] font-semibold tracking-wider text-[#111827] uppercase">
                    6-Digit Verification Code
                  </label>
                  <div className="relative mt-1">
                    <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                    <input
                      id="auth-otp"
                      type="text"
                      required
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="123456"
                      className="w-full border border-[#E5E5E0] bg-[#F6F6F4] py-2.5 pl-9 pr-3 text-sm tracking-[0.3em] focus:border-[#111827] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="auth-new-password" className="block text-[11px] font-semibold tracking-wider text-[#111827] uppercase">
                    New Password
                  </label>
                  <div className="relative mt-1">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                    <input
                      id="auth-new-password"
                      type="password"
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full border border-[#E5E5E0] bg-[#F6F6F4] py-2.5 pl-9 pr-3 text-sm focus:border-[#111827] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 bg-[#16386D] px-4 py-3 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#111827] disabled:opacity-60"
            >
              {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
              {mode === 'login' && 'Sign In'}
              {mode === 'signup' &&
                (signupStep === 1 ? 'Send Verification OTP' : 'Verify & Create Account')}
              {mode === 'forgot' &&
                (forgotStep === 1 ? 'Send Reset OTP' : 'Reset Password')}
            </button>
          </form>

          {mode === 'login' && (
            <div className="mt-6 border-t border-[#E5E5E0] pt-5">
              <button
                type="button"
                onClick={handleDemoLogin}
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 border border-[#E5E5E0] bg-[#F6F6F4] px-4 py-2.5 text-xs font-medium text-[#111827] transition-colors hover:border-[#111827] disabled:opacity-60"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#16386D]" aria-hidden="true" />
                One-Click Demo Shopper Login
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
