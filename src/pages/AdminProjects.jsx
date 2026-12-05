import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  FolderKanban, 
  Search, 
  Filter, 
  CheckCircle2, 
  Archive, 
  Sparkles, 
  Award,
  ArrowRight
} from 'lucide-react';

export default function AdminProjects() {
  const { adminData, showToast, navigateTo } = useApp();
  const [search, setSearch] = useState('');
  const [projectsList, setProjectsList] = useState(adminData.projects);

  const filtered = projectsList.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.lead.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleApprove = (projId) => {
    setProjectsList(prev => prev.map(p => p.id === projId ? { ...p, status: 'Active' } : p));
    showToast('Project verified for university capstone credit.', 'success');
  };

  const handleArchive = (projId) => {
    setProjectsList(prev => prev.map(p => p.id === projId ? { ...p, status: 'Archived' } : p));
    showToast('Project moved to archive.', 'info');
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 bg-slate-200 px-2.5 py-1 rounded-full mb-1">
            <FolderKanban className="w-3.5 h-3.5 text-purple-600" />
            <span>Capstone & Startup Registry</span>
          </div>
          <h1 className="text-2xl font-extrabold text-navy-900">Project Management & Verification</h1>
          <p className="text-xs text-navy-500">
            Audit team sizes, verify faculty mentorship credentials, and manage recruitment visibility.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-card">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-navy-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects, team leads, disciplines..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-navy-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-navy-500 font-semibold uppercase tracking-wider text-[10px] border-b border-slate-200">
                <th className="py-3.5 px-4">Project Title</th>
                <th className="py-3.5 px-4">Team Lead</th>
                <th className="py-3.5 px-4">Discipline</th>
                <th className="py-3.5 px-4">Roster</th>
                <th className="py-3.5 px-4">Synergy Health</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-navy-900">
                    <div>{p.title}</div>
                    <div className="text-[10px] text-navy-400 font-normal">{p.university}</div>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-navy-700">{p.lead}</td>
                  <td className="py-3.5 px-4 text-navy-600">{p.category}</td>
                  <td className="py-3.5 px-4 text-navy-700 font-semibold">{p.members}</td>
                  <td className="py-3.5 px-4 font-bold text-purple-700">{p.health}</td>
                  <td className="py-3.5 px-4">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      p.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      p.status === 'Completed' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                      p.status === 'Pending Verification' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                      'bg-slate-100 text-slate-600 border-slate-200'
                    }`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {p.status === 'Pending Verification' && (
                        <button
                          onClick={() => handleApprove(p.id)}
                          className="px-2.5 py-1 text-[11px] font-semibold bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
                        >
                          Approve
                        </button>
                      )}
                      {p.status !== 'Archived' && (
                        <button
                          onClick={() => handleArchive(p.id)}
                          className="px-2.5 py-1 text-[11px] font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-md transition-colors"
                        >
                          Archive
                        </button>
                      )}
                    </div>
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

