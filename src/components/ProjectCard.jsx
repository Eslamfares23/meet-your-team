import React from 'react';
import { useApp } from '../context/AppContext';
import { Users, Calendar, ArrowRight, ShieldCheck, Flame } from 'lucide-react';
import SkillTag from './SkillTag';

export default function ProjectCard({ project }) {
  const { navigateTo } = useApp();

  const isFull = project.membersCount >= project.maxMembers;

  return (
    <div className="bg-white rounded-xl border border-slate-200/90 shadow-card hover:shadow-elevated transition-all duration-200 p-5 flex flex-col justify-between group">
      <div>
        {/* Top Badges & Compatibility */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
              {project.type}
            </span>
            {project.urgency === 'High' && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200">
                <Flame className="w-3 h-3 text-rose-500 fill-rose-500" />
                Urgent
              </span>
            )}
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-navy-900 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
              {project.compatibilityScore}% Fit
            </span>
          </div>
        </div>

        {/* Title & Category */}
        <h3 
          onClick={() => navigateTo('project_details', { projectId: project.id })}
          className="text-base font-bold text-navy-900 group-hover:text-purple-700 transition-colors cursor-pointer mb-1 line-clamp-1"
        >
          {project.title}
        </h3>
        <p className="text-xs font-medium text-navy-500 mb-3">{project.category}</p>

        {/* Summary */}
        <p className="text-xs text-navy-600 leading-relaxed mb-4 line-clamp-2">
          {project.summary}
        </p>

        {/* Looking For */}
        {(project?.lookingFor || []).length > 0 && (
          <div className="mb-4">
            <div className="text-[11px] font-semibold text-navy-400 uppercase tracking-wider mb-1.5">
              Seeking Roles
            </div>
            <div className="flex flex-wrap gap-1">
              {(project?.lookingFor || []).map((role, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-slate-100 text-navy-700 px-2 py-0.5 rounded font-medium border border-slate-200"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {(project?.tags || []).slice(0, 3).map((tag, idx) => (
            <SkillTag key={idx} name={tag} size="sm" />
          ))}
          {(project?.tags || []).length > 3 && (
            <span className="text-[11px] text-navy-400 self-center">
              +{(project?.tags || []).length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Footer Info & CTA */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs text-navy-500">
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-navy-400" />
            <span className="font-semibold text-navy-800">
              {project.membersCount}/{project.maxMembers}
            </span>
            <span className="text-navy-400">members</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-navy-400" />
            <span>{project.deadline}</span>
          </div>
        </div>

        <button
          onClick={() => navigateTo('project_details', { projectId: project.id })}
          className="text-xs font-semibold text-purple-700 hover:text-purple-800 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
        >
          Details
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

