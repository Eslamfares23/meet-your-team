import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  Filter, 
  ArrowRight, 
  ShieldCheck, 
  HeartHandshake, 
  Info, 
  Check, 
  Send, 
  Clock, 
  MapPin, 
  Layers,
  ChevronRight,
  TrendingUp,
  UserCheck
} from 'lucide-react';
import StudentCard from '../components/StudentCard';
import MatchScoreBadge from '../components/MatchScoreBadge';

export default function MatchingResults() {
  const { students, workspace, navigateTo, sendInvitation, invitedStudents } = useApp();
  const [sortBy, setSortBy] = useState('score'); // 'score', 'availability', 'rating'

  const sortedStudents = [...students].sort((a, b) => {
    if (sortBy === 'score') return b.matchPercentage - a.matchPercentage;
    if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
    return 0;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Special AI Matching Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-purple-950 to-navy-900 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-card">
        <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.35),transparent_70%)] pointer-events-none"></div>

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-purple-300" />
            <span>AI Multidimensional Matching Engine</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
            Top Compatible Teammates for "{workspace.teamName}"
          </h1>
          <p className="text-navy-300 text-xs sm:text-sm leading-relaxed mb-6">
            Candidates scored and ranked using our 6-factor algorithm: technical complementarity, schedule overlap, working style, verified domain mastery, and non-overlapping roles.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/15 text-xs flex items-center gap-2">
              <span className="text-navy-300">Active Project:</span>
              <strong className="text-white">{workspace.projectTitle}</strong>
            </div>
            <button
              onClick={() => navigateTo('compatibility')}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Inspect Team Synergy Radar (94%)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Control Bar: Matching Highlights + Sorting */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-card flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-navy-900">
            6 High-Synergy Candidates Ranked
          </span>
          <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            All 80%+ Compatibility
          </span>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-medium text-navy-500 whitespace-nowrap">Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full sm:w-auto text-xs py-2 px-3 bg-slate-50 border border-slate-200 rounded-xl text-navy-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          >
            <option value="score">Highest Compatibility %</option>
            <option value="rating">Student Peer Rating</option>
          </select>
        </div>
      </div>

      {/* SPECIAL SCREEN: Matching Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedStudents.map((student, idx) => (
          <StudentCard 
            key={student.id} 
            student={student} 
            featured={idx === 0} 
          />
        ))}
      </div>

      {/* Bottom Synergy Intelligence Tray */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-card">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-navy-900">
                Want to see how inviting these candidates impacts your team balance?
              </h3>
              <p className="text-xs text-navy-500">
                Preview real-time skill coverage radar, role distribution, and weekly meeting availability matrices.
              </p>
            </div>
          </div>

          <button
            onClick={() => navigateTo('compatibility')}
            className="px-5 py-2.5 bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold rounded-xl transition-colors flex items-center gap-2 shrink-0 shadow-sm"
          >
            <span>Open Compatibility Analysis</span>
            <ArrowRight className="w-4 h-4 text-purple-400" />
          </button>
        </div>
      </div>

    </div>
  );
}

