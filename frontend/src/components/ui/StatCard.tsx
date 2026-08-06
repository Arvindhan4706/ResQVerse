import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number | string;
  subLabel?: string;
  color: 'red' | 'orange' | 'blue' | 'green' | 'purple';
  pulse?: boolean;
}

const colorMap = {
  red:    { icon: 'text-red-400',    bg: 'bg-red-500/10',    border: 'border-red-500/20',    glow: 'shadow-[0_0_15px_rgba(239,68,68,0.1)]' },
  orange: { icon: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20', glow: '' },
  blue:   { icon: 'text-blue-400',   bg: 'bg-blue-500/10',   border: 'border-blue-500/20',   glow: '' },
  green:  { icon: 'text-green-400',  bg: 'bg-green-500/10',  border: 'border-green-500/20',  glow: '' },
  purple: { icon: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20', glow: '' },
};

export default function StatCard({ icon: Icon, label, value, subLabel, color, pulse }: StatCardProps) {
  const c = colorMap[color];
  return (
    <div className={`glass-panel rounded-xl p-5 border ${c.border} ${c.glow} flex items-center gap-4`}>
      <div className={`${c.bg} p-3 rounded-lg`}>
        <Icon size={24} className={`${c.icon} ${pulse ? 'animate-pulse' : ''}`} />
      </div>
      <div>
        <p className="text-xs font-bold tracking-widest text-slate-500 uppercase">{label}</p>
        <p className="text-3xl font-extrabold text-white font-mono">{value}</p>
        {subLabel && <p className="text-xs text-slate-500 mt-0.5">{subLabel}</p>}
      </div>
    </div>
  );
}
