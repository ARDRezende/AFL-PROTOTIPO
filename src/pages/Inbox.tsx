import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { getProfileData } from '../lib/profileData'
import { CheckCircle2, AlertCircle, Loader2, ChevronRight } from 'lucide-react'
import { StatusBadge } from '../components/StatusBadge'

const statusIcons: Record<string, React.ReactNode> = {
  success: <CheckCircle2 size={15} color="var(--emerald)" />,
  error:   <AlertCircle  size={15} color="var(--red)" />,
  running: <Loader2     size={15} color="var(--blue)" style={{ animation: 'spin 1s linear infinite' }} />,
}

const intColors: Record<string, string> = {
  Eduzz: 'var(--yellow)', WhatsApp: 'var(--emerald)', Notion: 'var(--fg3)',
  HubSpot: 'var(--primary)', 'Google Sheets': 'var(--emerald)',
  'Google Calendar': 'var(--blue)', Gmail: 'var(--red)', Outlook: 'var(--blue)',
}

export function Inbox() {
  const { context } = useApp()
  const ops = getProfileData(context).inboxOperations
  const [sel, setSel] = useState(ops[0]?.id)
  const selOp = ops.find(o => o.id === sel) ?? ops[0]

  return (
    <div style={{ height: '100%', display: 'flex', overflow: 'hidden' }}>
      {/* List */}
      <div style={{ width: 264, borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '14px 14px 10px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 14, fontWeight: 500 }}>Inbox Operacional</span>
          <span style={{ fontSize: 11, color: 'var(--fg3)', marginLeft: 'auto' }}>{ops.length}</span>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {ops.map(op => (
            <button key={op.id} onClick={() => setSel(op.id)} style={{ width: '100%', display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 14px', borderBottom: '1px solid var(--border)', background: sel === op.id ? 'var(--primary-bg)' : 'transparent', borderLeft: `2px solid ${sel === op.id ? 'var(--primary)' : 'transparent'}` }}>
              <div style={{ marginTop: 1 }}>{statusIcons[op.status]}</div>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div style={{ fontSize: 13, fontWeight: sel === op.id ? 500 : 400, marginBottom: 2 }}>{op.title}</div>
                <div style={{ fontSize: 11, color: 'var(--fg3)' }}>{op.agent} · {op.time}</div>
              </div>
              {sel === op.id && <ChevronRight size={12} color="var(--fg3)" style={{ marginTop: 3 }} />}
            </button>
          ))}
        </div>
      </div>

      {/* Detail */}
      {selOp && (
        <div style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, flex: 1 }}>{selOp.title}</h3>
            <span style={{ fontSize: 12, color: 'var(--fg3)' }}>por {selOp.agent} · {selOp.time}</span>
            <StatusBadge status={selOp.status} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 14 }}>
            {[{ label: 'Custo', value: selOp.cost }, { label: 'Passos', value: `${selOp.steps.length} etapas` }, { label: 'Integrações', value: `${selOp.integrations.length} serviços` }].map((s, i) => (
              <div key={i} style={{ background: 'var(--bg3)', borderRadius: 8, padding: 12 }}>
                <div style={{ fontSize: 11, color: 'var(--fg3)', marginBottom: 4 }}>{s.label}</div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{s.value}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
            {selOp.integrations.map(s => (
              <span key={s} style={{ fontSize: 11, padding: '3px 9px', borderRadius: 6, background: 'var(--bg3)', border: '1px solid var(--border)', color: intColors[s] ?? 'var(--fg3)' }}>{s}</span>
            ))}
          </div>

          {/* Steps */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg3)', letterSpacing: '0.08em', marginBottom: 10 }}>ETAPAS</div>
            <div style={{ position: 'relative', paddingLeft: 24 }}>
              <div style={{ position: 'absolute', left: 7, top: 0, bottom: 0, width: 1, background: 'var(--border)' }} />
              {selOp.steps.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12, position: 'relative' }}>
                  <div style={{ position: 'absolute', left: -17, width: 10, height: 10, borderRadius: '50%', background: s.status === 'done' ? 'var(--emerald)' : s.status === 'running' ? 'var(--blue)' : 'var(--red)', border: '2px solid var(--bg)', animation: s.status === 'running' ? 'blink 1.5s infinite' : '' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{s.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--fg3)' }}>{s.detail}</div>
                  </div>
                  <StatusBadge status={s.status === 'done' ? 'done' : s.status === 'running' ? 'running' : 'error'} />
                </div>
              ))}
            </div>
          </div>

          {/* Logs */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg3)', letterSpacing: '0.08em', marginBottom: 8 }}>LOGS</div>
            <div style={{ background: '#000', borderRadius: 8, padding: 14, fontFamily: 'monospace', fontSize: 11, lineHeight: 1.9 }}>
              {selOp.logs.map((l, i) => (
                <div key={i} style={{ color: l.includes('ERRO') ? 'var(--red)' : l.includes('concluída') || l.includes('sucesso') || l.includes('Operação concluída') ? 'var(--emerald)' : 'var(--fg3)' }}>{l}</div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
