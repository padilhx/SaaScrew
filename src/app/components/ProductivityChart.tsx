import { useMemo, useState } from 'react';

const weeklyData = [
  { name: 'Seg', concluidas: 12, criadas: 8 },
  { name: 'Ter', concluidas: 19, criadas: 15 },
  { name: 'Qua', concluidas: 15, criadas: 12 },
  { name: 'Qui', concluidas: 22, criadas: 18 },
  { name: 'Sex', concluidas: 28, criadas: 20 },
  { name: 'Sáb', concluidas: 18, criadas: 10 },
  { name: 'Dom', concluidas: 8, criadas: 5 },
];

export function ProductivityChart() {
  const [period, setPeriod] = useState<'week' | 'month'>('week');
  const data = useMemo(() => {
    if (period === 'week') {
      return weeklyData;
    }

    return weeklyData.map((item) => ({
      ...item,
      concluidas: item.concluidas * 4,
      criadas: item.criadas * 4,
    }));
  }, [period]);

  const maxValue = Math.max(...data.flatMap(d => [d.concluidas, d.criadas]));

  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm">Produtividade Semanal</h3>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPeriod('week')}
              className={`px-2 py-1 rounded-md transition-colors ${
                period === 'week' ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-accent'
              }`}
            >
              7d
            </button>
            <button
              type="button"
              onClick={() => setPeriod('month')}
              className={`px-2 py-1 rounded-md transition-colors ${
                period === 'month' ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-accent'
              }`}
            >
              30d
            </button>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[var(--accent-purple)]" />
            <span className="text-muted-foreground">Concluídas</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[var(--accent-cyan)]" />
            <span className="text-muted-foreground">Criadas</span>
          </div>
        </div>
      </div>

      <div className="relative h-48 flex items-end justify-between gap-3 px-2">
        {data.map((item, index) => {
          const concluidasHeight = (item.concluidas / maxValue) * 100;
          const criadasHeight = (item.criadas / maxValue) * 100;

          return (
            <div key={item.name} className="flex-1 flex flex-col items-center gap-2">
              <div className="relative w-full h-40 flex items-end justify-center gap-1">
                <div className="relative flex-1 group">
                  <div
                    className="w-full bg-gradient-to-t from-[var(--accent-purple)] to-[var(--accent-purple)]/60 rounded-t-md transition-all duration-500 hover:from-[var(--accent-purple)] hover:to-[var(--accent-purple)]"
                    style={{ height: `${concluidasHeight}%` }}
                  />
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-popover border border-border rounded px-2 py-1 text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {item.concluidas}
                  </div>
                </div>

                <div className="relative flex-1 group">
                  <div
                    className="w-full bg-gradient-to-t from-[var(--accent-cyan)] to-[var(--accent-cyan)]/60 rounded-t-md transition-all duration-500 hover:from-[var(--accent-cyan)] hover:to-[var(--accent-cyan)]"
                    style={{ height: `${criadasHeight}%` }}
                  />
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-popover border border-border rounded px-2 py-1 text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {item.criadas}
                  </div>
                </div>
              </div>

              <span className="text-xs text-muted-foreground">{item.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
