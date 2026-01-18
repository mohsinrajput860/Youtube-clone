
import { useEffect, useRef, useState } from 'react'
import ThemeToggle from '../../components/common/ThemeToggle'
import { addToSearchHistory, getSearchHistory } from '../../utils/searchHistory'

const Navbar = ({ searchValue, onSearchChange, onSearchSubmit, onLogoClick, onMenuClick }) => {
  const [history, setHistory] = useState([])
  const [showHistory, setShowHistory] = useState(false)
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false)
  const blurTimeoutRef = useRef()
  const inputRef = useRef(null)

  useEffect(() => {
    return () => {
      if (blurTimeoutRef.current) {
        clearTimeout(blurTimeoutRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (isMobileSearchOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isMobileSearchOpen])

  const handleSearch = (query) => {
    const trimmed = query.trim()
    if (!trimmed) return
    const updatedHistory = addToSearchHistory(trimmed)
    setHistory(updatedHistory)
    setShowHistory(false)
    setIsMobileSearchOpen(false) 
    onSearchSubmit(trimmed)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      handleSearch(searchValue)
    }
  }

  const handleFocus = () => {
    const items = getSearchHistory()
    setHistory(items)
    if (items.length) {
      setShowHistory(true)
    }
  }

  const handleBlur = () => {
    blurTimeoutRef.current = window.setTimeout(() => {
      setShowHistory(false)
    }, 120)
  }

  const handleHistorySelect = (item) => {
    onSearchChange(item)
    handleSearch(item)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-white/5 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-full items-center justify-between px-4 py-5 text-slate-900 sm:px-6 lg:px-8 dark:text-slate-100">

        {}
        {!isMobileSearchOpen && (
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onMenuClick}
              className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-white/10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={onLogoClick}
              className="text-lg font-semibold tracking-tight text-left"
            >
              <span className="font-display text-xl text-brand-primary">Ease</span>
              <span className="font-display text-xl text-slate-900 dark:text-white">Tube</span>
            </button>
          </div>
        )}

        {}
        {isMobileSearchOpen && (
          <button
            onClick={() => setIsMobileSearchOpen(false)}
            className="mr-2 rounded-full p-2 hover:bg-slate-100 sm:hidden dark:hover:bg-white/10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </button>
        )}

        {}
        <div className={`relative flex-1 px-2 transition-all duration-300 ${isMobileSearchOpen ? 'block w-full' : 'hidden sm:block max-w-xl px-6'}`}>
          <div className="relative w-full">
            <input
              ref={inputRef}
              type="text"
              placeholder="Search videos"
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={handleFocus}
              onBlur={handleBlur}
              className="w-full rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-500 shadow-inner focus:border-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-400 dark:focus-visible:ring-offset-slate-900"
            />
            {showHistory && history.length > 0 && (
              <div className="absolute left-0 right-0 top-full z-10 mt-2 rounded-2xl border border-slate-200/70 bg-white/95 p-2 shadow-xl dark:border-white/10 dark:bg-slate-900/95">
                <p className="px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">
                  Recent searches
                </p>
                <div className="flex flex-col">
                  {history.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onMouseDown={(event) => {
                        event.preventDefault()
                        handleHistorySelect(item)
                      }}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
                    >
                      <span className="truncate">{item}</span>
                      <span className="text-xs text-slate-400">↵</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {}
        <div className="flex items-center gap-2">
          {!isMobileSearchOpen && (
            <button
              onClick={() => setIsMobileSearchOpen(true)}
              className="rounded-full p-2 text-slate-700 hover:bg-slate-100 sm:hidden dark:text-slate-200 dark:hover:bg-white/10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </button>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export default Navbar
