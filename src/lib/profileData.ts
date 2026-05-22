export interface Agent {
  id: string
  name: string
  role: string
  description: string
  status: 'active' | 'paused' | 'error'
  lastActivity: string
  lastActivityTime: string
  currentTask: string | null
  operationsToday: number
  successRate: number
  integrations: string[]
  skills: string[]
}

export interface Execution {
  title: string
  agent: string
  time: string
}

export interface Recommendation {
  title: string
  detail: string
  action: string
  actionStyle: 'primary' | 'secondary'
}

export interface Approval {
  id: string
  title: string
  description: string
  contacts?: number
  cost?: string
  time?: string
  agent: string
  priority: 'high' | 'medium' | 'low'
}

export interface InboxStep {
  label: string
  detail: string
  status: 'done' | 'running' | 'error'
}

export interface InboxOperation {
  id: string
  title: string
  agent: string
  status: 'success' | 'running' | 'error'
  time: string
  cost: string
  integrations: string[]
  steps: InboxStep[]
  logs: string[]
}

export interface ProfileData {
  label: string
  sub: string
  dot: string
  metrics: {
    agentesAtivos: number
    aprovacoesPendentes: number
    operacoes: number
    economia: string
  }
  copilotoBriefing: string
  executions: Execution[]
  recommendations: Recommendation[]
  agents: Agent[]
  approvals: Approval[]
  inboxOperations: InboxOperation[]
}

