import { motion } from 'motion/react';
import { Clock, MessageSquare, Paperclip } from 'lucide-react';

interface TaskCardProps {
  id: number;
  title: string;
  project: string;
  priority: 'high' | 'medium' | 'low';
  status: 'todo' | 'progress' | 'review' | 'done';
  dueDate: string;
  comments?: number;
  attachments?: number;
  delay?: number;
  onOpen: (taskId: number) => void;
  onAdvanceStatus: (taskId: number) => void;
}

const priorityColors = {
  high: 'var(--priority-high)',
  medium: 'var(--priority-medium)',
  low: 'var(--priority-low)',
};

const statusColors = {
  todo: 'var(--status-todo)',
  progress: 'var(--status-progress)',
  review: 'var(--status-review)',
  done: 'var(--status-done)',
};

const statusLabels = {
  todo: 'A fazer',
  progress: 'Em andamento',
  review: 'Em revisão',
  done: 'Concluído',
};

export function TaskCard({
  id,
  title,
  project,
  priority,
  status,
  dueDate,
  comments = 0,
  attachments = 0,
  delay = 0,
  onOpen,
  onAdvanceStatus,
}: TaskCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -2 }}
      onClick={() => onOpen(id)}
      className="group relative bg-card border border-border rounded-xl p-4 hover:border-[var(--accent-purple)]/30 hover:shadow-lg hover:shadow-[var(--accent-purple)]/5 transition-all duration-300 cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-sm mb-1.5 group-hover:text-[var(--accent-purple)] transition-colors">{title}</h3>
          <p className="text-xs text-muted-foreground">{project}</p>
        </div>
        <div
          className="w-2 h-2 rounded-full shrink-0 mt-1.5"
          style={{ backgroundColor: priorityColors[priority] }}
        />
      </div>

      <div className="flex items-center gap-2 mb-3">
        <span
          className="px-2 py-0.5 rounded-md text-xs"
          style={{
            backgroundColor: `${statusColors[status]}20`,
            color: statusColors[status]
          }}
        >
          {statusLabels[status]}
        </span>
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Clock size={12} />
          <span>{dueDate}</span>
        </div>

        <div className="flex items-center gap-3">
          {comments > 0 && (
            <div className="flex items-center gap-1">
              <MessageSquare size={12} />
              <span>{comments}</span>
            </div>
          )}
          {attachments > 0 && (
            <div className="flex items-center gap-1">
              <Paperclip size={12} />
              <span>{attachments}</span>
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onAdvanceStatus(id);
        }}
        className="mt-3 w-full px-3 py-2 text-xs rounded-lg bg-accent text-accent-foreground hover:opacity-90 transition-opacity"
      >
        Avançar status
      </button>
    </motion.div>
  );
}
