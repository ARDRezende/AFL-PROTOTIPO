import { useState, useEffect, useRef } from 'react'
import { useApp } from '../context/AppContext'
import { Sparkles, Check, Clock, Brain } from 'lucide-react'
import { TypingDots } from '../components/TypingDots'

const aaMessages: Record<string, string> = {
  msg1: 'Entendi. Vou analisar o contexto da sua operação na Eduzz para estruturar a automação.',
  msg2: 'Posso automatizar 76% dos tickets usando a base FAQ existente. Os demais 24% serão escalados para você com raciocínio detalhado.',
  msg3: 'Montando seu Agente de Suporte personalizado com acesso à Eduzz, WhatsApp e FAQ Base...',
}

const opLogs = [
  { t: 'info',    tx: '[09:00:01] Inicializando Agente de Suporte...' },
  { t: 'success', tx: '[09:00:02] Conectado à plataforma Eduzz' },
  { t: 'success', tx: '[09:00:03] WhatsApp Business API autenticado' },
  { t: 'data',    tx: '[09:00:04] 847 tickets carregados — 312 abertos' },
  { t: 'success', tx: '[09:00:05] Base FAQ indexada — 1.240 entradas' },
  { t: 'info',    tx: '[09:00:06] Classificando intenções com modelo proprietário...' },
  { t: 'success', tx: '[09:00:08] 76% classificados para resposta automática' },
  { t: 'warn',    tx: '[09:00:10] 3 tickets escalados para aprovação humana' },
]

const logColors: Record<string, string> = {
  success: 'var(--emerald)', warn: 'var(--yellow)', data: 'var(--blue)', info: 'var(--fg3)',
}

const buildingSteps = [
  'Configurar permissões de acesso',
  'Conectar integrações Eduzz + WhatsApp',
  'Treinar com base FAQ existente',
  'Configurar regras de escalonamento',
  'Ativar monitoramento em tempo real',
]

const progressStepLabels = ['Intenção', 'Contexto', 'Integrações', 'Criando', 'Arquitetura', 'Executando', 'Explicando', 'Aprovação', 'Ativo']

const SEQUENCE: Array<[number, string]> = [
  [0, 'intent'], [400, 'thinking'], [1600, 'msg1'], [2400, 'context'],
  [4000, 'msg2'], [5200, 'integrations'], [8000, 'msg3'], [9000, 'building'],
  [13500, 'architecture'], [15000, 'op-header'],
  [15600, 'log0'], [16200, 'log1'], [16900, 'log2'], [17500, 'log3'],
  [18100, 'log4'], [18800, 'log5'], [19400, 'log6'], [20100, 'log7'],
  [22000, 'explain'], [24000, 'approval'],
]

interface Moment { id: string; type: string; text?: string; log?: { t: string; tx: string } }

