import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { getProfileData } from '../lib/profileData'
import { LiveTicker } from './LiveTicker'

export function Header() {
  const { context } = useApp()
  const pd = getProfileData(context)
  const [ops, setOps] = useState(1248)
  const [sync, setSync] = useState(12)

  useEffect(() => { const t = setInterval(() => setOps(v => v + 1), 7000); return () => clearInterval(t) }, [])
  useEffect(() => { const t = setInterval(() => setSync(v => v + 1), 1000); return () => clearInterval(t) }, [])

  const fmtSync = (v: number) => v < 60 ? `${v}s` : `${Math.floor(v / 60)}min`

  return (
    <header style={{ height: 48, background: 'var(--bg2)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', padding: '0 16px', gap: 14, flexShrink: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
        <span style={{ color: 'var(--fg3)' }}>Perfil:</span>
        <span style={{ color: 'var(--fg)', fontWeight: 500, padding: '2px 10px', borderRadius: 6, background: 'var(--bg3)', border: '1px solid var(--border)' }}>{pd.label}</span>
      </div>
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
        <LiveTicker />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12 }}>
        <span style={{ color: 'var(--fg3)', fontFamily: 'monospace' }}>{ops.toLocaleString('pt-BR')} ops</span>
        <span style={{ color: 'var(--fg3)' }}>3/4</span>
        <span style={{ color: 'var(--fg3)' }}>{fmtSync(sync)}</span>
        <span style={{ color: 'var(--emerald)', background: 'var(--emerald-bg)', padding: '2px 10px', borderRadius: 4, fontSize: 11, fontWeight: 500 }}>● Saudável</span>
      </div>
    </header>
  )
}
