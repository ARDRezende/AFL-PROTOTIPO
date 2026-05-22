import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { getProfileData, Approval } from '../lib/profileData'
import { CheckCircle2, X, Users, DollarSign, Timer } from 'lucide-react'

interface ApprovalState extends Approval {
  status: 'pending' | 'approved' | 'cancelled' | 'reviewing'
}

const priorityColors: Record<string, { c: string; bg: string; label: string }> = {
  high:   { c: 'var(--red)',     bg: 'var(--red-bg)',     label: 'Alta' },
  medium: { c: 'var(--yellow)',  bg: 'var(--yellow-bg)',  label: 'Média' },
  low:    { c: 'var(--emerald)', bg: 'var(--emerald-bg)', label: 'Baixa' },
}

export function Approvals() {
  const { context } = useApp()
  const [states, setStates] = useState<ApprovalState[]>([])

  useEffect(() => {
    const d = getProfileData(context)
    setStates(d.approvals.map(a => ({ ...a, status: 'pending' })))
  }, [context])

  const act = (id: string, st: ApprovalState['status']) =>
    setStates(ss => ss.map(s => s.id === id ? { ...s, status: st } : s))

  const pending = states.filter(s => s.status === 'pending')
  const resolved = states.filter(s => s.status !== 'pending')

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600 }}>Aprovações Operacionais</h2>
        {pending.length > 0 && (
          <span style={{ fontSize: 12, padding: '2px 8px', borderRadius: 6, background: 'var(--yellow-bg)', color: 'var(--yellow)', fontWeight: 600 }}>{pending.length} pendentes</span>
        )}
      </div>

      {pending.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}><CheckCircle2 size={48} color="var(--emerald)" /></div>
          <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 6 }}>Tudo aprovado!</div>
          <div style={{ fontSize: 13, color: 'var(--fg3)' }}>Sua equipe digital está operando de forma autônoma.</div>
        </div>
      )}

      {pending.map((a, i) => {
        const p = priorityColors[a.priority] ?? priorityColors.medium
        return (
          <div key={a.id} className="fadein" style={{ background: 'var(--card)', border: `1px solid ${i === 0 ? 'var(--primary-border)' : 'var(--border)'}`, borderRadius: 12, padding: 16, marginBottom: 12, boxShadow: i === 0 ? '0 0 24px hsla(239,84%,67%,0.07)' : 'none' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12 }}>
              {i === 0 && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', marginTop: 4, flexShrink: 0, animation: 'blink 2s infinite' }} />}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 14, fontWeight: 500 }}>{a.title}</span>
                  <span style={{ fontSize: 10, padding: '1px 7px', borderRadius: 4, background: p.bg, color: p.c }}>{p.label}</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--fg3)', marginBottom: 4 }}>{a.description}</div>
                <div style={{ fontSize: 11, color: 'var(--fg3)' }}>por {a.agent}</div>
              </div>
            </div>

            {(a.contacts || a.cost || a.time) && (
              <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
                {a.contacts && <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 6, background: 'var(--bg3)', fontSize: 12, color: 'var(--fg3)' }}><Users size={12} />{a.contacts.toLocaleString()}</div>}
                {a.cost && <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 6, background: 'var(--bg3)', fontSize: 12, color: 'var(--fg3)' }}><DollarSign size={12} />{a.cost}</div>}
                {a.time && <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 6, background: 'var(--bg3)', fontSize: 12, color: 'var(--fg3)' }}><Timer size={12} />{a.time}</div>}
              </div>
            )}

            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => act(a.id, 'approved')} style={{ padding: '7px 18px', borderRadius: 8, background: 'var(--primary)', color: '#fff', fontSize: 13, fontWeight: 500 }}>Aprovar</button>
              <button onClick={() => act(a.id, 'reviewing')} style={{ padding: '7px 16px', borderRadius: 8, background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--fg)', fontSize: 13 }}>Revisar</button>
              <button onClick={() => act(a.id, 'cancelled')} style={{ padding: '7px 14px', borderRadius: 8, color: 'var(--fg3)', fontSize: 13 }}>Cancelar</button>
            </div>
          </div>
        )
      })}

      {resolved.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg3)', letterSpacing: '0.08em', marginBottom: 12 }}>RESOLVIDAS NESTA SESSÃO</div>
          {resolved.map(a => (
            <div key={a.id} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10, padding: 12, marginBottom: 8, opacity: 0.6, display: 'flex', alignItems: 'center', gap: 10 }}>
              {a.status === 'approved' ? <CheckCircle2 size={14} color="var(--emerald)" /> : <X size={14} color="var(--red)" />}
              <span style={{ fontSize: 13, flex: 1 }}>{a.title}</span>
              <span style={{ fontSize: 11, color: 'var(--fg3)' }}>{a.status === 'approved' ? 'Aprovado' : 'Cancelado'}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
