const STORAGE_KEY = 'easetube-search-history'
const MAX_ITEMS = 5

const getStorage = () => {
  if (typeof window === 'undefined') return null
  if (!window.localStorage) return null
  return window.localStorage
}

export const getSearchHistory = () => {
  const storage = getStorage()
  if (!storage) return []

  try {
    const raw = storage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const addToSearchHistory = (query) => {
  const storage = getStorage()
  if (!storage) return []

  const normalized = query.trim()
  if (!normalized) return getSearchHistory()

  const history = getSearchHistory()
  if (history[0]?.toLowerCase() === normalized.toLowerCase()) {
    return history
  }

  const deduped = history.filter((item) => item.toLowerCase() !== normalized.toLowerCase())
  const updated = [normalized, ...deduped].slice(0, MAX_ITEMS)
  storage.setItem(STORAGE_KEY, JSON.stringify(updated))
  return updated
}

export const clearSearchHistory = () => {
  const storage = getStorage()
  if (!storage) return
  storage.removeItem(STORAGE_KEY)
}
