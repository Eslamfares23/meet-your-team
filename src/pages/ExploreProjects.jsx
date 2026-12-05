import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Compass, 
  Search, 
  Filter, 
  PlusCircle, 
  Users, 
  Flame, 
  CheckCircle2, 
  Calendar 
} from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import { EmptyState } from '../components/Skeletons';

export default function ExploreProjects() {
  const { projects, navigateTo } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  const categories = ['All', 'AI & Productivity', 'Smart Campus & Mobility', 'HealthTech & Research', 'AI & Cybersecurity'];
  const projectTypes = ['All', 'Capstone Project', 'Hackathon / Startup', 'Research Project', 'Independent Startup'];

  const sTerm = searchTerm.toLowerCase();
  const filteredProjects = (projects || []).filter((project) => {
    const pTitle = (project.title || '').toLowerCase();
    const pSummary = (project.summary || '').toLowerCase();
    const pTags = (project.tags || []).map(t => String(t).toLowerCase());

    const matchesSearch = 
      pTitle.includes(sTerm) ||
      pSummary.includes(sTerm) ||
      pTags.some(t => t.includes(sTerm));

    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesType = selectedType === 'All' || project.type === selectedType;

    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full mb-1">
            <Compass className="w-3.5 h-3.5" />
            <span>Open Recruitment Board</span>
          </div>
          <h1 className="text-2xl font-extrabold text-navy-900">Explore Student Projects</h1>
          <p className="text-xs text-navy-500">
            Browse verified academic capstones, hackathon teams, and student startups looking for teammates.
          </p>
        </div>

        <button
          onClick={() => navigateTo('create_project')}
          className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-xl shadow-md transition-colors flex items-center gap-2 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create New Project</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-card space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-navy-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by keywords, tags (e.g. React, PyTorch, FastApi)..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-navy-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>

          {/* Project Type Filter */}
          <div className="w-full md:w-56">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-navy-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              {projectTypes.map((type, i) => (
                <option key={i} value={type}>{type === 'All' ? 'All Project Types' : type}</option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div className="w-full md:w-56">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-navy-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              {categories.map((cat, i) => (
                <option key={i} value={cat}>{cat === 'All' ? 'All Categories' : cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filters Summary */}
        <div className="flex items-center justify-between text-xs text-navy-500 pt-1">
          <span>
            Showing <strong>{filteredProjects.length}</strong> active student project{filteredProjects.length !== 1 ? 's' : ''}
          </span>
          {(searchTerm || selectedCategory !== 'All' || selectedType !== 'All') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSelectedType('All');
              }}
              className="text-purple-700 hover:underline font-semibold"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Compass}
          title="No projects match your filter"
          description="Try broadening your search term or exploring different project types."
          actionLabel="Clear Filters"
          onAction={() => {
            setSearchTerm('');
            setSelectedCategory('All');
            setSelectedType('All');
          }}
        />
      )}

    </div>
  );
}

