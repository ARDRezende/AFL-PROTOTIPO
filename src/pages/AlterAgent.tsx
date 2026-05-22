import { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { Sparkles, ArrowRight, Bot, Activity, MessageSquare, Clock, TrendingDown, CheckCircle2, AlertCircle, Shield, Brain, X } from 'lucide-react'
import { TypingDots } from '../components/TypingDots'

const metrics = [
  { label: 'Tickets respondidos', value: 45,    Icon: MessageSquare, color: 'var(--blue)' },
  { label: 'Aprovações pendentes', value: 3,    Icon: Clock,         color: 'var(--yellow)', alert: true },
  { label: 'Campanha XPTO',        value: '-12%', Icon: TrendingDown, color: 'var(--red)',    alert: true },
  { label: 'Relatórios enviados',  value: 1,    Icon: CheckCircle2,  color: 'var(--emerald)' },
]

const timeline = [
  { type: 'success', text: '45 tickets respondidos com 94% satisfação', time: '08:15' },
  { type: 'alert',   text: 'Campanha de email aguardando aprovação',    time: '09:30' },
  { type: 'success', text: 'Relatório enviado ao Notion',               time: '08:05' },
  { type: 'insight', text: 'Padrão detectado: pico de suporte às 10h', time: '07:45' },
  { type: 'pending', text: 'Qualificação de leads em andamento',        time: '10:00' },
  { type: 'success', text: '3 agentes sincronizados e operando',        time: '06:00' },
]

const tlColors: Record<string, string> = {
  success: 'var(--emerald)', alert: 'var(--yellow)', insight: 'var(--primary)', pending: 'var(--blue)',
}

const learnings = [
  { text: 'Tickets sobre acesso são resolvidos 3× mais rápido via WhatsApp', confidence: 92 },
  { text: 'Horário de pico de suporte: terça e quinta entre 10h–12h',        confidence: 87 },
  { text: 'Leads que recebem boas-vindas em 5min convertem 2× mais',         confidence: 79 },
  { text: 'Relatórios enviados às 7h têm 45% mais abertura',                 confidence: 71 },
]

function respond(q: string): string {
  const kw = q.toLowerCase()
  if (kw.includes('ticket') || kw.includes('suporte')) return 'Agente Suporte com 94% satisfação hoje. Posso gerar relatório detalhado ou escalar caso específico?'
  if (kw.includes('campanha') || kw.includes('email')) return 'Campanha Black Friday pronta — 8.400 contatos, oferta 40% off. Precisa da sua aprovação para disparar às 14h.'
  if (kw.includes('relatório')) return 'Relatório de performance gerado e salvo no Notion. Quer que eu envie ao cliente XPTO também?'
  if (kw.includes('agente')) return '3 agentes ativos: Suporte (94%), Comercial (97%), Onboarding (pausado). Tudo normal.'
  return 'Entendido. Vou analisar o contexto e estruturar a delegação. Posso iniciar agora?'
}

export function AlterAgent() {
  const { setPage } = useApp()
  const [recs, setRecs] = useState([
    { id: 1, Icon: AlertCircle, title: 'Campanha com baixa abertura',     reason: 'Taxa de abertura de 12% — abaixo da média de 28%.', impact: '3.200 contatos impactados', urgency: 'high' },
    { id: 2, Icon: Shield,      title: 'Aprovar escalação de ticket VIP', reason: 'Cliente aguarda há 6h — risco de churn.',          impact: 'R$ 2.400/mês em risco',     urgency: 'high' },
    { id: 3, Icon: Brain,       title: 'Otimizar onboarding',             reason: '25% de drop na etapa 3 de 5.',                    impact: 'Retenção de +40 alunos/mês', urgency: 'medium' },
  ])
  const [msgs, setMsgs] = useState([{ role: 'agent', text: 'Bom dia, Felipe! 45 tickets respondidos, 3 aprovações pendentes. O que delegamos hoje?' }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  const send = () => {
    if (!input.trim()) return
    const q = input; setInput('')
    setMsgs(m => [...m, { role: 'user', text: q }])
    setTyping(true)
    setTimeout(() => { setTyping(false); setMsgs(m => [...m, { role: 'agent', text: respond(q) }]) }, 1100)
  }

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, typing])

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: '20px 24px' }}>
      {/* Identity */}
      <div className="fadein" style={{ background: 'linear-gradient(135deg,hsla(239,84%,67%,0.08) 0%,transparent 100%)', border: '1px solid var(--primary-border)', borderRadius: 14, padding: 20, marginBottom: 14, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg,transparent,var(--primary),transparent)' }} />
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 46, height: 46, borderRadius: 13, background: 'var(--primary-bg)', border: '1px solid var(--primary-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Sparkles size={22} color="var(--primary)" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                <span style={{ fontSize: 17, fontWeight: 600 }}>Alter Agent</span>
                <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, background: 'var(--primary-bg)', border: '1px solid var(--primary-border)', color: 'var(--primary)' }}>Copiloto Operacional</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--fg3)' }}>Análise · Coordenação · Delegação · Aprendizado</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 24, flexShrink: 0 }}>
            {[{ l: 'Ops coordenadas', v: '1.248' }, { l: 'Agentes ativos', v: '3' }, { l: 'Precisão', v: '97%' }].map((s, i) => (
              <div key={i} style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 19, fontWeight: 700 }}>{s.v}</div>
                <div style={{ fontSize: 11, color: 'var(--fg3)' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <button onClick={() => setPage('delegation')} className="fadein" style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', borderRadius: 12, background: 'var(--primary-bg)', border: '1px solid var(--primary-border)', marginBottom: 14, color: 'var(--primary)' }}>
        <Sparkles size={16} color="var(--primary)" />
        <span style={{ flex: 1, textAlign: 'left', fontSize: 13 }}>Descreva em linguagem natural — o Alter Agent estrutura e executa</span>
        <ArrowRight size={16} />
      </button>

      {/* Operational summary */}
      <div className="fadein" style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: 16, marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bot size={15} color="var(--fg3)" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>Bom dia, Felipe.</div>
            <div style={{ fontSize: 11, color: 'var(--fg3)' }}>Todos os sistemas operacionais</div>
          </div>
          <div style={{ display: 'flex', gap: 5 }}>
            {['Eduzz', 'WhatsApp', 'Notion'].map(s => (
              <span key={s} style={{ fontSize: 10, padding: '2px 6px', borderRadius: 4, background: 'var(--emerald-bg)', color: 'var(--emerald)', border: '1px solid var(--emerald-border)' }}>{s} ●</span>
            ))}
            <span style={{ fontSize: 10, padding: '2px 6px', borderRadius: 4, background: 'var(--yellow-bg)', color: 'var(--yellow)' }}>CRM ⚠</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 10, marginBottom: 12 }}>
          {metrics.map((m, i) => (
            <div key={i} style={{ background: 'var(--bg3)', borderRadius: 10, padding: 12, border: `1px solid ${m.alert ? 'hsla(45,93%,58%,0.15)' : 'var(--border)'}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 6 }}>
                <m.Icon size={13} color={m.color} />
                <span style={{ fontSize: 10, color: 'var(--fg3)' }}>{m.label}</span>
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, color: m.color }}>{m.value}</div>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--bg3)', borderRadius: 10, padding: 12, border: '1px solid var(--primary-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 7 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Activity size={13} color="var(--primary)" />
              <span style={{ fontSize: 12 }}>Operação Ativa — Qualificação de Leads</span>
            </div>
            <span style={{ fontSize: 11, color: 'var(--fg3)' }}>68%</span>
          </div>
          <div style={{ height: 4, background: 'var(--bg)', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '68%', background: 'var(--primary)', borderRadius: 2, animation: 'progress-anim 2s ease-in-out infinite alternate' }} />
          </div>
        </div>
      </div>

      {/* Recs + learnings */}
      <div className="fadein" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12, marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg3)', letterSpacing: '0.08em', marginBottom: 10 }}>RECOMENDAÇÕES</div>
          {recs.map(r => (
            <div key={r.id} style={{ background: 'var(--card)', border: `1px solid ${r.urgency === 'high' ? 'hsla(0,72%,51%,0.2)' : 'hsla(45,93%,58%,0.2)'}`, borderRadius: 10, padding: 12, marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <r.Icon size={14} color={r.urgency === 'high' ? 'var(--red)' : 'var(--yellow)'} style={{ marginTop: 2 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{r.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--fg3)', marginBottom: 3 }}>{r.reason}</div>
                  <div style={{ fontSize: 11, color: 'var(--fg3)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Shield size={11} color="var(--fg3)" />{r.impact}
                  </div>
                </div>
                <button onClick={() => setRecs(rs => rs.filter(x => x.id !== r.id))} style={{ color: 'var(--fg3)', padding: 2 }}><X size={12} /></button>
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                <button onClick={() => setRecs(rs => rs.filter(x => x.id !== r.id))} style={{ fontSize: 11, padding: '4px 10px', borderRadius: 6, background: 'var(--primary-bg)', border: '1px solid var(--primary-border)', color: 'var(--primary)' }}>Executar</button>
                <button onClick={() => setInput(r.title)} style={{ fontSize: 11, padding: '4px 10px', borderRadius: 6, background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--fg3)' }}>Discutir</button>
              </div>
            </div>
          ))}
          {recs.length === 0 && <div style={{ fontSize: 13, color: 'var(--fg3)', padding: '20px 0', textAlign: 'center' }}>Nenhuma recomendação pendente.</div>}
        </div>

        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg3)', letterSpacing: '0.08em', marginBottom: 10 }}>APRENDIZADOS</div>
          {learnings.map((l, i) => (
            <div key={i} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontSize: 12, color: 'var(--fg2)', marginBottom: 6, lineHeight: 1.5 }}>{l.text}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ flex: 1, height: 3, background: 'var(--bg3)', borderRadius: 2 }}>
                  <div style={{ height: '100%', width: `${l.confidence}%`, background: 'var(--primary)', borderRadius: 2 }} />
                </div>
                <span style={{ fontSize: 10, color: 'var(--fg3)' }}>{l.confidence}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="fadein" style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: 16, marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ fontSize: 13, fontWeight: 500 }}>Timeline Operacional</span>
          <button style={{ fontSize: 12, color: 'var(--primary)' }}>Ver tudo</button>
        </div>
        <div style={{ position: 'relative', paddingLeft: 20 }}>
          <div style={{ position: 'absolute', left: 6, top: 4, bottom: 4, width: 1, background: 'var(--border)' }} />
          {timeline.map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, position: 'relative' }}>
              <div style={{ position: 'absolute', left: -14, width: 9, height: 9, borderRadius: '50%', background: tlColors[t.type] ?? 'var(--fg3)', border: '2px solid var(--card)' }} />
              <span style={{ flex: 1, fontSize: 12, color: 'var(--fg2)' }}>{t.text}</span>
              <span style={{ fontSize: 11, color: 'var(--fg3)', fontVariantNumeric: 'tabular-nums', flexShrink: 0 }}>{t.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Chat */}
      <div className="fadein" style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ maxHeight: 200, overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {msgs.map((m, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', alignItems: 'flex-end', gap: 8 }}>
              {m.role === 'agent' && (
                <div style={{ width: 26, height: 26, borderRadius: 7, background: 'var(--primary-bg)', border: '1px solid var(--primary-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Sparkles size={13} color="var(--primary)" />
                </div>
              )}
              <div style={{ maxWidth: '80%', padding: '8px 12px', borderRadius: 10, background: m.role === 'user' ? 'var(--primary-bg)' : 'var(--bg3)', border: `1px solid ${m.role === 'user' ? 'var(--primary-border)' : 'var(--border)'}`, fontSize: 13, lineHeight: 1.5 }}>
                {m.text}
              </div>
            </div>
          ))}
          {typing && (
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
              <div style={{ width: 26, height: 26, borderRadius: 7, background: 'var(--primary-bg)', border: '1px solid var(--primary-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles size={13} color="var(--primary)" />
              </div>
              <div style={{ padding: '8px 12px', borderRadius: 10, background: 'var(--bg3)', border: '1px solid var(--border)' }}>
                <TypingDots />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div style={{ borderTop: '1px solid var(--border)', padding: '8px 12px' }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 8, flexWrap: 'wrap' }}>
            {['Resumir operação de hoje', 'Status dos agentes', 'Próximas aprovações'].map(s => (
              <button key={s} onClick={() => setInput(s)} style={{ fontSize: 11, padding: '3px 10px', borderRadius: 16, background: 'var(--primary-bg)', border: '1px solid var(--primary-border)', color: 'var(--primary)' }}>{s}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Converse com o Alter Agent..." style={{ flex: 1, padding: '8px 12px', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--fg)', fontSize: 13, outline: 'none' }} />
            <button onClick={send} style={{ padding: '8px 16px', borderRadius: 8, background: 'var(--primary)', color: '#fff', fontSize: 13, fontWeight: 500 }}>Enviar</button>
          </div>
        </div>
      </div>
    </div>
  )
}
