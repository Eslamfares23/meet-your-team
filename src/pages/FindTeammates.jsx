import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  Filter, 
  Sparkles, 
  SlidersHorizontal, 
  Clock, 
  MapPin, 
  GraduationCap, 
  ArrowRight 
} from 'lucide-react';
import StudentCard from '../components/StudentCard';
import { EmptyState } from '../components/Skeletons';

export default function FindTeammates() {
  const { students, navigateTo } = useApp();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [minMatch, setMinMatch] = useState(80);
  const [availFilter, setAvailFilter] = useState('All');

  const roles = [
    'All',
    'UI/UX & Product Designer',
    'Backend & Systems Architect',
    'AI / Machine Learning Engineer',
    'Mobile & React Native Specialist',
    'Product Manager & Full-Stack',
    'Cloud & Security Engineer'
  ];

  const filteredStudents = students.filter((s) => {
    const sName = (s.name || '').toLowerCase();
    const sUni = (s.university || '').toLowerCase();
    const sRole = (s.preferredRole || s.role || '').toLowerCase();
    const sSkills = (s.skills || []).map(sk => typeof sk === 'string' ? sk.toLowerCase() : (sk?.name || '').toLowerCase());
    const term = search.toLowerCase();

    const matchesSearch = 
      sName.includes(term) ||
      sUni.includes(term) ||
      sRole.includes(term) ||
      sSkills.some(sk => sk.includes(term));

    const matchesRole = roleFilter === 'All' || s.preferredRole === roleFilter || s.role === roleFilter;
    const matchesMatch = (s.matchPercentage || 90) >= minMatch;

    return matchesSearch && matchesRole && matchesMatch;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full mb-1">
            <Search className="w-3.5 h-3.5" />
            <span>Candidate Discovery</span>
          </div>
          <h1 className="text-2xl font-extrabold text-navy-900">Find Compatible Teammates</h1>
          <p className="text-xs text-navy-500">
            Filter by role, technical mastery, schedule availability, and university.
          </p>
        </div>

        <button
          onClick={() => navigateTo('matching_results')}
          className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-xl shadow-md transition-colors flex items-center gap-2 self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          <span>Launch AI Synergy Matcher</span>
        </button>
      </div>

      {/* Advanced Filter Card */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-card space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-navy-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by student name, skill (e.g. Figma, Python)..."
              className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-navy-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>

          {/* Role Filter */}
          <div>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-navy-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              {roles.map((r, i) => (
                <option key={i} value={r}>{r === 'All' ? 'All Roles' : r}</option>
              ))}
            </select>
          </div>

          {/* Minimum Match Slider */}
          <div className="bg-slate-50 p-2.5 px-4 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-navy-700 whitespace-nowrap">
              Min Synergy: <strong className="text-purple-700">{minMatch}%</strong>
            </span>
            <input
              type="range"
              min="70"
              max="95"
              step="1"
              value={minMatch}
              onChange={(e) => setMinMatch(Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Filter Badges & Reset */}
        <div className="flex items-center justify-between text-xs text-navy-500 pt-1">
          <span>Found <strong>{filteredStudents.length}</strong> matching candidate{filteredStudents.length !== 1 ? 's' : ''}</span>
          {(search || roleFilter !== 'All' || minMatch > 80) && (
            <button
              onClick={() => {
                setSearch('');
                setRoleFilter('All');
                setMinMatch(80);
              }}
              className="text-purple-700 font-semibold hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Grid of Results */}
      {filteredStudents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Search}
          title="No candidates match your criteria"
          description="Try lowering the minimum synergy threshold or selecting 'All Roles'."
          actionLabel="Reset Search"
          onAction={() => {
            setSearch('');
            setRoleFilter('All');
            setMinMatch(70);
          }}
        />
      )}

    </div>
  );
}

