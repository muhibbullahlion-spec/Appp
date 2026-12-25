'use client';

export function TimerRing({
  elapsedSec,
  totalSec,
  label,
}: {
  elapsedSec: number;
  totalSec: number;
  label: string;
}) {
  const pct = Math.min(elapsedSec / totalSec, 1);
  const R = 90;
  const C = 2 * Math.PI * R;
  const dash = C * (1 - pct);

  const mm = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
  const ss = String(elapsedSec % 60).padStart(2, '0');

  return (
    <div className="relative flex items-center justify-center">
      <svg width="220" height="220" className="-rotate-90">
        <circle cx="110" cy="110" r={R} stroke="#E5E7EB" strokeWidth="12" fill="none" />
        <circle
          cx="110"
          cy="110"
          r={R}
          stroke="#4F8A8B"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={dash}
          style={{ transition: 'stroke-dashoffset 0.5s linear' }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-4xl font-semibold text-slate-700 tabular-nums">
          {mm}:{ss}
        </div>
        <div className="text-xs text-slate-400 mt-1">{label}</div>
      </div>
    </div>
  );
}
