import React, { useEffect, useState } from 'react';
import {
  Users,
  Award,
  Clock,
  TrendingUp,
  MessageSquare,
  AlertCircle,
  RefreshCw,
  ArrowRight,
  Phone,
  CheckCircle2,
  UserCheck,
  ShieldCheck,
  AlertTriangle,
  Lock,
  BookOpen,
  Camera,
  Dumbbell,
  Sparkles,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { apiUrl } from '../../config/api';

interface RecentLead {
  _id: string;
  fullName: string;
  phone: string;
  bookingReference: string;
  status: string;
  createdAt: string;
  preferredTime: string;
  fitnessGoal: string;
}

interface DashboardData {
  totalLeads: number;
  attendedLeads: number;
  pendingLeads: number;
  conversionRate: string;
  totalMembers: number;
  activeMembers: number;
  expiringSoonMembers: number;
  todayAttendance: number;
  goalDistribution: Array<{ name: string; value: number }>;
  timeDistribution: Array<{ name: string; value: number }>;
  leadsByDay: Array<{ date: string; leads: number }>;
  chatSessionsCount: number;
  recentLeads: RecentLead[];
}

const COLORS = ['#E4E4E7', '#A1A1AA', '#71717A', '#52525B', '#D4D4D8', '#3F3F46'];

export const AdminDashboard: React.FC = () => {
  const { token } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardStats = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch(apiUrl('/api/dashboard'), {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error('Failed to load dashboard metrics');
      }

      const resData = await res.json();
      const raw = resData.data || resData.metrics || {};
      const charts = resData.charts || {};

      setData({
        totalLeads: raw.totalLeads ?? 0,
        attendedLeads: raw.attendedLeads ?? raw.completedLeads ?? 0,
        pendingLeads: raw.pendingLeads ?? raw.newLeads ?? 0,
        conversionRate: raw.conversionRate !== undefined ? `${raw.conversionRate}%` : '0%',
        totalMembers: raw.totalMembers ?? 0,
        activeMembers: raw.activeMembers ?? 0,
        expiringSoonMembers: raw.expiringSoonMembers ?? 0,
        todayAttendance: raw.todayAttendance ?? 0,
        chatSessionsCount: raw.chatSessionsCount ?? raw.totalChatSessions ?? 0,
        recentLeads: raw.recentLeads || resData.recentLeads || [],
        goalDistribution: (raw.goalDistribution || charts.leadsByGoal || []).map((g: any) => ({
          name: (g.goal || g._id || 'Other').replace('-', ' ').toUpperCase(),
          value: g.count || 0,
        })),
        timeDistribution: (raw.preferredTimeDistribution || charts.leadsByTime || []).map((t: any) => ({
          name: (t.time || t.slot || t._id || 'General').toUpperCase(),
          value: t.count || 0,
        })),
        leadsByDay: (raw.leadsByDay || charts.leadsOverTime || []).map((d: any) => ({
          date: d.date || d._id,
          leads: d.count || d.leads || 0,
        })),
      });
    } catch (err: any) {
      setError(err.message || 'Error connecting to analytics endpoint');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, [token]);

  if (isLoading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center text-[#9898A4] space-y-3 font-sans">
        <RefreshCw className="w-8 h-8 animate-spin text-[#D4D4D8]" />
        <span className="text-xs uppercase font-mono-tech tracking-wider">Loading Studio Metrics...</span>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6 rounded-2xl bg-red-950/20 border border-red-500/20 text-red-400 flex items-center justify-between font-sans">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span className="text-xs">{error || 'Unable to retrieve metrics'}</span>
        </div>
        <button
          onClick={fetchDashboardStats}
          className="px-4 py-2 rounded-full bg-red-500/20 hover:bg-red-500/30 text-xs font-semibold uppercase tracking-wider text-white cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  const allServices = [
    {
      title: 'Members & Biometrics',
      description: 'Manage active memberships, renewals, fee records & facial descriptors.',
      metric: `${data.activeMembers} Active / ${data.totalMembers} Total`,
      to: '/admin/members',
      icon: UserCheck,
      external: false,
    },
    {
      title: 'Access & Attendance Logs',
      description: 'Audit real-time check-ins, face-match scores & entry attempts.',
      metric: `${data.todayAttendance} Check-Ins Today`,
      to: '/admin/access-logs',
      icon: ShieldCheck,
      external: false,
    },
    {
      title: 'Doors & Turnstiles',
      description: 'Remote unlock commands, lock heartbeat & smart-door telemetry.',
      metric: 'Live Hardware Control',
      to: '/admin/doors',
      icon: Lock,
      external: false,
    },
    {
      title: 'Lead & Trial Pipeline',
      description: 'Track trial applications, follow-ups & member conversions.',
      metric: `${data.pendingLeads} Pending / ${data.totalLeads} Total`,
      to: '/admin/leads',
      icon: Users,
      external: false,
    },
    {
      title: 'AI Coach Knowledge Base',
      description: 'Configure club rules, pricing & FAQ documents for AI chat/voice.',
      metric: `${data.chatSessionsCount} AI Sessions`,
      to: '/admin/knowledge',
      icon: BookOpen,
      external: false,
    },
    {
      title: 'Biometric Kiosk Scanner',
      description: 'Launch fullscreen webcam check-in terminal for front-desk tablet.',
      metric: 'Live Camera Mode',
      to: '/kiosk',
      icon: Camera,
      external: true,
    },
    {
      title: 'Training & 3D Hardware Lab',
      description: 'Inspect the 8 public training tracks & interactive 3D equipment lab.',
      metric: '8 Disciplines + 3D',
      to: '/training',
      icon: Dumbbell,
      external: true,
    },
    {
      title: 'Membership Plans & Trial Form',
      description: 'Preview public membership tiers, schedule & trial booking page.',
      metric: `${data.conversionRate} Conversion`,
      to: '/register',
      icon: Sparkles,
      external: true,
    },
  ];

  return (
    <div className="space-y-8 font-sans">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl tracking-wider text-[#F6F6F2] uppercase">
            GARY FITNESS COMMAND CENTER
          </h1>
          <p className="text-xs text-[#9898A4] font-mono-tech mt-0.5">
            Unified control across all club services, memberships, doors, AI &amp; analytics
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={fetchDashboardStats}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] text-[#F6F6F2] border border-white/10 text-xs font-semibold transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>

          <Link
            to="/admin/leads"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4D4D8] hover:bg-[#F4F4F5] text-[#060608] font-bold uppercase tracking-wider text-xs transition-colors cursor-pointer"
          >
            <span>Manage Leads</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Unified Services Hub (All Services in One Dashboard) */}
      <section aria-label="All Club Services">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#D4D4D8]">
            ALL CLUB SERVICES &amp; OPERATIONS
          </h2>
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#71717A]">
            8 ACTIVE MODULES
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {allServices.map((svc) => {
            const Icon = svc.icon;
            const cardBody = (
              <div className="bezel-core p-5 h-full flex flex-col justify-between gap-4 hover:bg-[#16161b] transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-2xl bg-[#D4D4D8]/10 border border-[#D4D4D8]/25 flex items-center justify-center text-[#D4D4D8]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-[#F6F6F2] group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <h3 className="font-display text-xl tracking-wide text-[#F6F6F2] mb-1">
                    {svc.title}
                  </h3>
                  <p className="text-xs text-[#9898A4] leading-relaxed">{svc.description}</p>
                </div>
                <div className="pt-3 border-t border-white/[0.06]">
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#D4D4D8]">
                    {svc.metric}
                  </span>
                </div>
              </div>
            );

            return svc.external ? (
              <a
                key={svc.title}
                href={svc.to}
                target="_blank"
                rel="noopener noreferrer"
                className="bezel-shell group block"
              >
                {cardBody}
              </a>
            ) : (
              <Link key={svc.title} to={svc.to} className="bezel-shell group block">
                {cardBody}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Membership & Attendance KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          to="/admin/members"
          className="p-5 rounded-2xl bg-[#101014] hover:bg-[#16161b] border border-white/10 hover:border-[#D4D4D8]/40 transition-all relative overflow-hidden block group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-tech uppercase text-[#9898A4] tracking-wider">Active Members</span>
            <div className="p-2 rounded-xl bg-[#D4D4D8]/10 text-[#D4D4D8] group-hover:bg-[#D4D4D8] group-hover:text-[#060608] transition-colors">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-4xl text-[#F6F6F2]">{data.activeMembers}</span>
            <span className="text-xs text-[#71717A] font-mono-tech">/ {data.totalMembers} total</span>
          </div>
        </Link>

        <Link
          to="/admin/members"
          className="p-5 rounded-2xl bg-[#101014] hover:bg-[#16161b] border border-white/10 hover:border-[#D4D4D8]/40 transition-all relative overflow-hidden block group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-tech uppercase text-[#9898A4] tracking-wider">Expiring in 7 Days</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-300 group-hover:bg-amber-400 group-hover:text-[#060608] transition-colors">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-4xl text-amber-300">{data.expiringSoonMembers}</span>
            <span className="text-xs text-[#71717A] font-mono-tech">Needs Renewal</span>
          </div>
        </Link>

        <Link
          to="/admin/access-logs"
          className="p-5 rounded-2xl bg-[#101014] hover:bg-[#16161b] border border-white/10 hover:border-[#D4D4D8]/40 transition-all relative overflow-hidden block group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-tech uppercase text-[#9898A4] tracking-wider">Today&apos;s Check-Ins</span>
            <div className="p-2 rounded-xl bg-[#D4D4D8]/10 text-[#D4D4D8] group-hover:bg-[#D4D4D8] group-hover:text-[#060608] transition-colors">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-4xl text-[#F6F6F2]">{data.todayAttendance}</span>
            <span className="text-xs text-[#A1A1AA] font-mono-tech">Turnstile / Manual</span>
          </div>
        </Link>

        <a
          href="/kiosk"
          target="_blank"
          rel="noopener noreferrer"
          className="p-5 rounded-2xl bg-gradient-to-br from-[#D4D4D8]/15 to-[#0C0C0F] border border-[#D4D4D8]/35 hover:border-[#D4D4D8] transition-all relative overflow-hidden block group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-tech uppercase text-[#D4D4D8] font-bold tracking-wider">Turnstile Kiosk</span>
            <div className="p-2 rounded-xl bg-[#D4D4D8] text-[#060608]">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
          <div className="mt-3">
            <div className="font-display text-2xl text-[#F6F6F2]">LAUNCH SCANNER</div>
            <span className="text-[10px] text-[#9898A4] font-mono-tech uppercase">Fullscreen WebCam Mode</span>
          </div>
        </a>
      </div>

      {/* Lead & AI KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#101014] border border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-tech uppercase text-[#9898A4] tracking-wider">Total Leads</span>
            <div className="p-2 rounded-xl bg-[#D4D4D8]/10 text-[#D4D4D8]">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-4xl text-[#F6F6F2]">{data.totalLeads}</span>
            <span className="text-xs text-[#71717A] font-mono-tech">Applications</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#101014] border border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-tech uppercase text-[#9898A4] tracking-wider">Attended Sessions</span>
            <div className="p-2 rounded-xl bg-[#D4D4D8]/10 text-[#D4D4D8]">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-4xl text-[#F6F6F2]">{data.attendedLeads}</span>
            <span className="text-xs text-[#A1A1AA] font-mono-tech">Completed</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#101014] border border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-tech uppercase text-[#9898A4] tracking-wider">Conversion Rate</span>
            <div className="p-2 rounded-xl bg-[#D4D4D8]/10 text-[#D4D4D8]">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-4xl text-[#F6F6F2]">{data.conversionRate}</span>
            <span className="text-xs text-[#71717A] font-mono-tech">Trial to Member</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#101014] border border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-tech uppercase text-[#9898A4] tracking-wider">AI Chat Inquiries</span>
            <div className="p-2 rounded-xl bg-[#D4D4D8]/10 text-[#D4D4D8]">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-4xl text-[#F6F6F2]">{data.chatSessionsCount}</span>
            <span className="text-xs text-[#A1A1AA] font-mono-tech">Conversations</span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-2xl bg-[#101014] border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl text-[#F6F6F2] tracking-wide">
              APPLICATION VOLUME (LAST 14 DAYS)
            </h2>
            <span className="text-[11px] font-mono-tech text-[#71717A] uppercase">Daily Inquiries</span>
          </div>
          <div className="h-64 w-full">
            {data.leadsByDay.length === 0 ? (
              <div className="h-full flex items-center justify-center text-white/30 text-xs font-mono-tech">
                No recent submission data to graph.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.leadsByDay} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4D4D8" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#D4D4D8" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="date"
                    stroke="#71717A"
                    fontSize={10}
                    tickFormatter={(val) => (val ? String(val).slice(5) : '')}
                  />
                  <YAxis stroke="#71717A" fontSize={10} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#16161b',
                      borderColor: '#333',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="leads"
                    stroke="#E4E4E7"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorLeads)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#101014] border border-white/10 flex flex-col">
          <h2 className="font-display text-xl text-[#F6F6F2] tracking-wide mb-2">
            PRIMARY FITNESS GOALS
          </h2>
          <div className="flex-1 h-52 w-full flex items-center justify-center">
            {data.goalDistribution.length === 0 ? (
              <div className="text-white/30 text-xs font-mono-tech">No goal data yet.</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.goalDistribution}
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {data.goalDistribution.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#16161b',
                      borderColor: '#333',
                      borderRadius: '12px',
                      fontSize: '11px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
          <div className="mt-2 space-y-1">
            {data.goalDistribution.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-[11px] text-white/75">
                <span className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                  />
                  {item.name}
                </span>
                <span className="font-mono-tech text-[#71717A]">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Preferred Time Bar Chart */}
      <div className="p-6 rounded-2xl bg-[#101014] border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#D4D4D8]" />
            <h2 className="font-display text-xl text-[#F6F6F2] tracking-wide">
              PREFERRED TRAINING TIME DISTRIBUTION
            </h2>
          </div>
          <span className="text-[11px] font-mono-tech text-[#71717A] uppercase">Slot Popularity</span>
        </div>
        <div className="h-48 w-full">
          {data.timeDistribution.length === 0 ? (
            <div className="h-full flex items-center justify-center text-white/30 text-xs font-mono-tech">
              No slot data available yet.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.timeDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#71717A" fontSize={11} />
                <YAxis stroke="#71717A" fontSize={11} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#16161b',
                    borderColor: '#333',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="value" fill="#D4D4D8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Recent Leads Quick Overview Table */}
      {data.recentLeads && data.recentLeads.length > 0 && (
        <div className="p-6 rounded-2xl bg-[#101014] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl text-[#F6F6F2] tracking-wide uppercase">
              RECENT TRIAL APPLICATIONS
            </h2>
            <Link
              to="/admin/leads"
              className="text-xs font-bold text-[#D4D4D8] hover:underline flex items-center gap-1"
            >
              <span>View All Applications</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-[#71717A] uppercase font-mono-tech tracking-wider border-b border-white/10 pb-2">
                <tr>
                  <th className="pb-3">Applicant</th>
                  <th className="pb-3">Mobile</th>
                  <th className="pb-3">Goal</th>
                  <th className="pb-3">Slot</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data.recentLeads.map((lead) => (
                  <tr key={lead._id} className="hover:bg-white/[0.02]">
                    <td className="py-3 font-semibold text-[#F6F6F2]">
                      {lead.fullName}
                      <span className="block font-mono-tech text-[10px] text-[#D4D4D8]">
                        {lead.bookingReference}
                      </span>
                    </td>
                    <td className="py-3 font-mono-tech text-white/80">
                      <a href={`tel:${lead.phone}`} className="hover:underline flex items-center gap-1">
                        <Phone className="w-3 h-3 text-[#D4D4D8]" />
                        {lead.phone}
                      </a>
                    </td>
                    <td className="py-3 capitalize text-[#9898A4]">
                      {lead.fitnessGoal?.replace('-', ' ')}
                    </td>
                    <td className="py-3 capitalize text-[#9898A4]">{lead.preferredTime}</td>
                    <td className="py-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech uppercase bg-white/5 text-[#D4D4D8] border border-white/10">
                        <CheckCircle2 className="w-2.5 h-2.5 text-[#D4D4D8]" />
                        {lead.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
