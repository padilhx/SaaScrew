import { CheckCircle2, MessageSquare, FileText, UserPlus } from 'lucide-react';

interface Activity {
  type: 'task' | 'comment' | 'document' | 'member';
  title: string;
  time: string;
  user: string;
}

const activities: Activity[] = [
  { type: 'task', title: 'concluiu "Design do Dashboard"', time: '5 min atrás', user: 'Você' },
  { type: 'comment', title: 'comentou em "API Integration"', time: '23 min atrás', user: 'Maria Santos' },
  { type: 'document', title: 'atualizou a documentação', time: '1h atrás', user: 'Pedro Costa' },
  { type: 'task', title: 'concluiu "Code Review"', time: '2h atrás', user: 'Você' },
  { type: 'member', title: 'adicionou Ana Silva ao projeto', time: '3h atrás', user: 'João Silva' },
];

const iconMap = {
  task: CheckCircle2,
  comment: MessageSquare,
  document: FileText,
  member: UserPlus,
};

const colorMap = {
  task: 'var(--accent-green)',
  comment: 'var(--accent-blue)',
  document: 'var(--accent-yellow)',
  member: 'var(--accent-purple)',
};

interface ActivityFeedProps {
  onClear: () => void;
}

export function ActivityFeed({ onClear }: ActivityFeedProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm">Atividades Recentes</h3>
        <button
          type="button"
          onClick={onClear}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          Limpar
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity, i) => {
          const Icon = iconMap[activity.type];

          return (
            <div key={i} className="flex items-start gap-3 group">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${colorMap[activity.type]}20` }}
              >
                <Icon size={14} style={{ color: colorMap[activity.type] }} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm">
                  <span className="text-foreground">{activity.user}</span>
                  {' '}
                  <span className="text-muted-foreground">{activity.title}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
