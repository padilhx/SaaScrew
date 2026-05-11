import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down';
  icon: LucideIcon;
  delay?: number;
}

export function StatsCard({ title, value, change, trend, icon: Icon, delay = 0 }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className="bg-card border border-border rounded-xl p-5 hover:border-[var(--accent-purple)]/30 transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--accent-purple)]/20 to-[var(--accent-blue)]/20 flex items-center justify-center">
          <Icon size={20} className="text-[var(--accent-purple)]" />
        </div>
        <span className={`text-xs px-2 py-1 rounded-md ${
          trend === 'up'
            ? 'bg-[var(--accent-green)]/10 text-[var(--accent-green)]'
            : 'bg-[var(--accent-red)]/10 text-[var(--accent-red)]'
        }`}>
          {change}
        </span>
      </div>

      <div>
        <p className="text-2xl mb-1">{value}</p>
        <p className="text-xs text-muted-foreground">{title}</p>
      </div>
    </motion.div>
  );
}
