# AFL — Agents For Life

Protótipo navegável da plataforma AFL. Dark mode, React + Vite + TypeScript.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173)

## Build para produção

```bash
npm run build
```

## Deploy no GitHub Pages

1. Crie um repositório no GitHub
2. Faça push deste projeto
3. Vá em **Settings → Pages**
4. Em **Source**, selecione **GitHub Actions**
5. Crie o arquivo `.github/workflows/deploy.yml` (já incluso neste projeto)
6. Faça push — o site estará em `https://<seu-usuario>.github.io/<nome-do-repo>`

## Estrutura

```
src/
├── main.tsx              # Entry point
├── App.tsx               # Roteamento
├── index.css             # Variáveis CSS e estilos globais
├── context/
│   └── AppContext.tsx    # Estado global (contexto/perfil + página)
├── components/
│   ├── Sidebar.tsx       # Sidebar + dropdown de perfis
│   ├── Header.tsx        # Header com live ticker
│   ├── LiveTicker.tsx    # Ticker de eventos ao vivo
│   ├── StatusBadge.tsx   # Badge de status reutilizável
│   └── TypingDots.tsx    # Animação de digitação
├── pages/
│   ├── Home.tsx          # Página inicial com Alter Agent como herói
│   ├── AlterAgent.tsx    # Dashboard do copiloto + chat
│   ├── Approvals.tsx     # Aprovações operacionais
│   ├── Inbox.tsx         # Histórico master-detail
│   ├── Agents.tsx        # Grid da equipe digital
│   └── Delegation.tsx    # Flow narrativo de delegação
└── lib/
    ├── profileData.ts    # Dados mockados por perfil
    └── utils.ts          # Helpers
```

## Perfis disponíveis

- **Pessoal** — Felipe pessoal (2 agentes)
- **Eduzz** — Workspace Eduzz (3 agentes, padrão)
- **XPTO** — Cliente XPTO (2 agentes)

Troque pelo ícone do usuário na sidebar.
