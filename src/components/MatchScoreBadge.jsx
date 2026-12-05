import React from 'react';
import { Sparkles } from 'lucide-react';

export default function MatchScoreBadge({ score, size = 'md', showLabel = true }) {
  const numScore = Number(score);

  const getColor = () => {
    if (numScore >= 90) {
      return {
        bg: 'bg-purple-50',
        text: 'text-purple-700',
        border: 'border-purple-200',
        ring: 'stroke-purple-600',
        fill: 'text-purple-600',
        label: 'Exceptional Match'
      };
    }
    if (numScore >= 80) {
      return {
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        border: 'border-emerald-200',
        ring: 'stroke-emerald-600',
        fill: 'text-emerald-600',
        label: 'High Match'
      };
    }
    return {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
      ring: 'stroke-blue-600',
      fill: 'text-blue-600',
      label: 'Good Match'
    };
  };

  const style = getColor();

  if (size === 'sm') {
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border ${style.bg} ${style.text} ${style.border}`}>
        <Sparkles className="w-3 h-3" />
        {numScore}%
      </span>
    );
  }

  if (size === 'lg') {
    return (
      <div className="flex items-center gap-3">
        <div className="relative w-14 h-14 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 36 36">
            <path
              className="text-slate-100"
              strokeWidth="3.5"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className={style.ring}
              strokeDasharray={`${numScore}, 100`}
              strokeWidth="3.5"
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-sm font-bold text-navy-900 leading-none">{numScore}%</span>
          </div>
        </div>
        {showLabel && (
          <div>
            <div className={`text-xs font-semibold uppercase tracking-wider ${style.text}`}>
              {style.label}
            </div>
            <div className="text-xs text-navy-500">Multidimensional Fit</div>
          </div>
        )}
      </div>
    );
  }

  // Medium (standard card view)
  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border shadow-xs ${style.bg} ${style.text} ${style.border}`}>
      <Sparkles className="w-3.5 h-3.5" />
      <span>{numScore}% Match</span>
    </div>
  );
}

