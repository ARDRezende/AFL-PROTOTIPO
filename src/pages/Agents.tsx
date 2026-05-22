import { useApp } from '../context/AppContext'
import { getProfileData } from '../lib/profileData'
import { Cpu, Activity } from 'lucide-react'
import { StatusBadge } from '../components/StatusBadge'

const intColors: Record<string, string> = {
  Eduzz: 'var(--yellow)', WhatsApp: 'var(--emerald)', Notion: 'var(--fg3)',
  HubSpot: 'var(--primary)', Gmail: 'var(--red)',
  'Google Calendar': 'var(--blue)', 'Google Sheets': 'var(--emerald)', Outlook: 'var(--blue)',
}

export function Agents() {
  const { context } = useApp()
  const agents = getProfileData(context).agents

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600 }}>Equipe Digital</h2>
        <span style={{ fontSize: 12, color: 'var(--emerald)', background: 'var(--emerald-bg)', padding: '2px 10px', borderRadius: 6, border: '1px solid var(--emerald-border)' }}>{agents.length} agentes</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))', gap: 14 }}>
        {agents.map(a => (
          <div key={a.id} className="fadein" style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: 18 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 11, background: 'var(--emerald-bg)', border: '1px solid var(--emerald-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Cpu size={19} color="var(--emerald)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 2 }}>{a.name}</div>
                <div style={{ fontSize: 12, color: 'var(--fg3)', marginBottom: 6 }}>{a.role}</div>
                <StatusBadge status={a.status} />
              </div>
            </div>

            <p style={{ fontSize: 12, color: 'var(--fg3)', marginBottom: 12, lineHeight: 1.6 }}>{a.description}</p>

            {a.currentTask && (
              <div style={{ background: 'var(--bg3)', borderRadius: 8, padding: '6px 10px', marginBottom: 10, fontSize: 12, color: 'var(--fg2)' }}>{a.currentTask}</div>
            )}

            {/* Success rate */}
            <div style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 11, color: 'var(--fg3)' }}>Taxa de sucesso</span>
                <span style={{ fontSize: 11, color: 'var(--emerald)', fontWeight: 500 }}>{a.successRate}%</span>
              </div>
              <div style={{ height: 3, background: 'var(--bg3)', borderRadius: 2 }}>
                <div style={{ height: '100%', width: `${a.successRate}%`, background: 'var(--emerald)', borderRadius: 2 }} />
              </div>
            </div>

            {/* Integrations */}
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 10 }}>
              {a.integrations.map(s => (
                <span key={s} style={{ fontSize: 10, padding: '2px 7px', borderRadius: 4, background: 'var(--bg3)', border: '1px solid var(--border)', color: intColors[s] ?? 'var(--fg3)' }}>{s}</span>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 11, color: 'var(--fg3)' }}>{a.lastActivity} · {a.lastActivityTime}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--fg3)' }}>
                <Activity size={11} color="var(--fg3)" />{a.operationsToday} hoje
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
