import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, 
  Users, 
  FolderKanban, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight,
  Sparkles,
  BarChart3,
  Award
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';

export default function AdminOverview() {
  const { adminData, navigateTo } = useApp();

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 bg-slate-200 px-2.5 py-1 rounded-full mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
            <span>University Administration Suite</span>
          </div>
          <h1 className="text-2xl font-extrabold text-navy-900">Platform Analytics & Governance</h1>
          <p className="text-xs text-navy-500">
            Real-time telemetry across student registrations, capstone team formations, and match health.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigateTo('admin_users')}
            className="px-3.5 py-2 bg-white hover:bg-slate-50 text-navy-800 text-xs font-semibold rounded-xl border border-slate-300 shadow-xs transition-colors"
          >
            Manage Users
          </button>
          <button
            onClick={() => navigateTo('admin_projects')}
            className="px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
          >
            <span>Review Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-purple-400" />
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-card">
          <div className="flex items-center justify-between text-navy-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Students</span>
            <Users className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-3xl font-black text-navy-900 mb-1">
            {adminData.metrics.totalStudents.toLocaleString()}
          </div>
          <div className="text-[11px] font-semibold text-emerald-600">
            {adminData.metrics.studentsGrowth}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-card">
          <div className="flex items-center justify-between text-navy-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Formed Teams</span>
            <FolderKanban className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-3xl font-black text-navy-900 mb-1">
            {adminData.metrics.activeTeams.toLocaleString()}
          </div>
          <div className="text-[11px] font-semibold text-emerald-600">
            {adminData.metrics.teamsGrowth}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-card">
          <div className="flex items-center justify-between text-navy-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Match Success Rate</span>
            <Sparkles className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-3xl font-black text-navy-900 mb-1">
            {adminData.metrics.successfulMatchRate}%
          </div>
          <div className="text-[11px] font-semibold text-purple-700">
            Zero-conflict teams
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-card">
          <div className="flex items-center justify-between text-navy-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Avg Formation Time</span>
            <Clock className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-3xl font-black text-navy-900 mb-1">
            {adminData.metrics.avgFormationDays} Days
          </div>
          <div className="text-[11px] font-semibold text-emerald-600">
            -4.5 days vs manual matching
          </div>
        </div>
      </div>

      {/* Visual Analytics Charts with Recharts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Monthly Growth Curve (AreaChart) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-card">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
            <div>
              <h3 className="text-sm font-bold text-navy-900 uppercase tracking-wider">
                Student & Team Formation Velocity
              </h3>
              <p className="text-xs text-navy-500">6-Month longitudinal growth across partner universities</p>
            </div>
            <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md">
              +18.4% MoM
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={adminData.monthlyGrowth}>
                <defs>
                  <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} />
                <Tooltip />
                <Area type="monotone" dataKey="students" stroke="#7C3AED" strokeWidth={2.5} fillOpacity={1} fill="url(#colorStudents)" name="Total Students" />
                <Area type="monotone" dataKey="teams" stroke="#111827" strokeWidth={2} fillOpacity={0} name="Formed Teams" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Col: Category Breakdown (BarChart) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-sm font-bold text-navy-900 uppercase tracking-wider">
                Project Disciplines
              </h3>
              <span className="text-xs text-navy-400">Share %</span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={adminData.categoryStats} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
                  <XAxis type="number" stroke="#94A3B8" fontSize={10} domain={[0, 45]} />
                  <YAxis type="category" dataKey="name" stroke="#64748B" fontSize={10} width={100} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {adminData.categoryStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="text-[11px] text-navy-500 pt-2 border-t border-slate-100 flex items-center justify-between">
            <span>Leading domain: <strong>AI & ML (38%)</strong></span>
            <span className="text-purple-700 font-semibold cursor-pointer" onClick={() => navigateTo('admin_projects')}>View all →</span>
          </div>
        </div>

      </div>

      {/* Recent University Platform Activity Table */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-card">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <h3 className="text-sm font-bold text-navy-900 uppercase tracking-wider">
            Verified University Students (Sample Log)
          </h3>
          <button
            onClick={() => navigateTo('admin_users')}
            className="text-xs font-semibold text-purple-700 hover:text-purple-900"
          >
            Open Full Directory →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-navy-500 font-semibold uppercase tracking-wider text-[10px] border-b border-slate-200">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">University</th>
                <th className="py-3 px-4">Major</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {adminData.users.slice(0, 4).map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-navy-900">{u.name}</td>
                  <td className="py-3.5 px-4 text-navy-600">{u.university}</td>
                  <td className="py-3.5 px-4 text-navy-600">{u.major}</td>
                  <td className="py-3.5 px-4 font-semibold text-purple-700">{u.role}</td>
                  <td className="py-3.5 px-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {u.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

