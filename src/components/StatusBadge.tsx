interface Props {
  status: string
}

const map: Record<string, { c: string; bg: string; label: string }> = {
  active:  { c: 'var(--emerald)', bg: 'var(--emerald-bg)', label: 'Ativo' },
  paused:  { c: 'var(--yellow)',  bg: 'var(--yellow-bg)',  label: 'Pausado' },
  error:   { c: 'var(--red)',     bg: 'var(--red-bg)',     label: 'Erro' },
  running: { c: 'var(--blue)',    bg: 'hsla(210,80%,56%,0.12)', label: 'Em execução' },
  success: { c: 'var(--emerald)', bg: 'var(--emerald-bg)', label: 'Concluído' },
  done:    { c: 'var(--emerald)', bg: 'var(--emerald-bg)', label: 'Concluído' },
  pending: { c: 'var(--yellow)',  bg: 'var(--yellow-bg)',  label: 'Pendente' },
}

export function StatusBadge({ status }: Props) {
  const s = map[status] ?? map.active
  return (
    <span style={{
      fontSize: 11, fontWeight: 500, padding: '2px 8px', borderRadius: 4,
      background: s.bg, color: s.c, border: `1px solid ${s.c}30`, whiteSpace: 'nowrap',
    }}>
      {s.label}
    </span>
  )
}
