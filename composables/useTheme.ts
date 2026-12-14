export function useTheme() {
  const theme = useState<'light' | 'dark'>('theme', () => 'light')
  function apply(t: 'light' | 'dark') { theme.value = t; document.documentElement.dataset.theme = t }
  function toggle() {
    const next = theme.value === 'dark' ? 'light' : 'dark'
    localStorage.setItem('theme', next); apply(next)
  }
  /** Call once from app.vue: restores the saved choice, else follows the OS live. */
  function init() {
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const sync = () => apply((localStorage.getItem('theme') as 'light' | 'dark' | null) ?? (mq.matches ? 'dark' : 'light'))
    sync(); mq.addEventListener('change', sync)
    onScopeDispose(() => mq.removeEventListener('change', sync))
  }
  return { theme, toggle, init }
}
