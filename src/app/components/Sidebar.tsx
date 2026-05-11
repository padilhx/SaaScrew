import { LayoutDashboard, CheckSquare, Calendar, BarChart3, Settings, FolderKanban } from 'lucide-react';

export type NavigationSection = 'dashboard' | 'tasks' | 'projects' | 'calendar' | 'analytics';

interface SidebarProps {
  activeSection: NavigationSection;
  onSectionChange: (section: NavigationSection) => void;
  onSettingsClick: () => void;
}

export function Sidebar({ activeSection, onSectionChange, onSettingsClick }: SidebarProps) {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', key: 'dashboard' as const },
    { icon: CheckSquare, label: 'Tarefas', key: 'tasks' as const },
    { icon: FolderKanban, label: 'Projetos', key: 'projects' as const },
    { icon: Calendar, label: 'Calendário', key: 'calendar' as const },
    { icon: BarChart3, label: 'Análises', key: 'analytics' as const },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-16 bg-[var(--sidebar)] border-r border-[var(--sidebar-border)] flex flex-col items-center py-6 gap-8 z-50">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-blue)] flex items-center justify-center">
        <span className="text-white font-bold text-lg">F</span>
      </div>

      <nav className="flex-1 flex flex-col gap-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onSectionChange(item.key)}
            aria-label={`Abrir ${item.label}`}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 relative group ${
              activeSection === item.key
                ? 'bg-[var(--sidebar-accent)] text-[var(--accent-purple)]'
                : 'text-[var(--sidebar-foreground)] hover:text-foreground hover:bg-[var(--sidebar-accent)]'
            }`}
          >
            <item.icon size={20} />
            {activeSection === item.key && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[var(--accent-purple)] rounded-r-full" />
            )}
            <div className="absolute left-full ml-3 px-3 py-1.5 bg-popover border border-border rounded-lg text-sm whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity">
              {item.label}
            </div>
          </button>
        ))}
      </nav>

      <button
        type="button"
        onClick={onSettingsClick}
        aria-label="Abrir configurações"
        className="w-10 h-10 rounded-lg flex items-center justify-center text-[var(--sidebar-foreground)] hover:text-foreground hover:bg-[var(--sidebar-accent)] transition-all duration-200"
      >
        <Settings size={20} />
      </button>
    </aside>
  );
}
