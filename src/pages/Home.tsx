import { useApp } from '../context/AppContext'
import { getProfileData } from '../lib/profileData'
import { Sparkles, ArrowRight, CheckCircle2, Clock } from 'lucide-react'

const greetings: Record<string, string> = {
  pessoal: 'Bom dia, Felipe.',
  eduzz: 'Bom dia, Eduzz.',
  xpto: 'Bom dia, XPTO.',
}

export function Home() {
  const { context, setPage } = useApp()
  const data = getProfileData(context)
  const suggestions = ['Resumir inbox de hoje', 'Atualizar pipeline CRM', 'Enviar relatório semanal']

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: '32px 28px', maxWidth: 660, margin: '0 auto' }}>
      {/* Greeting */}
      <div style={{ marginBottom: 32 }} className="fadein">
        <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.5px', marginBottom: 4 }}>
          {greetings[context] ?? greetings.eduzz}
        </h1>
        <p style={{ fontSize: 13, color: 'var(--fg3)' }}>Sua operação está saudável.</p>
      </div>

      {/* Alter Agent Hero */}
      <div className="fadein" style={{ background: 'var(--card)', border: '1px solid var(--primary-border)', borderRadius: 14, padding: 20, marginBottom: 24, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg,transparent,var(--primary),transparent)' }} />
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 16 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--primary-bg)', border: '1px solid var(--primary-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', flexShrink: 0 }}>
            <Sparkles size={20} color="var(--primary)" />
            <div style={{ position: 'absolute', bottom: -2, right: -2, width: 9, height: 9, borderRadius: '50%', background: 'var(--emerald)', border: '2px solid var(--card)' }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>Alter Agent</span>
              <span style={{ fontSize: 10, color: 'var(--emerald)', background: 'var(--emerald-bg)', padding: '1px 7px', borderRadius: 4, border: '1px solid var(--emerald-border)' }}>Ativo</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--fg3)' }}>Copiloto operacional · ativo</div>
          </div>
        </div>

        <p style={{ fontSize: 14, color: 'rgba(250,250,250,0.8)', lineHeight: 1.75, marginBottom: 16 }}>{data.copilotoBriefing}</p>

        {data.recommendations.slice(0, 2).map((r, i) => (
          <div key={i} style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 10, padding: 12, marginBottom: 8, display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--primary)', marginTop: 5, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{r.title}</div>
              <div style={{ fontSize: 12, color: 'var(--fg3)' }}>{r.detail}</div>
            </div>
            <button onClick={() => setPage('approvals')} style={{ fontSize: 11, padding: '4px 10px', borderRadius: 6, background: r.actionStyle === 'primary' ? 'var(--primary-bg)' : 'var(--bg)', border: `1px solid ${r.actionStyle === 'primary' ? 'var(--primary-border)' : 'var(--border)'}`, color: r.actionStyle === 'primary' ? 'var(--primary)' : 'var(--fg3)', whiteSpace: 'nowrap' }}>{r.action}</button>
          </div>
        ))}

        {/* Delegation input */}
        <div onClick={() => setPage('delegation')} style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 10, padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', marginTop: 14 }}>
          <Sparkles size={14} color="var(--primary)" />
          <span style={{ flex: 1, fontSize: 13, color: 'var(--fg3)' }}>O que deseja delegar hoje?</span>
          <ArrowRight size={14} color="var(--fg3)" />
        </div>

        {/* Quick suggestions */}
        <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
          {suggestions.map((s, i) => (
            <button key={i} onClick={() => setPage('delegation')} style={{ fontSize: 12, padding: '5px 12px', borderRadius: 20, background: 'var(--primary-bg)', border: '1px solid var(--primary-border)', color: 'var(--primary)' }}>{s}</button>
          ))}
        </div>
      </div>

      <div style={{ height: 1, background: 'var(--border)', margin: '0 0 24px' }} />

      {/* Recent executions */}
      <div style={{ marginBottom: 24 }} className="fadein">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg3)', letterSpacing: '0.08em' }}>EXECUÇÕES RECENTES</span>
          <button onClick={() => setPage('inbox')} style={{ fontSize: 12, color: 'var(--primary)' }}>Ver todas →</button>
        </div>
        {data.executions.map((e, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0', borderBottom: i < data.executions.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <CheckCircle2 size={15} color="var(--emerald)" />
            <span style={{ flex: 1, fontSize: 13 }}>{e.title}</span>
            <span style={{ fontSize: 12, color: 'var(--fg3)' }}>{e.agent}</span>
            <span style={{ fontSize: 11, color: 'var(--fg3)', fontVariantNumeric: 'tabular-nums' }}>{e.time}</span>
          </div>
        ))}
      </div>

      {/* Priority approval */}
      {data.approvals[0] && (
        <div className="fadein">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg3)', letterSpacing: '0.08em' }}>APROVAÇÃO PENDENTE</span>
            {data.approvals.length > 1 && (
              <button onClick={() => setPage('approvals')} style={{ fontSize: 12, color: 'var(--yellow)' }}>+{data.approvals.length - 1} mais · Ver todas →</button>
            )}
          </div>
          <div onClick={() => setPage('approvals')} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10, padding: 14, cursor: 'pointer', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <Clock size={16} color="var(--yellow)" style={{ marginTop: 1 }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 3 }}>{data.approvals[0].title}</div>
              <div style={{ fontSize: 12, color: 'var(--fg3)', marginBottom: 4 }}>{data.approvals[0].description}</div>
              <div style={{ fontSize: 11, color: 'var(--fg3)' }}>por {data.approvals[0].agent}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
