# SaaScrew

Dashboard SaaS moderno para gestão de tarefas, projetos e produtividade, com interface interativa, foco em UX e componentes reutilizáveis.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss&logoColor=white)

## Sobre o projeto

O `SaaScrew` simula um ambiente de trabalho para times de produto e engenharia, reunindo:

- controle de tarefas por status/prioridade
- acompanhamento de projetos com progresso visual
- calendário com dias relevantes
- painel de notificações e ações contextuais
- métricas rápidas e gráfico de produtividade

## Funcionalidades

- **Navegação por seções:** Dashboard, Tarefas, Projetos, Calendário e Análises.
- **Busca e filtros:** pesquisa por tarefa/projeto e filtros por estado (`Todas`, `Em andamento`, `Urgentes`).
- **Fluxo de tarefas:** criação via formulário visual, avanço de status e painel de detalhes.
- **Fluxo de projetos:** progresso por card com atualização rápida e painel de detalhes.
- **Notificações e perfil:** caixas dedicadas na UI (sem popup nativo).
- **Calendário interativo:** seleção de dia, troca de mês e marcação de datas com tarefas.
- **Feedback visual:** banners de sucesso/aviso para ações do usuário.

## Tecnologias

- `React` + `TypeScript`
- `Vite`
- `Tailwind CSS`
- `Lucide React`
- `Motion`

## Estrutura principal

```txt
src/
  main.tsx
  app/
    App.tsx
    components/
      Header.tsx
      Sidebar.tsx
      TaskCard.tsx
      ProjectCard.tsx
      StatsCard.tsx
      MiniCalendar.tsx
      ActivityFeed.tsx
      ProductivityChart.tsx
      ui/...
```

## Como executar

### Pré-requisitos

- Node.js 18+
- npm

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

### Build

```bash
npm run build
```

## Fluxo rápido de uso

- clique em `Nova Tarefa` para abrir o formulário.
- use os filtros para focar nas tarefas importantes.
- clique no sino para abrir a central de notificações.
- clique em cards de tarefas/projetos para ver detalhes.
- use `Avançar status` para movimentar tarefas no fluxo.

## Roadmap sugerido

- persistência com `localStorage` ou API
- autenticação/autorização
- testes com Vitest + Testing Library
- responsividade avançada
- internacionalização (i18n)

## Licença

Uso livre para estudo, demonstração e evolução do projeto.
