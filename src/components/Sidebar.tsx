import { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { getProfileData, profileList } from '../lib/profileData'
import { Home, Sparkles, Cpu, CheckSquare, Inbox, Settings, Zap, Check } from 'lucide-react'

function ProfileDropdown({ onClose }: { onClose: () => void }) {
  const { context, setContext } = useApp()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) onClose() }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [onClose])

  return (
    <div ref={ref} style={{ position: 'absolute', bottom: 48, left: 0, right: 0, background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, zIndex: 200, overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
      {profileList.map(p => (
        <button key={p.id} onClick={() => { setContext(p.id); onClose() }}
          style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: context === p.id ? 'var(--primary-bg)' : 'transparent', borderBottom: '1px solid var(--border)' }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, color: p.dot }}>{p.label[0]}</div>
          <div style={{ flex: 1, textAlign: 'left' }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--fg)' }}>{p.label}</div>
            <div style={{ fontSize: 11, color: 'var(--fg3)' }}>{p.sub}</div>
          </div>
          {context === p.id && <Check size={14} color="var(--primary)" />}
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: p.dot }} />
        </button>
      ))}
      <button style={{ width: '100%', padding: '10px 12px', fontSize: 12, color: 'var(--fg3)', textAlign: 'center' }}>
        + Criar ou entrar em organização
      </button>
    </div>
  )
}

export function Sidebar() {
  const { context, page, setPage } = useApp()
  const [dropdown, setDropdown] = useState(false)
  const pd = getProfileData(context)

  const navItems = [
    { id: 'home',      label: 'Home',         Icon: Home },
    { sep: 'COPILOTO' },
    { id: 'agent',     label: 'Alter Agent',  Icon: Sparkles, color: 'var(--primary)',  badge: 'Ativo' },
    { sep: 'EQUIPE DIGITAL' },
    { id: 'agents',    label: 'Agentes',      Icon: Cpu,      color: 'var(--emerald)', count: pd.agents.length },
    { sep: 'OPERACIONAL' },
    { id: 'approvals', label: 'Aprovações',   Icon: CheckSquare, badgeNum: pd.approvals.length },
    { id: 'inbox',     label: 'Inbox',        Icon: Inbox },
  ] as const

  return (
    <aside style={{ width: 224, height: '100%', background: 'var(--bg2)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
      {/* Brand */}
      <div style={{ padding: '16px 14px 12px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: 9, background: 'var(--primary-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={15} color="var(--primary)" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg)', letterSpacing: '-0.3px' }}>AFL</div>
            <div style={{ fontSize: 10, color: 'var(--fg3)' }}>Agents For Life</div>
          </div>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--emerald)', animation: 'blink 2s ease-in-out infinite' }} />
        </div>
        <div style={{ fontSize: 10, color: 'var(--fg3)', marginTop: 6, paddingLeft: 38 }}>Sistema Operacional</div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '8px', flex: 1, overflowY: 'auto' }}>
        {navItems.map((item, i) => {
          if ('sep' in item) {
            return <div key={i} style={{ fontSize: 10, fontWeight: 600, color: 'var(--fg3)', padding: '14px 8px 5px', letterSpacing: '0.08em' }}>{item.sep}</div>
          }
          const isActive = page === item.id
          const isAlter = item.id === 'agent'
          const isEmerald = item.id === 'agents'
          const activeBg = isAlter ? 'var(--primary-bg)' : isEmerald ? 'var(--emerald-bg)' : 'var(--bg3)'
          const activeBorder = isAlter ? 'var(--primary-border)' : isEmerald ? 'var(--emerald-border)' : 'var(--border)'
          const activeColor = 'color' in item ? item.color : isActive ? 'var(--fg)' : 'var(--fg2)'

          return (
            <button key={item.id} onClick={() => setPage(item.id)} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', borderRadius: 8, marginBottom: 1,
              position: 'relative', background: isActive ? activeBg : 'transparent',
              border: `1px solid ${isActive ? activeBorder : 'transparent'}`,
              color: isActive ? activeColor : 'var(--fg2)', transition: 'all 0.15s',
            }}>
              {isActive && <span style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: 2, height: 16, background: activeColor, borderRadius: '0 2px 2px 0' }} />}
              <item.Icon size={15} color={isActive ? activeColor : 'var(--fg3)'} />
              <span style={{ fontSize: 13, fontWeight: isActive ? 500 : 400, flex: 1, textAlign: 'left' }}>{item.label}</span>
              {'badge' in item && item.badge && (
                <span style={{ fontSize: 10, padding: '1px 7px', borderRadius: 4, background: 'var(--emerald-bg)', color: 'var(--emerald)', border: '1px solid var(--emerald-border)' }}>{item.badge}</span>
              )}
              {'badgeNum' in item && item.badgeNum !== undefined && item.badgeNum > 0 && (
                <span style={{ fontSize: 10, padding: '1px 7px', borderRadius: 4, background: 'var(--yellow-bg)', color: 'var(--yellow)', fontWeight: 600 }}>{item.badgeNum}</span>
              )}
              {'count' in item && item.count !== undefined && (
                <span style={{ fontSize: 11, color: 'var(--fg3)', fontWeight: 500 }}>{item.count}</span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div style={{ borderTop: '1px solid var(--border)', padding: '12px 10px', position: 'relative' }}>
        <button onClick={() => setDropdown(d => !d)} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '7px 8px', borderRadius: 8, background: dropdown ? 'var(--bg3)' : 'transparent', border: `1px solid ${dropdown ? 'var(--border)' : 'transparent'}` }}>
          <div style={{ width: 30, height: 30, borderRadius: 9, background: 'var(--primary-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600, color: 'var(--primary)', flexShrink: 0 }}>F</div>
          <div style={{ flex: 1, textAlign: 'left' }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--fg)' }}>Felipe</div>
            <div style={{ fontSize: 11, color: 'var(--fg3)' }}>felipe@afl.com</div>
          </div>
          <Settings size={13} color="var(--fg3)" />
        </button>
        {dropdown && <ProfileDropdown onClose={() => setDropdown(false)} />}
      </div>
    </aside>
  )
}
