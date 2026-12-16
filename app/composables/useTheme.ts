const THEME_KEY = 'bd_portfolio_2026_theme'

export function useTheme() {
  const isDark = useState<boolean>('theme-is-dark', () => false)

  function applyTheme(dark: boolean) {
    isDark.value = dark
    if (import.meta.client) {
      document.documentElement.classList.toggle('dark', dark)
    }
  }

  function initTheme() {
    if (!import.meta.client) return
    try {
      const saved = localStorage.getItem(THEME_KEY)
      applyTheme(saved === 'dark')
    } catch {
      applyTheme(false)
    }
  }

  function toggleTheme() {
    const next = !isDark.value
    applyTheme(next)
    if (import.meta.client) {
      try {
        localStorage.setItem(THEME_KEY, next ? 'dark' : 'light')
      } catch {
        // Ignore storage restrictions
      }
    }
  }

  return {
    isDark,
    initTheme,
    toggleTheme,
  }
}
