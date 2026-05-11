import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { TaskCard } from './components/TaskCard';
import { StatsCard } from './components/StatsCard';
import { MiniCalendar } from './components/MiniCalendar';
import { ActivityFeed } from './components/ActivityFeed';
import { ProductivityChart } from './components/ProductivityChart';
import { ProjectCard } from './components/ProjectCard';
import { CheckCircle2, Clock, TrendingUp, Zap } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import type { NavigationSection } from './components/Sidebar';

type TaskItem = {
  id: number;
  title: string;
  project: string;
  priority: 'high' | 'medium' | 'low';
  status: 'todo' | 'progress' | 'review' | 'done';
  dueDate: string;
  comments?: number;
  attachments?: number;
};

type ProjectItem = {
  id: number;
  name: string;
  tasks: { total: number; completed: number };
  members: number;
  color: string;
};

export default function App() {
  const [activeSection, setActiveSection] =
    useState<NavigationSection>('dashboard');
  const [taskFilter, setTaskFilter] = useState<'all' | 'progress' | 'urgent'>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());

  const [tasks, setTasks] = useState<TaskItem[]>([
    {
      id: 1,
      title: 'Implementar autenticação JWT',
      project: 'Sistema de Login',
      priority: 'high',
      status: 'progress',
      dueDate: 'Hoje',
      comments: 3,
      attachments: 2,
    },
    {
      id: 2,
      title: 'Revisar pull request #342',
      project: 'Code Review',
      priority: 'medium',
      status: 'review',
      dueDate: 'Amanhã',
      comments: 5,
    },
    {
      id: 3,
      title: 'Atualizar documentação da API',
      project: 'Documentação',
      priority: 'low',
      status: 'todo',
      dueDate: '10 Mai',
      attachments: 1,
    },
    {
      id: 4,
      title: 'Otimizar queries do banco',
      project: 'Performance',
      priority: 'high',
      status: 'progress',
      dueDate: 'Hoje',
      comments: 2,
    },
    {
      id: 5,
      title: 'Design do componente de upload',
      project: 'UI Components',
      priority: 'medium',
      status: 'todo',
      dueDate: '12 Mai',
    },
    {
      id: 6,
      title: 'Testes unitários - módulo auth',
      project: 'Testes',
      priority: 'high',
      status: 'done',
      dueDate: 'Ontem',
      comments: 1,
    },
  ]);

  const [projects, setProjects] = useState<ProjectItem[]>([
    {
      id: 1,
      name: 'E-commerce Platform',
      tasks: { total: 24, completed: 18 },
      members: 5,
      color: 'var(--accent-purple)',
    },
    {
      id: 2,
      name: 'Mobile App Redesign',
      tasks: { total: 16, completed: 7 },
      members: 3,
      color: 'var(--accent-cyan)',
    },
    {
      id: 3,
      name: 'API v2.0',
      tasks: { total: 12, completed: 12 },
      members: 4,
      color: 'var(--accent-green)',
    },
  ]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesFilter =
        taskFilter === 'all' ||
        (taskFilter === 'progress' && task.status === 'progress') ||
        (taskFilter === 'urgent' && task.priority === 'high');

      if (!matchesFilter) return false;
      if (!searchQuery.trim()) return true;

      const query = searchQuery.toLowerCase();
      return (
        task.title.toLowerCase().includes(query) ||
        task.project.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, taskFilter, tasks]);

  const pendingTasks = tasks.filter((task) => task.status !== 'done').length;
  const tasksOnSelectedMonth = tasks
    .map((task) => Number.parseInt(task.dueDate, 10))
    .filter((day) => Number.isFinite(day) && day > 0 && day <= 31);

  const getNextStatus = (status: TaskItem['status']): TaskItem['status'] => {
    if (status === 'todo') return 'progress';
    if (status === 'progress') return 'review';
    if (status === 'review') return 'done';
    return 'done';
  };

  const handleAdvanceTaskStatus = (taskId: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, status: getNextStatus(task.status) }
          : task
      )
    );
  };

  const handleNewTask = () => {
    const title = window.prompt('Título da nova tarefa:');
    if (!title || !title.trim()) return;

    setTasks((prev) => [
      {
        id: Date.now(),
        title: title.trim(),
        project: 'Geral',
        priority: 'medium',
        status: 'todo',
        dueDate: `${selectedDate.getDate()} Mai`,
      },
      ...prev,
    ]);
    setActiveSection('tasks');
  };

  const handleOpenTask = (taskId: number) => {
    const task = tasks.find((item) => item.id === taskId);
    if (!task) return;
    window.alert(
      `Tarefa: ${task.title}\nProjeto: ${task.project}\nStatus: ${task.status}`
    );
  };

  const handleOpenProject = (projectId: number) => {
    const project = projects.find((item) => item.id === projectId);
    if (!project) return;
    window.alert(
      `${project.name}\n${project.tasks.completed}/${project.tasks.total} tarefas concluídas`
    );
  };

  const handleProjectMenu = (projectId: number) => {
    setProjects((prev) =>
      prev.map((project) => {
        if (
          project.id !== projectId ||
          project.tasks.completed >= project.tasks.total
        ) {
          return project;
        }
        return {
          ...project,
          tasks: {
            ...project.tasks,
            completed: project.tasks.completed + 1,
          },
        };
      })
    );
  };

  const handleSectionChange = (section: NavigationSection) => {
    setActiveSection(section);
    if (section === 'calendar') {
      setTaskFilter('all');
    }
  };

  const showTasks =
    activeSection === 'dashboard' ||
    activeSection === 'tasks' ||
    activeSection === 'calendar';
  const showProjects =
    activeSection === 'dashboard' || activeSection === 'projects';
  const showAnalytics =
    activeSection === 'dashboard' || activeSection === 'analytics';

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        onSettingsClick={() => window.alert('Configurações em breve')}
      />

      <div className="ml-16 min-h-screen flex flex-col">
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onNotificationsClick={() =>
            window.alert('Você tem 3 notificações não lidas')
          }
          onProfileClick={() => window.alert('Perfil de João Silva')}
        />

        <main className="flex-1 p-8">
          <div className="max-w-[1600px] mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl mb-2">Bem-vindo de volta, João 👋</h1>
                <p className="text-muted-foreground text-sm">
                  Você tem {pendingTasks} tarefas pendentes para hoje
                </p>
              </div>
              <button
                type="button"
                onClick={handleNewTask}
                className="px-4 py-2 bg-[var(--accent-purple)] text-white rounded-lg hover:bg-[var(--accent-purple)]/90 transition-colors text-sm flex items-center gap-2"
              >
                <span>Nova Tarefa</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard
                title="Tarefas Concluídas"
                value="28"
                change="+12%"
                trend="up"
                icon={CheckCircle2}
                delay={0}
              />
              <StatsCard
                title="Em Andamento"
                value="12"
                change="+5%"
                trend="up"
                icon={Clock}
                delay={0.1}
              />
              <StatsCard
                title="Taxa de Conclusão"
                value="87%"
                change="+3%"
                trend="up"
                icon={TrendingUp}
                delay={0.2}
              />
              <StatsCard
                title="Produtividade"
                value="92%"
                change="-2%"
                trend="down"
                icon={Zap}
                delay={0.3}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {showTasks && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg">Suas Tarefas</h2>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setTaskFilter('all')}
                          className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${
                            taskFilter === 'all'
                              ? 'bg-accent text-accent-foreground'
                              : 'hover:bg-accent text-muted-foreground'
                          }`}
                        >
                          Todas
                        </button>
                        <button
                          type="button"
                          onClick={() => setTaskFilter('progress')}
                          className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${
                            taskFilter === 'progress'
                              ? 'bg-accent text-accent-foreground'
                              : 'hover:bg-accent text-muted-foreground'
                          }`}
                        >
                          Em andamento
                        </button>
                        <button
                          type="button"
                          onClick={() => setTaskFilter('urgent')}
                          className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${
                            taskFilter === 'urgent'
                              ? 'bg-accent text-accent-foreground'
                              : 'hover:bg-accent text-muted-foreground'
                          }`}
                        >
                          Urgentes
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredTasks.map((task, i) => (
                        <TaskCard
                          key={task.id}
                          {...task}
                          delay={i * 0.05}
                          onOpen={handleOpenTask}
                          onAdvanceStatus={handleAdvanceTaskStatus}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {showProjects && (
                  <div>
                    <h2 className="text-lg mb-4">Projetos Ativos</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {projects.map((project, i) => (
                        <ProjectCard
                          key={project.id}
                          {...project}
                          delay={i * 0.1}
                          onOpen={handleOpenProject}
                          onMenuClick={handleProjectMenu}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {showAnalytics && <ProductivityChart />}
              </div>

              <div className="space-y-6">
                <MiniCalendar
                  selectedDate={selectedDate}
                  onSelectDate={setSelectedDate}
                  tasksOnDays={tasksOnSelectedMonth}
                />
                <ActivityFeed
                  onClear={() =>
                    window.alert('Atividades marcadas como visualizadas')
                  }
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
