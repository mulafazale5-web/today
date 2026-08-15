import React from 'react';

interface ProgressBarProps {
  progress: number;
  height?: string;
  showText?: boolean;
  colorClass?: string;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  height = 'h-2.5',
  showText = false,
  colorClass = 'bg-gradient-to-r from-blue-600 to-indigo-600',
  className = ''
}) => {
  const clampedProgress = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <div className={`w-full ${className}`}>
      {showText && (
        <div className="flex justify-between items-center text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
          <span>Course Progress</span>
          <span className="text-blue-600 dark:text-blue-400 font-bold">{clampedProgress}%</span>
        </div>
      )}
      <div className={`w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden ${height} border border-slate-200/60 dark:border-slate-700/60 shadow-inner`}>
        <div
          className={`${height} ${colorClass} rounded-full transition-all duration-700 ease-out shadow-sm`}
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
    </div>
  );
};
