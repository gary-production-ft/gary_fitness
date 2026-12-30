import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, AlertCircle, ArrowUpRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useAuth, isAuthorizedAdmin } from '../../context/AuthContext';
import { apiUrl } from '../../config/api';
import { GaryLogo } from '../../components/BrandMark/GaryLogo';

export const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { admin, isLoading: authLoading, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && isAuthorizedAdmin(admin)) {
      navigate('/admin', { replace: true });
    }
  }, [admin, authLoading, navigate]);

  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]');
    let created = false;
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
      created = true;
    }
    meta.setAttribute('content', 'noindex, nofollow');
    return () => {
      if (created && meta && meta.parentNode) {
        meta.parentNode.removeChild(meta);
      } else if (meta) {
        meta.setAttribute('content', 'all');
      }
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch(apiUrl('/api/auth/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const accepted = login(data.token, data.admin);
        if (accepted) {
          navigate('/admin', { replace: true });
        } else {
          setError('Access denied: administrator role required.');
        }
      } else {
        setError(data.message || 'Invalid email or password.');
      }
    } catch (err) {
      setError('Unable to connect to authentication server. Ensure backend is running.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#060608] flex items-center justify-center p-4 font-sans text-[#F6F6F2] relative overflow-hidden cursor-default select-auto">
      <div className="absolute inset-0 gary-grid-bg opacity-50 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-[#D4D4D8]/[0.08] rounded-full blur-[150px] pointer-events-none" />

      <div className="relative w-full max-w-md bezel-shell">
        <div className="bezel-core p-7 sm:p-9 shadow-2xl">
          {/* Brand & Admin Lock Badge */}
          <div className="flex flex-col items-center text-center mb-8">
            <GaryLogo className="mb-4" />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4D4D8]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#D4D4D8]">
                ADMIN ONLY ACCESS
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-[#F6F6F2] uppercase">
              STUDIO COMMAND PORTAL
            </h1>
            <p className="text-xs text-[#9898A4] mt-1">
              Sign in with your administrator credentials to manage all club services.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-6 p-3.5 rounded-2xl bg-red-950/40 border border-red-500/35 flex items-center gap-2.5 text-red-300 text-xs"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-[11px] uppercase font-mono-tech tracking-wider text-[#9898A4] mb-1.5"
              >
                Admin Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-[#9898A4]" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@garyfitness.com"
                  autoComplete="username"
                  className="w-full bg-[#16161b] border border-white/10 rounded-2xl pl-10 pr-4 py-3 text-sm text-[#F6F6F2] placeholder-white/30 focus:outline-none focus:border-[#D4D4D8] transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[11px] uppercase font-mono-tech tracking-wider text-[#9898A4] mb-1.5"
              >
                Secure Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-[#9898A4]" />
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  className="w-full bg-[#16161b] border border-white/10 rounded-2xl pl-10 pr-4 py-3 text-sm text-[#F6F6F2] placeholder-white/30 focus:outline-none focus:border-[#D4D4D8] transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="group w-full mt-2 pl-6 pr-2 py-2 rounded-full bg-[#D4D4D8] hover:bg-[#F4F4F5] disabled:opacity-50 text-[#060608] font-bold uppercase tracking-[0.14em] text-xs flex items-center justify-between transition-all duration-300 cursor-pointer shadow-[0_10px_30px_-8px_rgba(212,212,216,0.3)] min-h-[48px]"
            >
              <span>{isLoading ? 'Authenticating...' : 'Access Services Dashboard'}</span>
              <span className="w-8 h-8 rounded-full bg-[#060608]/12 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          </form>

          <div className="mt-7 pt-6 border-t border-white/10 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#9898A4] hover:text-[#F6F6F2] transition-colors font-mono-tech uppercase tracking-wider"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Gary Fitness</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