export function Delegation() {
  const { setPage } = useApp()
  const [phase, setPhase] = useState<'input' | 'running'>('input')
  const [moments, setMoments] = useState<Moment[]>([])
  const [step, setStep] = useState(0)
  const [bSteps, setBSteps] = useState<number[]>([])
  const [approved, setApproved] = useState(false)
  const [done, setDone] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const bottomRef = useRef<HTMLDivElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => () => { timers.current.forEach(clearTimeout) }, [])
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [moments])

  const start = () => {
    setPhase('running'); setMoments([]); setBSteps([]); setStep(0)
    setApproved(false); setDone(false); setElapsed(0)

    const et = setInterval(() => setElapsed(e => e + 1), 1000)
    timers.current.push(et as unknown as ReturnType<typeof setTimeout>)

    SEQUENCE.forEach(([delay, id]) => {
      const t = setTimeout(() => {
        if (id === 'intent')    setMoments(m => [...m, { id, type: 'intent' }])
        else if (id === 'thinking') setMoments(m => [...m, { id, type: 'thinking' }])
        else if (id.startsWith('msg')) {
          setMoments(m => [...m.filter(x => x.type !== 'thinking'), { id, type: 'message', text: aaMessages[id] }])
        }
        else if (id === 'context')      { setMoments(m => [...m, { id, type: 'context' }]);       setStep(1) }
        else if (id === 'integrations') { setMoments(m => [...m, { id, type: 'integrations' }]);  setStep(2) }
        else if (id === 'building') {
          setMoments(m => [...m, { id, type: 'building' }]); setStep(3)
          buildingSteps.forEach((_, i) => { const bt = setTimeout(() => setBSteps(s => [...s, i]), i * 700); timers.current.push(bt) })
        }
        else if (id === 'architecture') { setMoments(m => [...m, { id, type: 'architecture' }]);  setStep(4) }
        else if (id === 'op-header')    { setMoments(m => [...m, { id, type: 'op-header' }]);     setStep(5) }
        else if (id.startsWith('log'))  { const idx = parseInt(id.slice(3)); setMoments(m => [...m, { id, type: 'log', log: opLogs[idx] }]) }
        else if (id === 'explain')      { setMoments(m => [...m, { id, type: 'explain' }]);        setStep(6) }
        else if (id === 'approval')     { setMoments(m => [...m, { id, type: 'approval' }]);       setStep(7) }
      }, delay)
      timers.current.push(t)
    })
  }

  const approve = () => {
    setApproved(true)
    setTimeout(() => { setDone(true); setStep(8) }, 600)
  }

  const fmtE = (s: number) => s < 60 ? `${s}s` : `${Math.floor(s / 60)}min ${s % 60}s`

  if (phase === 'input') return (
    <div style={{ height: '100%', background: 'var(--bg)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40, position: 'relative' }}>
      <button onClick={() => setPage('home')} style={{ position: 'absolute', top: 20, left: 20, fontSize: 13, color: 'var(--fg3)' }}>← Voltar</button>
      <div style={{ width: 60, height: 60, borderRadius: 18, background: 'var(--primary-bg)', border: '1px solid var(--primary-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
        <Sparkles size={28} color="var(--primary)" />
      </div>
      <h1 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.5px', marginBottom: 8, textAlign: 'center' }}>O que você quer delegar?</h1>
      <p style={{ fontSize: 14, color: 'var(--fg3)', marginBottom: 32, textAlign: 'center', maxWidth: 400 }}>Descreva em linguagem natural. O Alter Agent analisa, estrutura e executa.</p>
      <div style={{ width: '100%', maxWidth: 500, display: 'flex', gap: 8, marginBottom: 16 }}>
        <input defaultValue="automatizar suporte dos alunos" style={{ flex: 1, padding: '13px 16px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--fg)', fontSize: 14, outline: 'none' }} />
        <button onClick={start} style={{ padding: '13px 22px', borderRadius: 10, background: 'var(--primary)', color: '#fff', fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap' }}>Delegar →</button>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
        {['Criar campanha de email', 'Qualificar leads do CRM', 'Gerar relatório semanal'].map(s => (
          <button key={s} style={{ fontSize: 12, padding: '6px 14px', borderRadius: 20, background: 'var(--bg2)', border: '1px solid var(--border)', color: 'var(--fg3)' }}>{s}</button>
        ))}
      </div>
    </div>
  )

  return (
    <div style={{ height: '100%', background: 'var(--bg)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
        <button onClick={() => setPage('home')} style={{ fontSize: 13, color: 'var(--fg3)', flexShrink: 0 }}>← Voltar</button>
        <div style={{ display: 'flex', gap: 3, flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          {progressStepLabels.map((s, i) => (
            <div key={i} title={s} style={{ height: 5, width: i <= step ? 22 : 14, borderRadius: 3, background: i <= step ? 'var(--primary)' : 'var(--bg3)', transition: 'all 0.4s' }} />
          ))}
        </div>
        <div style={{ fontSize: 12, color: 'var(--fg3)', flexShrink: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={12} color="var(--primary)" />Alter Agent · {fmtE(elapsed)}
        </div>
      </div>

      {/* Moments */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 760, margin: '0 auto', width: '100%' }}>
        {moments.map(m => (
          <div key={m.id} className="fadein">
            {m.type === 'intent' && (
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{ background: 'var(--primary-bg)', border: '1px solid var(--primary-border)', borderRadius: '10px 10px 2px 10px', padding: '10px 14px', maxWidth: '70%', fontSize: 13 }}>automatizar suporte dos alunos</div>
              </div>
            )}
            {m.type === 'thinking' && (
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--primary-bg)', border: '1px solid var(--primary-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Sparkles size={13} color="var(--primary)" /></div>
                <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '2px 10px 10px 10px', padding: '10px 14px' }}><TypingDots /></div>
              </div>
            )}
            {m.type === 'message' && (
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--primary-bg)', border: '1px solid var(--primary-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Sparkles size={13} color="var(--primary)" /></div>
                <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '2px 10px 10px 10px', padding: '10px 14px', maxWidth: '78%', fontSize: 13, lineHeight: 1.6 }}>{m.text}</div>
              </div>
            )}
            {m.type === 'context' && (
              <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 14, marginLeft: 36 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}><Brain size={14} color="var(--primary)" /><span style={{ fontSize: 12, fontWeight: 600 }}>Análise de Contexto</span></div>
                {[['Plataforma', 'Eduzz'], ['Volume mensal', '847 tickets'], ['Automação possível', '76%'], ['Integrações', 'WhatsApp, Eduzz, FAQ'], ['Padrão principal', 'Dúvidas de acesso (34%)']].map(([k, v], j) => (
                  <div key={j} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid var(--border)', fontSize: 12 }}>
                    <span style={{ color: 'var(--fg3)' }}>{k}</span><span style={{ fontWeight: 500 }}>{v}</span>
                  </div>
                ))}
              </div>
            )}
            {m.type === 'integrations' && (
              <div style={{ display: 'flex', gap: 10, marginLeft: 36, flexWrap: 'wrap' }}>
                {[{ l: 'Eduzz', c: 'var(--yellow)' }, { l: 'WhatsApp', c: 'var(--emerald)' }, { l: 'FAQ Base', c: 'var(--primary)' }].map((s, j) => (
                  <div key={j} style={{ background: 'var(--card)', border: `1px solid ${s.c}40`, borderRadius: 10, padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.c }} />
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{s.l}</span>
                    <span style={{ fontSize: 11, color: 'var(--emerald)' }}>✓ Conectado</span>
                  </div>
                ))}
              </div>
            )}
            {m.type === 'building' && (
              <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 14, marginLeft: 36 }}>
                <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 12 }}>Criando Agente de Suporte...</div>
                <div style={{ height: 4, background: 'var(--bg3)', borderRadius: 2, marginBottom: 12, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${Math.min(100, (bSteps.length / buildingSteps.length) * 100)}%`, background: 'var(--emerald)', borderRadius: 2, transition: 'width 0.7s ease' }} />
                </div>
                {buildingSteps.map((s, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0', fontSize: 12, color: bSteps.includes(j) ? 'var(--fg)' : 'var(--fg3)', opacity: bSteps.includes(j) ? 1 : 0.4, transition: 'all 0.3s' }}>
                    {bSteps.includes(j) ? <Check size={12} color="var(--emerald)" /> : <Clock size={12} color="var(--fg3)" />}{s}
                  </div>
                ))}
              </div>
            )}
            {m.type === 'architecture' && (
              <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 16, marginLeft: 36 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {[{ l: 'AFL', sub: 'Sistema', c: 'var(--fg3)' }, { l: 'Alter Agent', sub: 'Copiloto', c: 'var(--primary)' }, { l: 'Agente Suporte', sub: 'Executor', c: 'var(--emerald)' }].map((n, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center' }}>
                      {j > 0 && <div style={{ width: 40, height: 1, background: 'var(--border)', position: 'relative' }}><div style={{ position: 'absolute', right: -1, top: -3, width: 0, height: 0, borderLeft: '7px solid var(--border)', borderTop: '3px solid transparent', borderBottom: '3px solid transparent' }} /></div>}
                      <div style={{ textAlign: 'center', padding: '10px 16px', background: 'var(--bg3)', border: `1px solid ${n.c}40`, borderRadius: 10 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: n.c }}>{n.l}</div>
                        <div style={{ fontSize: 10, color: 'var(--fg3)' }}>{n.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {m.type === 'op-header' && (
              <div style={{ background: '#1a1a1a', borderRadius: '10px 10px 0 0', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 6, marginLeft: 36, marginBottom: -2 }}>
                {['#ff5f57', '#febc2e', '#28c840'].map((c, j) => <div key={j} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
                <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--fg3)', fontFamily: 'monospace' }}>agente-suporte ~ execução ao vivo</span>
              </div>
            )}
            {m.type === 'log' && m.log && (
              <div style={{ background: '#000', marginLeft: 36, padding: '2px 14px', fontFamily: 'monospace', fontSize: 11, color: logColors[m.log.t] ?? 'var(--fg3)' }}>{m.log.tx}</div>
            )}
            {m.type === 'explain' && (
              <div style={{ background: 'var(--card)', border: '1px solid var(--primary-border)', borderRadius: 12, padding: 14, marginLeft: 36 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}><Sparkles size={13} color="var(--primary)" /><span style={{ fontSize: 12, fontWeight: 600 }}>Por que escalei 3 tickets</span></div>
                {[
                  { s: 'high',   t: '#3821 — Aluno relata perda de acesso há 6h + histórico de churn risk' },
                  { s: 'high',   t: '#3798 — Solicitação de reembolso > R$ 500 requer autorização humana' },
                  { s: 'medium', t: '#3834 — Reclamação sobre qualidade sem precedente na FAQ' },
                ].map((r, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '7px 0', borderBottom: j < 2 ? '1px solid var(--border)' : 'none', fontSize: 12 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: r.s === 'high' ? 'var(--red)' : 'var(--yellow)', marginTop: 4, flexShrink: 0 }} />
                    <span style={{ color: 'var(--fg2)', lineHeight: 1.5 }}>{r.t}</span>
                  </div>
                ))}
              </div>
            )}
            {m.type === 'approval' && !done && (
              <div style={{ background: 'var(--card)', border: '1px solid var(--primary-border)', borderRadius: 12, padding: 18, marginLeft: 36, boxShadow: '0 0 28px hsla(239,84%,67%,0.1)' }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Aprovação necessária</div>
                <div style={{ fontSize: 13, color: 'var(--fg3)', marginBottom: 14 }}>O Agente quer enviar 3 respostas que excedem o threshold automático. Sua aprovação é necessária.</div>
                <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                  {[{ l: 'Prazo', v: 'Imediato' }, { l: 'Impacto', v: '3 clientes' }, { l: 'Tempo estimado', v: '2min' }].map((s, j) => (
                    <div key={j} style={{ background: 'var(--bg3)', borderRadius: 8, padding: '8px 12px', fontSize: 12 }}>
                      <div style={{ color: 'var(--fg3)', marginBottom: 3 }}>{s.l}</div>
                      <div style={{ fontWeight: 500 }}>{s.v}</div>
                    </div>
                  ))}
                </div>
                {approved ? (
                  <div style={{ fontSize: 13, color: 'var(--emerald)', textAlign: 'center', padding: 8 }}>✓ Aprovado — enviando resposta...</div>
                ) : (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={approve} style={{ padding: '9px 22px', borderRadius: 8, background: 'var(--primary)', color: '#fff', fontSize: 13, fontWeight: 600 }}>Aprovar envio</button>
                    <button onClick={() => { setDone(true) }} style={{ padding: '9px 14px', borderRadius: 8, background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--fg3)', fontSize: 13 }}>Cancelar</button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {done && approved && (
          <div className="fadein" style={{ background: 'var(--emerald-bg)', border: '1px solid var(--emerald-border)', borderRadius: 12, padding: 18, marginLeft: 36 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Check size={18} color="var(--emerald)" />
              <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--emerald)' }}>Agente de Suporte ativo</span>
            </div>
            {['09:00 — Agente inicializado e configurado', '09:01 — Integrações Eduzz + WhatsApp conectadas', '09:05 — 847 tickets processados', '09:05 — 76% respondidos automaticamente', '09:06 — 3 escalações aprovadas e enviadas', '09:06 — Monitoramento em tempo real ativo'].map((e, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0', fontSize: 12, color: 'var(--fg2)' }}>
                <Check size={12} color="var(--emerald)" />{e}
              </div>
            ))}
            <button onClick={() => setPage('agents')} style={{ marginTop: 14, padding: '9px 18px', borderRadius: 8, background: 'var(--emerald-bg)', border: '1px solid var(--emerald-border)', color: 'var(--emerald)', fontSize: 13, fontWeight: 500 }}>Ver Agente de Suporte →</button>
          </div>
        )}

        {done && !approved && (
          <div className="fadein" style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, padding: 12, marginLeft: 36, textAlign: 'center', fontSize: 13, color: 'var(--fg3)' }}>Delegação cancelada.</div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  )
}
