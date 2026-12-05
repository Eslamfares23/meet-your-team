import React from 'react';
import { useApp } from '../context/AppContext';
import MatchScoreBadge from './MatchScoreBadge';
import SkillTag from './SkillTag';
import { Clock, MapPin, Check, Send, UserCheck, Star, ExternalLink } from 'lucide-react';
import { getInitialsAvatar } from '../lib/avatar';

export default function StudentCard({ student, featured = false }) {
  const { openModal, sendInvitation, invitedStudents } = useApp();
  const isInvited = invitedStudents.includes(student.id);

  return (
    <div className={`bg-white rounded-xl border border-slate-200/90 shadow-card hover:shadow-elevated transition-all duration-200 flex flex-col justify-between overflow-hidden group ${
      featured ? 'ring-2 ring-purple-500/20' : ''
    }`}>
      <div className="p-5">
        {/* Header: Avatar, Info & Match Score */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <img
                src={student.avatar || getInitialsAvatar(student.name)}
                alt={student.name}
                className="w-13 h-13 rounded-full object-cover ring-2 ring-purple-100 group-hover:ring-purple-400 transition-all"
              />
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-navy-900 group-hover:text-purple-700 transition-colors">
                  {student.name}
                </h3>
                {student.rating && (
                  <span className="inline-flex items-center text-xs font-medium text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500 mr-0.5" />
                    {student.rating}
                  </span>
                )}
              </div>
              <p className="text-sm font-medium text-purple-700">{student.preferredRole}</p>
              <p className="text-xs text-navy-500 truncate max-w-[190px]">
                {student.university}
              </p>
            </div>
          </div>
          <MatchScoreBadge score={student.matchPercentage} />
        </div>

        {/* Short Bio */}
        <p className="text-xs text-navy-600 line-clamp-2 mb-4 leading-relaxed">
          {student.bio}
        </p>

        {/* Metadata: Availability & Timezone */}
        <div className="grid grid-cols-2 gap-2 py-2.5 px-3 bg-slate-50/80 rounded-lg border border-slate-100 mb-4 text-xs">
          <div className="flex items-center gap-1.5 text-navy-600">
            <Clock className="w-3.5 h-3.5 text-navy-400" />
            <span className="font-medium text-navy-800">{student.availability}</span>
          </div>
          <div className="flex items-center gap-1.5 text-navy-600 truncate">
            <MapPin className="w-3.5 h-3.5 text-navy-400" />
            <span className="truncate">{student.timezone}</span>
          </div>
        </div>

        {/* Main Skills */}
        <div>
          <div className="text-[11px] font-semibold text-navy-400 uppercase tracking-wider mb-2">
            Main Skills
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(student?.skills || []).slice(0, 4).map((skill, index) => {
              const skillName = typeof skill === 'string' ? skill : (skill?.name || '');
              const skillCategory = typeof skill === 'object' && skill?.category 
                ? skill.category 
                : (['Figma', 'Prototyping', 'Design Systems'].includes(skillName) ? 'Design' :
                   ['Python', 'Go', 'Docker', 'FastAPI'].includes(skillName) ? 'Backend' :
                   ['PyTorch', 'LangChain'].includes(skillName) ? 'AI' : 'Frontend');
              return (
                <SkillTag 
                  key={index} 
                  name={skillName} 
                  size="sm"
                  category={skillCategory} 
                />
              );
            })}
            {(student?.skills || []).length > 4 && (
              <span className="text-[11px] text-navy-500 self-center font-medium pl-1">
                +{(student?.skills || []).length - 4} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-2">
        <button
          onClick={() => openModal('profile', student)}
          className="px-3.5 py-1.5 text-xs font-semibold text-navy-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:border-slate-400 transition-colors flex items-center gap-1.5"
        >
          View Profile
          <ExternalLink className="w-3 h-3 text-navy-400" />
        </button>

        <button
          onClick={() => sendInvitation(student)}
          disabled={isInvited}
          className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
            isInvited
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
              : 'bg-purple-600 text-white hover:bg-purple-700 active:scale-95 shadow-sm shadow-purple-600/20'
          }`}
        >
          {isInvited ? (
            <>
              <Check className="w-3.5 h-3.5" />
              Invited
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              Send Invitation
            </>
          )}
        </button>
      </div>
    </div>
  );
}

