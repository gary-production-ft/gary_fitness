import React from 'react';
import { NavLink, useNavigate, Outlet, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  LogOut,
  ArrowLeft,
  UserCheck,
  ShieldCheck,
  Camera,
  Lock,
} from 'lucide-react';
import { useAuth, isAuthorizedAdmin } from '../../context/AuthContext';
import { GaryLogo } from '../../components/BrandMark/GaryLogo';

export const AdminLayout: React.FC = () => {
  const { admin, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const authorized = isAuthorizedAdmin(admin);

  React.useEffect(() => {
    if (!isLoading && !authorized) {
      navigate('/admin/login', { replace: true });
    }
  }, [authorized, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#060608] flex items-center justify-center text-[#F6F6F2] font-sans">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[#D4D4D8] border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#9898A4]">
            Verifying Admin Session...
          </span>
        </div>
      </div>
    );
  }

  if (!authorized || !admin) {
    return null;
  }

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  const navItems = [
    { to: '/admin', icon: LayoutDashboard, label: 'Services & Overview', end: true },
    { to: '/admin/members', icon: UserCheck, label: 'Members & Biometrics' },
    { to: '/admin/access-logs', icon: ShieldCheck, label: 'Access & Attendance' },
    { to: '/admin/doors', icon: Lock, label: 'Doors & Turnstiles' },
    { to: '/admin/leads', icon: Users, label: 'Lead Management' },
    { to: '/admin/knowledge', icon: BookOpen, label: 'AI Knowledge Base' },
  ];

  return (
    <div className="min-h-screen bg-[#060608] text-[#F6F6F2] flex flex-col md:flex-row font-sans cursor-default select-auto">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-[#0C0C0F] border-b md:border-b-0 md:border-r border-white/[0.08] flex flex-col shrink-0">
        {/* Brand Header */}
        <div className="p-6 border-b border-white/[0.08]">
          <Link to="/admin" className="block">
            <GaryLogo />
          </Link>
          <p className="text-[10px] uppercase font-mono-tech tracking-[0.2em] text-[#9898A4] mt-3">
            Admin Command Console
          </p>
        </div>

        {/* Current Admin Pill */}
        <div className="px-6 py-4 border-b border-white/[0.06] bg-white/[0.02]">
          <p className="text-xs font-semibold text-[#F6F6F2] truncate">{admin.name}</p>
          <p className="text-[11px] text-[#9898A4] truncate">{admin.email}</p>
          <span className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-0.5 rounded-full text-[9px] font-mono-tech uppercase bg-[#D4D4D8]/12 text-[#D4D4D8] border border-[#D4D4D8]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4D4D8]" />
            {admin.role}
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1.5" aria-label="Admin navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                    isActive
                      ? 'bg-[#D4D4D8] text-[#060608] shadow-[0_8px_24px_-6px_rgba(212,212,216,0.3)]'
                      : 'text-[#9898A4] hover:text-[#F6F6F2] hover:bg-white/[0.05]'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/[0.08] space-y-2">
          <a
            href="/kiosk"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-full text-xs font-bold text-[#060608] bg-[#D4D4D8] hover:bg-[#F4F4F5] transition-all cursor-pointer uppercase tracking-wider"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Launch /kiosk Scanner</span>
          </a>

          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs text-[#9898A4] hover:text-[#F6F6F2] hover:bg-white/[0.05] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>View Public Website</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/25 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <header className="px-6 py-4 border-b border-white/[0.08] bg-[#0C0C0F] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#D4D4D8] animate-pulse" />
            <span className="text-xs uppercase font-mono-tech tracking-wider text-[#9898A4]">
              Authorized Admin Session • All Services Active
            </span>
          </div>
          <span className="text-xs font-mono-tech text-[#71717A]">
            {new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
        </header>

        <div className="p-6 flex-1 bg-[#060608]">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