const profiles: Record<string, ProfileData> = {
  pessoal: {
    label: 'Pessoal',
    sub: 'Felipe Pessoal',
    dot: 'var(--primary)',
    metrics: { agentesAtivos: 2, aprovacoesPendentes: 1, operacoes: 234, economia: 'R$ 1.2k' },
    copilotoBriefing:
      'Seu inbox está organizado — 14 emails processados, 3 respondidos automaticamente. Uma aprovação de viagem aguarda sua revisão. Nenhuma anomalia detectada.',
    executions: [
      { title: 'Inbox organizado', agent: 'Agente Email', time: 'há 12min' },
      { title: 'Lembrete criado', agent: 'Agente Pessoal', time: 'há 1h' },
      { title: '3 emails respondidos', agent: 'Agente Email', time: 'há 2h' },
    ],
    recommendations: [
      { title: 'Revisar aprovação de viagem', detail: 'Passagem para São Paulo aguarda confirmação desde ontem.', action: 'Revisar agora', actionStyle: 'primary' },
      { title: '14 emails não lidos', detail: 'Agente identificou 3 que precisam de resposta sua.', action: 'Ver inbox', actionStyle: 'secondary' },
    ],
    agents: [
      { id: 'a1', name: 'Agente Pessoal', role: 'Assistente Pessoal', description: 'Organiza agenda, lembretes e tarefas do dia a dia.', status: 'active', lastActivity: 'Criou lembrete de reunião', lastActivityTime: 'há 12min', currentTask: 'Organizando agenda da semana', operationsToday: 12, successRate: 98, integrations: ['Google Calendar', 'Gmail'], skills: ['Agenda', 'Lembretes', 'Tasks'] },
      { id: 'a2', name: 'Agente Email', role: 'Gerenciador de Email', description: 'Filtra, categoriza e responde emails conforme padrões aprendidos.', status: 'active', lastActivity: 'Respondeu 3 emails', lastActivityTime: 'há 1h', currentTask: 'Filtrando inbox', operationsToday: 8, successRate: 95, integrations: ['Gmail', 'Outlook'], skills: ['Filtros', 'Respostas', 'Categorização'] },
    ],
    approvals: [
      { id: 'ap1', title: 'Aprovação de viagem — São Paulo', description: 'Passagem aérea ida e volta para reunião de parceiros.', cost: 'R$ 890', time: '2 dias', agent: 'Agente Pessoal', priority: 'high' },
    ],
    inboxOperations: [
      { id: 'i1', title: 'Organização de Inbox', agent: 'Agente Email', status: 'success', time: 'há 12min', cost: 'R$ 0,12', integrations: ['Gmail'], steps: [{ label: 'Conectar Gmail', detail: 'Autenticação OAuth', status: 'done' }, { label: 'Analisar emails', detail: '14 emails processados', status: 'done' }, { label: 'Categorizar', detail: '3 categorias criadas', status: 'done' }, { label: 'Responder', detail: '3 respostas automáticas', status: 'done' }], logs: ['[10:23] Conectado ao Gmail', '[10:23] Analisando 14 emails...', '[10:24] Categorização concluída', '[10:24] 3 emails respondidos automaticamente', '[10:24] Operação concluída com sucesso'] },
      { id: 'i2', title: 'Lembrete de Reunião', agent: 'Agente Pessoal', status: 'success', time: 'há 1h', cost: 'R$ 0,03', integrations: ['Google Calendar'], steps: [{ label: 'Verificar agenda', detail: 'Calendário lido', status: 'done' }, { label: 'Criar lembrete', detail: 'Lembrete às 14h', status: 'done' }], logs: ['[09:15] Verificando agenda...', '[09:15] Lembrete criado para 14h'] },
    ],
  },

  eduzz: {
    label: 'Eduzz',
    sub: 'Workspace Eduzz',
    dot: 'var(--emerald)',
    metrics: { agentesAtivos: 3, aprovacoesPendentes: 3, operacoes: 1248, economia: 'R$ 12.4k' },
    copilotoBriefing:
      '45 tickets respondidos hoje com 94% de satisfação. 3 aprovações críticas aguardam — uma campanha de email precisa de autorização urgente. Relatório semanal enviado ao Notion às 8h.',
    executions: [
      { title: '45 tickets respondidos', agent: 'Agente Suporte', time: 'há 5min' },
      { title: 'Relatório enviado ao Notion', agent: 'Agente Comercial', time: 'há 2h' },
      { title: '12 leads qualificados', agent: 'Agente Onboarding', time: 'há 3h' },
    ],
    recommendations: [
      { title: 'Campanha de email urgente', detail: 'Aprovação necessária para envio às 14h — 8.400 contatos impactados.', action: 'Aprovar agora', actionStyle: 'primary' },
      { title: 'Pipeline comercial desatualizado', detail: '3 oportunidades sem movimento há +7 dias.', action: 'Ver pipeline', actionStyle: 'secondary' },
    ],
    agents: [
      { id: 'b1', name: 'Agente Suporte', role: 'Atendimento ao Cliente', description: 'Responde tickets, classifica prioridades e escala para humanos quando necessário.', status: 'active', lastActivity: 'Respondeu 45 tickets', lastActivityTime: 'há 5min', currentTask: 'Respondendo tickets ao vivo', operationsToday: 45, successRate: 94, integrations: ['Eduzz', 'WhatsApp', 'Notion'], skills: ['Suporte', 'Triagem', 'Escalação'] },
      { id: 'b2', name: 'Agente Comercial', role: 'Inteligência Comercial', description: 'Atualiza CRM, qualifica leads e envia relatórios de pipeline.', status: 'active', lastActivity: 'Atualizou 12 leads no CRM', lastActivityTime: 'há 30min', currentTask: 'Atualizando pipeline CRM', operationsToday: 23, successRate: 97, integrations: ['Eduzz', 'HubSpot', 'Notion'], skills: ['CRM', 'Relatórios', 'Pipeline'] },
      { id: 'b3', name: 'Agente Onboarding', role: 'Onboarding de Alunos', description: 'Acompanha novos alunos, envia boas-vindas e monitora progresso.', status: 'paused', lastActivity: 'Enviou 12 emails de boas-vindas', lastActivityTime: 'há 2h', currentTask: null, operationsToday: 12, successRate: 91, integrations: ['Eduzz', 'Gmail'], skills: ['Boas-vindas', 'Progresso', 'Retenção'] },
    ],
    approvals: [
      { id: 'ap2', title: 'Campanha de Email — Black Friday', description: 'Envio para 8.400 contatos com oferta de 40% de desconto.', contacts: 8400, cost: 'R$ 1.200', time: 'Hoje às 14h', agent: 'Agente Comercial', priority: 'high' },
      { id: 'ap3', title: 'Escalação de ticket crítico', description: 'Cliente VIP relatou perda de acesso ao curso há 6h.', time: 'Urgente', agent: 'Agente Suporte', priority: 'high' },
      { id: 'ap4', title: 'Relatório mensal ao cliente', description: 'Envio do relatório de performance de agosto para aprovação.', time: 'Até amanhã', agent: 'Agente Comercial', priority: 'medium' },
    ],
    inboxOperations: [
      { id: 'i3', title: 'Resposta em massa — Suporte', agent: 'Agente Suporte', status: 'success', time: 'há 5min', cost: 'R$ 2.40', integrations: ['Eduzz', 'WhatsApp'], steps: [{ label: 'Buscar tickets abertos', detail: '45 tickets encontrados', status: 'done' }, { label: 'Classificar prioridade', detail: '12 alta, 23 média, 10 baixa', status: 'done' }, { label: 'Gerar respostas', detail: 'IA + base FAQ', status: 'done' }, { label: 'Enviar respostas', detail: '45 enviadas', status: 'done' }, { label: 'Atualizar status', detail: 'Tickets fechados', status: 'done' }], logs: ['[09:00] Iniciando varredura de tickets...', '[09:01] 45 tickets encontrados', '[09:02] Classificação por prioridade concluída', '[09:04] Respostas geradas via FAQ', '[09:05] 45 respostas enviadas', '[09:05] Tickets atualizados', '[09:05] Operação concluída — 94% satisfação'] },
      { id: 'i4', title: 'Qualificação de Leads', agent: 'Agente Onboarding', status: 'running', time: 'em andamento', cost: 'R$ 0,80', integrations: ['Eduzz', 'Gmail'], steps: [{ label: 'Importar leads', detail: '120 leads importados', status: 'done' }, { label: 'Classificar perfil', detail: 'Analisando comportamento', status: 'running' }, { label: 'Enviar sequência', detail: 'Aguardando', status: 'done' }], logs: ['[10:00] Importando 120 leads...', '[10:01] 120 leads importados', '[10:02] Analisando perfil comportamental...'] },
      { id: 'i5', title: 'Relatório Pipeline CRM', agent: 'Agente Comercial', status: 'error', time: 'há 3h', cost: 'R$ 0,15', integrations: ['HubSpot', 'Notion'], steps: [{ label: 'Conectar HubSpot', detail: 'Token expirado', status: 'error' }, { label: 'Extrair dados', detail: 'Não executado', status: 'done' }, { label: 'Enviar ao Notion', detail: 'Não executado', status: 'done' }], logs: ['[07:00] Conectando ao HubSpot...', '[07:01] ERRO: Token de autenticação expirado', '[07:01] Operação interrompida — requer ação manual'] },
    ],
  },

  xpto: {
    label: 'XPTO',
    sub: 'Cliente XPTO',
    dot: 'var(--yellow)',
    metrics: { agentesAtivos: 2, aprovacoesPendentes: 1, operacoes: 567, economia: 'R$ 4.8k' },
    copilotoBriefing:
      '28 mensagens WhatsApp respondidas com tempo médio de 2min. Relatório semanal gerado e aguardando aprovação. Pipeline do cliente atualizado com 3 novas oportunidades.',
    executions: [
      { title: '28 msgs WhatsApp respondidas', agent: 'Agente Atendimento', time: 'há 20min' },
      { title: 'Pipeline atualizado', agent: 'Agente Relatórios', time: 'há 1h' },
      { title: 'Relatório semanal gerado', agent: 'Agente Relatórios', time: 'há 3h' },
    ],
    recommendations: [
      { title: 'Relatório semanal pronto', detail: 'Relatório de performance aguarda sua aprovação para envio ao cliente.', action: 'Revisar', actionStyle: 'primary' },
    ],
    agents: [
      { id: 'c1', name: 'Agente Atendimento', role: 'Atendimento XPTO', description: 'Responde mensagens WhatsApp e e-mails do cliente XPTO.', status: 'active', lastActivity: '28 msgs respondidas', lastActivityTime: 'há 20min', currentTask: 'Monitorando WhatsApp', operationsToday: 28, successRate: 96, integrations: ['WhatsApp', 'Gmail'], skills: ['Atendimento', 'Triagem', 'FAQ'] },
      { id: 'c2', name: 'Agente Relatórios', role: 'Business Intelligence', description: 'Gera relatórios semanais e atualiza pipeline do cliente.', status: 'active', lastActivity: 'Relatório semanal gerado', lastActivityTime: 'há 3h', currentTask: 'Compilando dados do mês', operationsToday: 15, successRate: 99, integrations: ['HubSpot', 'Notion', 'Google Sheets'], skills: ['Relatórios', 'BI', 'Pipeline'] },
    ],
    approvals: [
      { id: 'ap5', title: 'Relatório Semanal — XPTO', description: 'Relatório de performance da semana 34 pronto para envio ao cliente.', time: 'Hoje até 18h', agent: 'Agente Relatórios', priority: 'medium' },
    ],
    inboxOperations: [
      { id: 'i6', title: 'Atendimento WhatsApp', agent: 'Agente Atendimento', status: 'success', time: 'há 20min', cost: 'R$ 1.20', integrations: ['WhatsApp'], steps: [{ label: 'Monitorar mensagens', detail: '28 recebidas', status: 'done' }, { label: 'Classificar intenção', detail: '15 FAQ, 8 suporte, 5 escalação', status: 'done' }, { label: 'Responder automaticamente', detail: '23 respondidas', status: 'done' }, { label: 'Escalar ao humano', detail: '5 escaladas', status: 'done' }], logs: ['[09:30] Monitorando WhatsApp...', '[09:31] 28 mensagens recebidas', '[09:32] Intenções classificadas', '[09:33] 23 respostas automáticas enviadas', '[09:34] 5 escaladas para humano', '[09:34] Operação concluída'] },
    ],
  },
}

export function getProfileData(profileId: string | null): ProfileData {
  return profiles[profileId ?? 'eduzz'] ?? profiles.eduzz
}

export const profileList = [
  { id: 'pessoal', label: 'Pessoal', sub: 'Felipe Pessoal', dot: 'var(--primary)' },
  { id: 'eduzz', label: 'Eduzz', sub: 'Workspace Eduzz', dot: 'var(--emerald)' },
  { id: 'xpto', label: 'XPTO', sub: 'Cliente XPTO', dot: 'var(--yellow)' },
]
