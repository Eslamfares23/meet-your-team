import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  PlusCircle, 
  Sparkles, 
  Users, 
  Calendar, 
  Layers, 
  Tag, 
  ArrowRight,
  CheckCircle2,
  X
} from 'lucide-react';
import SkillTag from '../components/SkillTag';

export default function CreateProject() {
  const { createProject, navigateTo } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('AI & Productivity');
  const [type, setType] = useState('Capstone Project');
  const [summary, setSummary] = useState('');
  const [maxMembers, setMaxMembers] = useState(4);
  const [deadline, setDeadline] = useState('Dec 15, 2026');
  const [urgency, setUrgency] = useState('High');
  
  const [roleInput, setRoleInput] = useState('');
  const [lookingFor, setLookingFor] = useState(['UI/UX Designer', 'Backend Architect']);

  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState(['React', 'TypeScript', 'Tailwind CSS']);

  const handleAddRole = (e) => {
    e.preventDefault();
    if (!roleInput.trim()) return;
    if (!lookingFor.includes(roleInput.trim())) {
      setLookingFor([...lookingFor, roleInput.trim()]);
    }
    setRoleInput('');
  };

  const handleRemoveRole = (r) => {
    setLookingFor(lookingFor.filter(item => item !== r));
  };

  const handleAddTag = (e) => {
    e.preventDefault();
    if (!tagInput.trim()) return;
    if (!tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
    }
    setTagInput('');
  };

  const handleRemoveTag = (t) => {
    setTags(tags.filter(item => item !== t));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createProject({
      title,
      category,
      type,
      summary,
      maxMembers,
      deadline,
      urgency,
      lookingFor,
      tags
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full mb-1">
          <PlusCircle className="w-3.5 h-3.5" />
          <span>New Project Formation</span>
        </div>
        <h1 className="text-2xl font-extrabold text-navy-900">Create & Recruit for a Project</h1>
        <p className="text-xs text-navy-500">
          Define your project requirements, target roles, and core tech stack to find the right teammates.
        </p>
      </div>

      {/* Main Form */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200/90 shadow-card">
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-1.5">
              Project Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Synapse — Autonomous AI Note Synthesis & Study Planner"
              className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>

          {/* Category & Project Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="AI & Productivity">AI & Productivity</option>
                <option value="Smart Campus & Mobility">Smart Campus & Mobility</option>
                <option value="HealthTech & Research">HealthTech & Research</option>
                <option value="FinTech & Web3">FinTech & Web3</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="EdTech">EdTech</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-1.5">
                Project Format / Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="Capstone Project">Capstone Project (Academic)</option>
                <option value="Hackathon / Startup">Hackathon / Startup Sprint</option>
                <option value="Research Project">Research Project (Faculty Lab)</option>
                <option value="Independent Startup">Independent Startup (Student Pitch)</option>
              </select>
            </div>
          </div>

          {/* Summary */}
          <div>
            <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-1.5">
              Project Description & Goals *
            </label>
            <textarea
              required
              rows={4}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Explain the problem statement, intended solution, architecture approach, and current stage..."
              className="w-full text-xs p-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            ></textarea>
          </div>

          {/* Team Size, Deadline & Urgency */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-1.5">
                Target Team Size
              </label>
              <input
                type="number"
                min={2}
                max={6}
                value={maxMembers}
                onChange={(e) => setMaxMembers(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-1.5">
                Target Deadline
              </label>
              <input
                type="text"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-1.5">
                Recruitment Urgency
              </label>
              <select
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="High">High (Immediate Kickoff)</option>
                <option value="Medium">Medium (Within 2 Weeks)</option>
                <option value="Low">Low (Next Semester Planning)</option>
              </select>
            </div>
          </div>

          {/* Seeking Roles */}
          <div>
            <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-1.5">
              Roles You Are Seeking
            </label>
            <div className="flex flex-wrap gap-2 mb-2">
              {lookingFor.map((role, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-purple-50 text-purple-700 border border-purple-200 rounded-lg text-xs font-medium flex items-center gap-1.5"
                >
                  {role}
                  <button type="button" onClick={() => handleRemoveRole(role)}>
                    <X className="w-3 h-3 hover:text-purple-900" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value)}
                placeholder="e.g. AI Engineer, UI/UX Designer..."
                className="flex-1 text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
              <button
                type="button"
                onClick={handleAddRole}
                className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-navy-800 text-xs font-semibold rounded-xl"
              >
                + Add Role
              </button>
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div>
            <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-1.5">
              Required Tech Stack & Skills
            </label>
            <div className="flex flex-wrap gap-2 mb-2">
              {tags.map((tag, idx) => (
                <SkillTag
                  key={idx}
                  name={tag}
                  size="sm"
                  removable={true}
                  onRemove={() => handleRemoveTag(tag)}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder="e.g. FastAPI, Docker, PyTorch..."
                className="flex-1 text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-navy-800 text-xs font-semibold rounded-xl"
              >
                + Add Tag
              </button>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigateTo('explore_projects')}
              className="px-4 py-2.5 text-xs font-semibold text-navy-600 hover:bg-slate-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-purple-600 text-white text-xs font-semibold rounded-xl hover:bg-purple-700 active:scale-95 transition-all shadow-md shadow-purple-600/25 flex items-center gap-1.5"
            >
              <span>Publish Project & Start Matching</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}

