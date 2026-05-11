import { Search, Bell, User } from 'lucide-react';
import React from 'react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onNotificationsClick: () => void;
  onProfileClick: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  onNotificationsClick,
  onProfileClick,
}: HeaderProps) {
  return (
    <header className="sticky top-0 h-16 bg-background/80 backdrop-blur-xl border-b border-border flex items-center justify-between px-8 z-40">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Pesquisar tarefas, projetos..."
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            className="w-full h-10 bg-input border border-border rounded-lg pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onNotificationsClick}
          className="relative w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
          aria-label="Abrir notificações"
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--accent-red)] rounded-full" />
        </button>

        <div className="h-6 w-px bg-border" />

        <button
          type="button"
          onClick={onProfileClick}
          className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-accent transition-all group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-blue)] flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
          <div className="hidden md:flex flex-col items-start">
            <span className="text-sm">João Silva</span>
            <span className="text-xs text-muted-foreground">Desenvolvedor</span>
          </div>
        </button>
      </div>
    </header>
  );
}
