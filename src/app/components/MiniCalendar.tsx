import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';

interface MiniCalendarProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  tasksOnDays: number[];
}

type CalendarDay = {
  day: number | null;
  key: string;
};

export function MiniCalendar({
  selectedDate,
  onSelectDate,
  tasksOnDays,
}: MiniCalendarProps) {
  const today = new Date();
  const currentMonth = selectedDate.toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  });

  const daysOfWeek = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays: CalendarDay[] = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push({ day: null, key: `empty-${i}` });
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push({ day: i, key: `day-${i}` });
  }

  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm capitalize">{currentMonth}</h3>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onSelectDate(new Date(year, month - 1, 1))}
            className="w-7 h-7 rounded-lg hover:bg-accent flex items-center justify-center transition-colors"
            aria-label="Mês anterior"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            onClick={() => onSelectDate(new Date(year, month + 1, 1))}
            className="w-7 h-7 rounded-lg hover:bg-accent flex items-center justify-center transition-colors"
            aria-label="Próximo mês"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {daysOfWeek.map((day, i) => (
          <div
            key={`dow-${i}`}
            className="text-center text-xs text-muted-foreground py-2"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map(({ day, key }) => {
          if (day === null) {
            return <div key={key} />;
          }

          const isToday =
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear();
          const isSelectedDay = day === selectedDate.getDate();
          const hasTask = tasksOnDays.includes(day);

          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelectDate(new Date(year, month, day))}
              className={`relative aspect-square rounded-lg text-xs flex items-center justify-center transition-all duration-200 ${
                isSelectedDay
                  ? 'bg-[var(--accent-purple)] text-white'
                  : hasTask
                    ? 'hover:bg-accent text-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              }`}
            >
              {day}
              {hasTask && !isSelectedDay && (
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--accent-purple)]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
