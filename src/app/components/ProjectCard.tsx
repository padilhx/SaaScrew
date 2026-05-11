import { motion } from 'motion/react';
import { MoreHorizontal, Users } from 'lucide-react';

interface ProjectCardProps {
  id: number;
  name: string;
  tasks: {
    total: number;
    completed: number;
  };
  members: number;
  color: string;
  delay?: number;
  onOpen: (projectId: number) => void;
  onMenuClick: (projectId: number) => void;
}

export function ProjectCard({
  id,
  name,
  tasks,
  members,
  color,
  delay = 0,
  onOpen,
  onMenuClick,
}: ProjectCardProps) {
  const progress = (tasks.completed / tasks.total) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      onClick={() => onOpen(id)}
      className="bg-card border border-border rounded-xl p-4 hover:border-[var(--accent-purple)]/30 transition-all duration-300 group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg"
            style={{ backgroundColor: `${color}20` }}
          />
          <div>
            <h3 className="text-sm mb-0.5 group-hover:text-[var(--accent-purple)] transition-colors">{name}</h3>
            <p className="text-xs text-muted-foreground">{tasks.completed}/{tasks.total} tarefas</p>
          </div>
        </div>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onMenuClick(id);
          }}
          className="w-7 h-7 rounded-lg hover:bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
          aria-label={`Mais ações do projeto ${name}`}
        >
          <MoreHorizontal size={14} />
        </button>
      </div>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Progresso</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
                backgroundColor: color
              }}
            />
          </div>
        </div>

        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Users size={12} />
          <span>{members} membros</span>
        </div>
      </div>
    </motion.div>
  );
}
