import { useEffect, useState } from 'react'

const THEME_KEY = 'easetube-theme'
const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
}

const getInitialTheme = () => {
  if (typeof window === 'undefined') return THEMES.LIGHT
  const stored = window.localStorage.getItem(THEME_KEY)
  return stored === THEMES.DARK ? THEMES.DARK : THEMES.LIGHT
}

const applyThemeClass = (theme) => {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (theme === THEMES.DARK) {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

const ThemeToggle = () => {
  const [theme, setTheme] = useState(() => {
    const initialTheme = getInitialTheme()
    applyThemeClass(initialTheme)
    return initialTheme
  })

  useEffect(() => {
    applyThemeClass(theme)
    window.localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const isDark = theme === THEMES.DARK

  const handleToggle = () => {
    setTheme(isDark ? THEMES.LIGHT : THEMES.DARK)
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="flex items-center gap-2 rounded-full border border-slate-200/70 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
    >
      <span className="text-base">{isDark ? '🌙' : '☀️'}</span>
      <span>{isDark ? 'Dark' : 'Light'}</span>
    </button>
  )
}

export default ThemeToggle
