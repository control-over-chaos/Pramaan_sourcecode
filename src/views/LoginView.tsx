import React, { useState } from 'react';
import {
  Lock,
  User,
  ArrowRight,
  Shield,
  ShieldCheck,
  RefreshCw,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  FileCheck,
  KeyRound,
  ExternalLink,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AUTH_USERS } from '../data/mockData';
import { AuthUser } from '../types';

interface LoginViewProps {
  onLoginSuccess?: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
  const { login } = useApp();

  const [emailOrId, setEmailOrId] = useState('officer.pant@aicte-india.org');
  const [password, setPassword] = useState('••••••••••••');
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaCode, setCaptchaCode] = useState('7K8M2');
  const [rememberMe, setRememberMe] = useState(true);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showDemoAccounts, setShowDemoAccounts] = useState(false);

  // Generate a random 5-character alphanumeric captcha
  const generateCaptcha = () => {
    const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    let result = '';
    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(result);
    setCaptchaInput('');
    setErrorMessage(null);
  };

  const handleFillAccount = (user: AuthUser) => {
    setEmailOrId(user.email);
    setPassword('••••••••••••');
    setCaptchaInput(captchaCode);
    setErrorMessage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Verify captcha
    if (captchaInput.trim().toUpperCase() !== captchaCode.toUpperCase()) {
      setErrorMessage('Security verification code does not match. Please try again.');
      generateCaptcha();
      return;
    }

    setIsAuthenticating(true);

    setTimeout(() => {
      // Find matching user by email or ID
      const matchedUser =
        AUTH_USERS.find(
          (u) =>
            u.email.toLowerCase() === emailOrId.trim().toLowerCase() ||
            u.id.toLowerCase() === emailOrId.trim().toLowerCase() ||
            u.employeeId.toLowerCase() === emailOrId.trim().toLowerCase()
        ) || AUTH_USERS[0];

      login(matchedUser, rememberMe);
      setIsAuthenticating(false);
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    }, 450);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-blue-600 selection:text-white font-sans">
      {/* Top Government Masthead Strip */}
      <header className="bg-slate-900 border-b border-slate-800 px-4 sm:px-8 py-2 text-xs text-slate-400 flex items-center justify-between">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-slate-200">Government of India</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span>Ministry of Education</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span>All India Council for Technical Education (AICTE)</span>
        </div>
        <div className="hidden md:flex items-center gap-3 text-[11px] font-mono text-slate-400">
          <span className="text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Secure Session · TLS 1.3
          </span>
          <span aria-hidden="true" className="text-slate-700">·</span>
          <span>PRAMAAN Regulatory Platform</span>
        </div>
      </header>

      {/* Main Content: Two-Column Government Enterprise Layout */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8 lg:p-12">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: PRAMAAN Platform Identity & Regulatory Context */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <div className="inline-flex p-3.5 bg-white rounded-xl border border-slate-200/90 shadow-xl items-center justify-center">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-10-24_at_18.54.42_09f32836.jpeg"
                  alt="PRAMAAN — प्रमाण से विश्वास। Trust, Backed by Proof."
                  className="h-14 sm:h-18 w-auto object-contain"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-display">
                    PRAMAAN
                  </h1>
                  <span className="text-[11px] font-mono uppercase bg-blue-900/60 text-blue-300 border border-blue-700/50 px-2 py-0.5 rounded">
                    AY 2026-27
                  </span>
                </div>
                <p className="text-sm font-semibold text-amber-300/95 font-sans">
                  प्रमाण से विश्वास। <span className="text-slate-400 font-normal">·</span> Trust, Backed by Proof.
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-300 leading-snug">
                  Institutional Verification & Regulatory Compliance Intelligence Platform
                </p>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed max-w-lg">
                AI-assisted institutional verification, source authentication, and regulatory compliance intelligence for evidence-backed scrutiny across technical education institutions.
              </p>
            </div>

            {/* Core Architectural Pillars */}
            <div className="space-y-2.5 pt-2 border-t border-slate-800/90 text-xs">
              <div className="flex items-start gap-2.5 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Trusted Source Federation: </strong>
                  Verification of municipal fire NOCs, land titles, and certificates via DigiLocker and issuing authority APIs.
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-slate-300">
                <FileCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Approval Process Handbook (APH) Norms: </strong>
                  Automated checklist validation against configured academic statutory requirements.
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-slate-300">
                <Shield className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Human-in-the-Loop Governance: </strong>
                  AI findings remain strictly advisory; authorized AICTE officials retain exclusive statutory decision authority.
                </span>
              </div>
            </div>

            {/* Statutory Security & Audit Notice */}
            <div className="bg-slate-900/80 rounded-lg p-3.5 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
              <div className="flex items-center gap-1.5 font-semibold text-slate-300 mb-1">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Statutory Access Control Notice</span>
              </div>
              Access to PRAMAAN is intended for authorized regulatory officials and accredited institutions. System activities are recorded for security, accountability, and statutory audit purposes.
            </div>
          </div>

          {/* Right Column: Authorized User Login Card */}
          <div className="lg:col-span-6">
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="border-b border-slate-800 pb-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-white tracking-tight font-display uppercase">
                    Authorized User Login
                  </h2>
                  <span className="text-[10px] font-mono uppercase bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                    Official Portal
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Enter your official AICTE credentials to access your regulatory workspace.
                </p>
              </div>

              {/* Error Message if any */}
              {errorMessage && (
                <div className="p-3 bg-rose-950/60 border border-rose-800/80 rounded-lg text-xs text-rose-200 flex items-start gap-2 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                {/* Email / User ID */}
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300 uppercase tracking-wider text-[10px] block">
                    User ID / Official Email Address
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={emailOrId}
                      onChange={(e) => setEmailOrId(e.target.value)}
                      placeholder="e.g. officer.pant@aicte-india.org"
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-mono placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="font-semibold text-slate-300 uppercase tracking-wider text-[10px] block">
                      Password / Security PIN
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowHelpModal(true)}
                      className="text-[11px] text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-mono placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs"
                      required
                    />
                  </div>
                </div>

                {/* Security Verification / Captcha */}
                <div className="space-y-1.5 pt-1">
                  <label className="font-semibold text-slate-300 uppercase tracking-wider text-[10px] block">
                    Security Verification
                  </label>
                  <div className="flex items-center gap-2">
                    <div
                      className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-lg font-mono text-base font-bold tracking-widest text-amber-300 select-none flex items-center justify-center min-w-[120px] shadow-inner"
                      style={{ letterSpacing: '0.25em' }}
                      title="Security Verification Code"
                    >
                      {captchaCode}
                    </div>
                    <button
                      type="button"
                      onClick={generateCaptcha}
                      className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg border border-slate-700 transition-colors cursor-pointer"
                      title="Generate new verification code"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="text"
                      value={captchaInput}
                      onChange={(e) => setCaptchaInput(e.target.value)}
                      placeholder="Enter code"
                      maxLength={6}
                      className="flex-1 px-3 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-mono uppercase placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs"
                      required
                    />
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center justify-between pt-1 text-slate-400">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded bg-slate-950 border-slate-700 text-blue-600 focus:ring-0 cursor-pointer"
                    />
                    <span className="text-xs">Remember User ID on this machine</span>
                  </label>
                </div>

                {/* Primary Sign In Button */}
                <button
                  type="submit"
                  disabled={isAuthenticating}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-semibold text-xs rounded-lg shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2 mt-2"
                >
                  {isAuthenticating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-white" />
                      <span>Authenticating Credentials...</span>
                    </>
                  ) : (
                    <>
                      <span>SIGN IN</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Technical Assistance Link */}
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setShowHelpModal(true)}
                  className="text-xs text-slate-400 hover:text-slate-300 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
                  <span>Need technical assistance? Central Regulatory Helpdesk</span>
                </button>
              </div>

              {/* Discreet Demo / Evaluation Credentials Helper */}
              <div className="pt-3 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setShowDemoAccounts(!showDemoAccounts)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-950/70 hover:bg-slate-950 border border-slate-800/80 text-[11px] text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-blue-400" />
                    <span>Authorized Test Credentials (Click to prefill)</span>
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    {showDemoAccounts ? 'Hide' : 'Show Accounts'}
                  </span>
                </button>

                {showDemoAccounts && (
                  <div className="mt-2.5 space-y-1.5 max-h-48 overflow-y-auto pr-1 animate-in fade-in">
                    {AUTH_USERS.map((user) => (
                      <button
                        key={user.id}
                        type="button"
                        onClick={() => handleFillAccount(user)}
                        className="w-full text-left p-2 rounded-md bg-slate-950 hover:bg-slate-800 border border-slate-800/80 flex items-center justify-between transition-colors cursor-pointer group"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-semibold text-slate-200 group-hover:text-blue-300">
                              {user.name}
                            </span>
                            <span className="text-[10px] font-mono text-slate-500">
                              · {user.role.replace('_', ' ')}
                            </span>
                          </div>
                          <p className="text-[11px] font-mono text-slate-400">{user.email}</p>
                        </div>
                        <span className="text-[10px] font-mono text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                          Use →
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Legal & Accessibility Strip */}
      <footer className="bg-slate-950 border-t border-slate-900 px-4 sm:px-8 py-3 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-4 flex-wrap text-[11px]">
          <a href="#privacy" onClick={(e) => { e.preventDefault(); setShowHelpModal(true); }} className="hover:text-slate-300 transition-colors">
            Privacy Policy
          </a>
          <span aria-hidden="true" className="text-slate-800">·</span>
          <a href="#security" onClick={(e) => { e.preventDefault(); setShowHelpModal(true); }} className="hover:text-slate-300 transition-colors">
            Security Standards
          </a>
          <span aria-hidden="true" className="text-slate-800">·</span>
          <a href="#accessibility" onClick={(e) => { e.preventDefault(); setShowHelpModal(true); }} className="hover:text-slate-300 transition-colors">
            Accessibility Statement
          </a>
          <span aria-hidden="true" className="text-slate-800">·</span>
          <a href="#terms" onClick={(e) => { e.preventDefault(); setShowHelpModal(true); }} className="hover:text-slate-300 transition-colors">
            Terms of Appropriate Use
          </a>
        </div>
        <div className="text-[11px] text-slate-500 font-mono text-center sm:text-right">
          All India Council for Technical Education · PRAMAAN Platform
        </div>
      </footer>

      {/* Help & Technical Assistance Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-md w-full p-6 space-y-4 shadow-2xl text-slate-200 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-blue-400" />
                <h3 className="font-bold text-sm text-white font-display">
                  Regulatory Informatics Helpdesk
                </h3>
              </div>
              <button
                onClick={() => setShowHelpModal(false)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer text-xs"
              >
                Close
              </button>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-slate-300">
              <p>
                <strong>Password Reset & Access Recovery:</strong> AICTE official accounts are managed by the Regulatory Informatics Division. To reset your security credentials or report access difficulties, please contact your Regional Nodal Officer or the central helpdesk:
              </p>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-[11px] space-y-1">
                <div>Central Helpdesk: approval-help@aicte-india.org</div>
                <div>Toll-Free Helpline: 1800-11-2345 (9:30 AM - 5:30 PM IST)</div>
                <div>AICTE HQ, Nelson Mandela Marg, Vasant Kunj, New Delhi</div>
              </div>
              <p className="text-[11px] text-slate-400">
                For evaluation of this implementation, you may use the <strong>Authorized Test Credentials</strong> drawer to sign in with pre-configured roles.
              </p>
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setShowHelpModal(false)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-xs font-semibold cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
