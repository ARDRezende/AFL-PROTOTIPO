import { AppProvider, useApp } from './context/AppContext'
import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'
import { Home } from './pages/Home'
import { AlterAgent } from './pages/AlterAgent'
import { Approvals } from './pages/Approvals'
import { Inbox } from './pages/Inbox'
import { Agents } from './pages/Agents'
import { Delegation } from './pages/Delegation'

function Layout() {
  const { page } = useApp()
  return (
    <div style={{ display: 'flex', height: '100%', background: 'var(--bg)', overflow: 'hidden' }}>
      <Sidebar />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Header />
        <div style={{ flex: 1, overflow: 'hidden' }}>
          {page === 'home'      && <Home />}
          {page === 'agent'     && <AlterAgent />}
          {page === 'approvals' && <Approvals />}
          {page === 'inbox'     && <Inbox />}
          {page === 'agents'    && <Agents />}
        </div>
      </main>
    </div>
  )
}

function Router() {
  const { page } = useApp()
  if (page === 'delegation') return <Delegation />
  return <Layout />
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  )
}
