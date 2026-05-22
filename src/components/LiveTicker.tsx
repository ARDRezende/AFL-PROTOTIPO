import { useState, useEffect } from 'react'

const pool = [
  { type: 'success', text: 'Ticket #4821 respondido com 100% satisfação' },
  { type: 'alert',   text: 'Aprovação urgente aguardando sua atenção' },
  { type: 'insight', text: 'Alter Agent detectou padrão de baixa satisfação' },
  { type: 'sync',    text: 'Sincronizado com Eduzz — 45 tickets processados' },
  { type: 'success', text: 'Relatório enviado ao Notion às 8h05' },
  { type: 'pending', text: 'Campanha de email pronta para aprovação' },
  { type: 'insight', text: '76% dos tickets podem ser automatizados' },
  { type: 'success', text: '12 leads qualificados pelo Agente Onboarding' },
  { type: 'alert',   text: 'Token HubSpot expirado — ação necessária' },
  { type: 'sync',    text: '3 agentes operando normalmente' },
]

const colors: Record<string, string> = {
  success: 'var(--emerald)',
  alert:   'var(--yellow)',
  pending: 'var(--blue)',
  insight: 'var(--primary)',
  sync:    'var(--fg3)',
}

export function LiveTicker() {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIdx(i => i + 1), 5000)
    return () => clearInterval(t)
  }, [])
  const ev = pool[idx % pool.length]
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, overflow: 'hidden', maxWidth: 380 }}>
      <div style={{ width: 6, height: 6, borderRadius: '50%', background: colors[ev.type], flexShrink: 0 }} />
      <span style={{ fontSize: 12, color: 'var(--fg3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {ev.text}
      </span>
    </div>
  )
}
