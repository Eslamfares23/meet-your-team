import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

export default function SkillTag({ 
  name, 
  level, 
  category, 
  verified = false, 
  removable = false, 
  onRemove,
  size = 'md' 
}) {
  const displayName = typeof name === 'object' ? (name?.name || '') : String(name || '');
  const effLevel = level || (typeof name === 'object' ? name?.level : null);
  const effCategory = category || (typeof name === 'object' ? name?.category : null);
  const effVerified = verified || (typeof name === 'object' ? !!name?.verified : false);

  const getCategoryStyles = () => {
    switch (effCategory) {
      case 'Frontend':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Backend':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Design':
        return 'bg-pink-50 text-pink-700 border-pink-200';
      case 'AI/ML':
      case 'AI':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'DevOps':
      case 'Cloud':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const sizeStyles = size === 'sm' 
    ? 'text-xs px-2 py-0.5 gap-1' 
    : size === 'lg' 
    ? 'text-sm px-3 py-1.5 gap-1.5' 
    : 'text-xs px-2.5 py-1 gap-1.5';

  return (
    <span className={`inline-flex items-center font-medium rounded-md border transition-all ${getCategoryStyles()} ${sizeStyles}`}>
      <span>{displayName}</span>
      {effLevel && (
        <span className="opacity-60 text-[10px] font-normal uppercase tracking-wider">
          • {effLevel}
        </span>
      )}
      {effVerified && (
        <CheckCircle2 className="w-3 h-3 text-purple-600 flex-shrink-0" />
      )}
      {removable && (
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onRemove && onRemove();
          }}
          className="hover:opacity-75 focus:outline-none ml-0.5"
          aria-label="Remove skill"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  );
}

