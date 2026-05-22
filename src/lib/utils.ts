export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function formatRelative(ts: Date): string {
  const secs = Math.floor((Date.now() - ts.getTime()) / 1000)
  if (secs < 60) return `${secs}s`
  const mins = Math.floor(secs / 60)
  if (mins < 60) return `${mins}min`
  return `${Math.floor(mins / 60)}h`
}
