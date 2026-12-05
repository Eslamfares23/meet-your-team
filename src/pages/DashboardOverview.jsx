import React from 'react';
import { useApp } from '../context/AppContext';
import { getInitialsAvatar } from '../lib/avatar';
import { 
  Users, 
  Sparkles, 
  Clock, 
  HeartHandshake, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  Briefcase, 
  PlusCircle, 
  ChevronRight,
  Flame,
  ArrowUpRight
} from 'lucide-react';
import StudentCard from '../components/StudentCard';
import ProjectCard from '../components/ProjectCard';
import MatchScoreBadge from '../components/MatchScoreBadge';

export default function DashboardOverview() {
  const { user, students, projects, workspace, navigateTo } = useApp();

  return (
    <div className="space-y-6">
      
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-navy-900 via-navy-950 to-purple-950 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-card">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.25),rgba(255,255,255,0))] pointer-events-none"></div>
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Stanford CS Senior Year Capstone Session</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-navy-300 text-xs sm:text-sm leading-relaxed mb-6">
            Your team <strong>"{workspace.teamName}"</strong> has a <strong>94% compatibility synergy</strong>. Elena and Marcus are active in the workspace sprint.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigateTo('matching_results')}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-xl shadow-md transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Review AI Teammate Matches (6)</span>
            </button>
            <button
              onClick={() => navigateTo('workspace')}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-xl border border-white/20 transition-colors flex items-center gap-1.5"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Open Team Workspace</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Metric Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-card">
          <div className="flex items-center justify-between text-navy-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Synergy Score</span>
            <HeartHandshake className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-black text-navy-900 mb-1">94%</div>
          <div className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Optimal Role Balance</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-card">
          <div className="flex items-center justify-between text-navy-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Active Teams</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-navy-900 mb-1">2</div>
          <div className="text-[11px] font-medium text-navy-500">1 Lead • 1 Contributor</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-card">
          <div className="flex items-center justify-between text-navy-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Weekly Hours</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-black text-navy-900 mb-1">15h</div>
          <div className="text-[11px] font-medium text-navy-500">11.5h Synchronous Overlap</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-card">
          <div className="flex items-center justify-between text-navy-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Sprint Velocity</span>
            <Flame className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-black text-navy-900 mb-1">68%</div>
          <div className="text-[11px] font-medium text-purple-700">Sprint 3 on Track</div>
        </div>
      </div>

      {/* Main Grid: Active Project Spotlight + Upcoming Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Active Project Spotlight */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/90 p-6 shadow-card">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
            <div>
              <span className="text-[11px] font-bold text-purple-700 uppercase tracking-wider">
                Primary Academic Project
              </span>
              <h3 className="text-lg font-bold text-navy-900 mt-0.5">
                {workspace.projectTitle}
              </h3>
            </div>
            <button
              onClick={() => navigateTo('workspace')}
              className="text-xs font-semibold text-purple-700 hover:text-purple-900 flex items-center gap-1"
            >
              <span>Workspace</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-navy-600 leading-relaxed mb-5">
            {workspace.description}
          </p>

          {/* Progress Bar */}
          <div className="mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-navy-700">Sprint Progress & Milestone Completion</span>
              <span className="font-bold text-purple-700">{workspace.progress}% Complete</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-purple-600 h-full rounded-full transition-all duration-700" 
                style={{ width: `${workspace.progress}%` }}
              ></div>
            </div>
          </div>

          {/* Team Members in Project */}
          <div>
            <div className="text-xs font-bold text-navy-400 uppercase tracking-wider mb-3">
              Active Team Roster (3 / 4 Members)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-400"
                />
                <div>
                  <div className="text-xs font-bold text-navy-900">{user.name} (You)</div>
                  <div className="text-[11px] text-purple-700 font-medium">Lead Frontend</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <img
                  src={getInitialsAvatar("Elena Rostova")}
                  alt="Elena"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="text-xs font-bold text-navy-900">Elena Rostova</div>
                  <div className="text-[11px] text-pink-700 font-medium">UI/UX Designer</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <img
                  src={getInitialsAvatar("Marcus Vance")}
                  alt="Marcus"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="text-xs font-bold text-navy-900">Marcus Vance</div>
                  <div className="text-[11px] text-blue-700 font-medium">Backend Systems</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Milestones & Deadlines */}
        <div className="bg-white rounded-xl border border-slate-200/90 p-6 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-sm text-navy-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-600" />
                <span>Upcoming Deadlines</span>
              </h3>
              <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">
                {workspace.daysLeft} days to Demo
              </span>
            </div>

            <div className="space-y-3">
              {workspace.deadlines.map((dl, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-navy-900">{dl.title}</span>
                    <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.2 rounded">
                      In {dl.daysLeft}d
                    </span>
                  </div>
                  <div className="text-[11px] text-navy-500">{dl.date} • {dl.type}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 mt-4">
            <button
              onClick={() => navigateTo('compatibility')}
              className="w-full py-2 px-3 bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-semibold rounded-xl border border-purple-200 transition-colors flex items-center justify-center gap-1.5"
            >
              <span>View Team Compatibility Radar</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Featured AI Student Matches */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Recommended Matches For You</h2>
            <p className="text-xs text-navy-500">Students whose technical skills and schedules balance your current team gaps</p>
          </div>
          <button
            onClick={() => navigateTo('matching_results')}
            className="text-xs font-semibold text-purple-700 hover:text-purple-800 flex items-center gap-1"
          >
            <span>View All Matches (6)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {students.slice(0, 3).map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      </div>

    </div>
  );
}

