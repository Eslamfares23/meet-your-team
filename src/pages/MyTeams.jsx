import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, 
  Briefcase, 
  Clock, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  ExternalLink,
  PlusCircle,
  FolderArchive
} from 'lucide-react';
import MatchScoreBadge from '../components/MatchScoreBadge';
import { getInitialsAvatar } from '../lib/avatar';

export default function MyTeams() {
  const { workspace, navigateTo } = useApp();
  const [tab, setTab] = useState('active'); // 'active', 'past'

  const activeTeams = [
    {
      id: "team_1",
      name: workspace.teamName,
      project: workspace.projectTitle,
      role: "Team Lead & Frontend Engineer",
      health: 94,
      members: [
        { name: "Alex Rivera", avatar: getInitialsAvatar("Alex Rivera"), role: "Lead" },
        { name: "Elena Rostova", avatar: getInitialsAvatar("Elena Rostova"), role: "UI/UX" },
        { name: "Marcus Vance", avatar: getInitialsAvatar("Marcus Vance"), role: "Backend" }
      ],
      progress: workspace.progress,
      deadline: "Dec 15, 2026",
      status: "Active Sprint 3"
    },
    {
      id: "team_2",
      name: "Solaria Grid",
      project: "Solar Micro-Inverter Optimizer",
      role: "Frontend Advisor",
      health: 88,
      members: [
        { name: "David O'Connor", avatar: getInitialsAvatar("David O'Connor"), role: "Lead" },
        { name: "Alex Rivera", avatar: getInitialsAvatar("Alex Rivera"), role: "UI" }
      ],
      progress: 42,
      deadline: "Jan 10, 2027",
      status: "Architecture Phase"
    }
  ];

  const pastTeams = [
    {
      id: "team_past_1",
      name: "PulseHealth AI",
      project: "TreeHacks 2024 Winner — ECG Anomaly Detection",
      role: "Full-Stack Engineer",
      result: "1st Place Grand Prize & Best Health Hack",
      completedDate: "Feb 2024"
    }
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full mb-1">
            <Users className="w-3.5 h-3.5" />
            <span>Collaboration Spaces</span>
          </div>
          <h1 className="text-2xl font-extrabold text-navy-900">My Teams & Workspaces</h1>
          <p className="text-xs text-navy-500">
            Manage your project rosters, check compatibility health scores, and enter team rooms.
          </p>
        </div>

        <button
          onClick={() => navigateTo('create_project')}
          className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-xl shadow-sm transition-colors flex items-center gap-2 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Form New Team</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setTab('active')}
          className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
            tab === 'active'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'text-navy-600 hover:bg-slate-100'
          }`}
        >
          Active Teams ({activeTeams.length})
        </button>
        <button
          onClick={() => setTab('past')}
          className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
            tab === 'past'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'text-navy-600 hover:bg-slate-100'
          }`}
        >
          Past & Completed ({pastTeams.length})
        </button>
      </div>

      {/* Tab Content */}
      {tab === 'active' ? (
        <div className="space-y-4">
          {activeTeams.map((team) => (
            <div
              key={team.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-purple-200 transition-all"
            >
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-bold text-navy-900 text-base">{team.name}</span>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {team.status}
                  </span>
                </div>

                <p className="text-xs text-navy-600 font-medium">
                  Project: <span className="text-navy-900 font-semibold">{team.project}</span>
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-navy-500">
                  <span>Your Role: <strong className="text-purple-700">{team.role}</strong></span>
                  <span>Deadline: <strong>{team.deadline}</strong></span>
                </div>

                {/* Team Roster Avatars */}
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-xs text-navy-400 font-medium">Members:</span>
                  <div className="flex -space-x-2">
                    {team.members.map((m, i) => (
                      <img
                        key={i}
                        src={m.avatar}
                        alt={m.name}
                        title={`${m.name} (${m.role})`}
                        className="w-7 h-7 rounded-full object-cover ring-2 ring-white"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Progress & Actions */}
              <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end justify-between gap-4 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100">
                <div className="text-left md:text-right">
                  <div className="text-xs text-navy-400 mb-1">Synergy Health</div>
                  <MatchScoreBadge score={team.health} size="sm" />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigateTo('compatibility')}
                    className="px-3.5 py-2 text-xs font-semibold text-navy-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                  >
                    Synergy
                  </button>
                  <button
                    onClick={() => navigateTo('workspace')}
                    className="px-4 py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                  >
                    <span>Enter Workspace</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {pastTeams.map((pt) => (
            <div key={pt.id} className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-sm text-navy-900">{pt.name}</h3>
                <span className="text-xs text-navy-400">{pt.completedDate}</span>
              </div>
              <p className="text-xs text-navy-600 mb-2">{pt.project}</p>
              <div className="text-xs font-bold text-purple-700 bg-purple-50 p-2.5 rounded-xl border border-purple-100 inline-block">
                🏆 {pt.result}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

