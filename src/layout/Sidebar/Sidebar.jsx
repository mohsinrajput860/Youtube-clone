
import { useState } from 'react'
import {
  HomeIcon,
  BoltIcon,
  TvIcon,
  ClockIcon,
  QueueListIcon,
  HandThumbUpIcon,
  MusicalNoteIcon,
  FilmIcon,
  BookOpenIcon,
  PuzzlePieceIcon,
  NewspaperIcon,
  TrophyIcon,
  UserIcon,
  GlobeAltIcon,
  ChevronDownIcon,
  ChevronUpIcon
} from '@heroicons/react/24/outline'

const mainItems = [
  { label: 'Home', icon: HomeIcon },
  { label: 'Shorts', icon: BoltIcon },
  { label: 'Subscriptions', icon: TvIcon },
]

const youItems = [
  { label: 'History', icon: ClockIcon },
  { label: 'Playlists', icon: QueueListIcon },
  { label: 'Watch Later', icon: ClockIcon },
  { label: 'Liked videos', icon: HandThumbUpIcon },
]

const exploreItems = [
  { label: 'Music', icon: MusicalNoteIcon },
  { label: 'Movies', icon: FilmIcon },
  { label: 'Stories', icon: BookOpenIcon },
  { label: 'Gaming', icon: PuzzlePieceIcon },
  { label: 'News', icon: NewspaperIcon },
  { label: 'Sports', icon: TrophyIcon },
]

const SectionList = ({ items, onNavigate, activeView, limit = 3, isCollapsed }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const shouldCollapse = !isCollapsed && items.length > limit
  const visibleItems = shouldCollapse && !isExpanded ? items.slice(0, limit) : items

  const MenuItem = ({ item }) => {
    const Icon = item.icon
    return (
      <button
        onClick={() => onNavigate?.(item.label)}
        className={`flex items-center gap-4 rounded-xl px-3 py-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/60 focus-visible:ring-offset-1 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900 ${activeView === item.label
          ? 'bg-slate-100 font-semibold text-slate-900 dark:bg-white/10 dark:text-white'
          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-white'
          } ${isCollapsed ? 'flex-col gap-1 px-1 py-4 text-[10px]' : 'w-full'}`}
      >
        <div className={isCollapsed ? 'mb-1' : ''}>
          <Icon className="h-6 w-6" />
        </div>
        <span className={isCollapsed ? 'truncate w-full text-center' : 'truncate'}>{item.label}</span>
      </button>
    )
  }

  return (
    <>
      {visibleItems.map((item) => (
        <MenuItem key={item.label} item={item} />
      ))}

      {shouldCollapse && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex w-full items-center gap-4 rounded-xl px-3 py-2 text-left text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/60 focus-visible:ring-offset-1 focus-visible:ring-offset-white dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-white dark:focus-visible:ring-offset-slate-900"
        >
          <div className="flex justify-center items-center w-[24px]">
            {isExpanded ? (
              <ChevronUpIcon className="h-5 w-5" />
            ) : (
              <ChevronDownIcon className="h-5 w-5" />
            )}
          </div>
          <span className="truncate text-sm font-medium">{isExpanded ? 'Show less' : 'Show more'}</span>
        </button>
      )}
    </>
  )
}

const Sidebar = ({ activeView = 'Home', onNavigate, isCollapsed = false, isMobileOpen = false, onMobileClose }) => {
  const MiniMenuItem = ({ item }) => {
    const Icon = item.icon
    return (
      <button
        onClick={() => onNavigate?.(item.label)}
        className={`flex flex-col gap-1 px-1 py-4 text-[10px] items-center rounded-lg transition hover:bg-slate-100 dark:hover:bg-white/5 ${activeView === item.label ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'
          }`}
      >
        <Icon className="h-6 w-6 mb-1" />
        <span className="truncate w-full text-center">{item.label}</span>
      </button>
    )
  }

  
  const MobileDrawer = () => (
    <>
      {}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity md:hidden"
          onClick={onMobileClose}
        />
      )}

      {}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform flex flex-col bg-white px-3 py-3 transition-transform duration-300 ease-in-out dark:bg-slate-950 md:hidden border-r border-slate-200/70 dark:border-white/5 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="mb-4 flex items-center justify-between px-2">
          <span className="font-display text-xl text-brand-primary">Ease<span className="text-slate-900 dark:text-white">Tube</span></span>
          <button onClick={onMobileClose} className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-white/10">
            <ChevronDownIcon className="h-6 w-6 rotate-90" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="flex flex-col gap-1 border-b border-slate-200/50 pb-3 dark:border-white/5">
            <SectionList items={mainItems} onNavigate={onNavigate} activeView={activeView} limit={3} isCollapsed={false} />
          </div>
          <div className="flex flex-col gap-1 border-b border-slate-200/50 py-3 dark:border-white/5">
            <h3 className="px-3 py-2 text-base font-semibold">You</h3>
            <SectionList items={youItems} onNavigate={onNavigate} activeView={activeView} limit={3} isCollapsed={false} />
          </div>
          <div className="flex flex-col gap-1 py-3">
            <h3 className="px-3 py-2 text-base font-semibold">Explore</h3>
            <SectionList items={exploreItems} onNavigate={onNavigate} activeView={activeView} limit={3} isCollapsed={false} />
          </div>
        </div>
      </aside>
    </>
  )

  if (isCollapsed) {
    return (
      <>
        <MobileDrawer />
        <aside className="fixed top-20 left-0 z-20 h-[calc(100vh-5rem)] hidden w-20 flex-shrink-0 flex-col gap-1 overflow-y-auto border-r border-slate-200/70 bg-white px-1 py-2 md:flex dark:border-white/5 dark:bg-slate-950">
          {mainItems.map((item) => (
            <MiniMenuItem key={item.label} item={item} />
          ))}
          <MiniMenuItem item={{ label: 'You', icon: UserIcon }} />
          <MiniMenuItem item={{ label: 'Explore', icon: GlobeAltIcon }} />
        </aside>
      </>
    )
  }

  return (
    <>
      <MobileDrawer />
      <aside className="fixed top-20 left-0 h-[calc(100vh-5rem)] custom-scrollbar hidden w-60 flex-shrink-0 flex-col overflow-y-auto border-r border-slate-200/70 bg-white px-3 py-3 md:flex dark:border-white/5 dark:bg-slate-950">

        {}
        <div className="flex flex-col gap-1 border-b border-slate-200/50 pb-3 dark:border-white/5">
          <SectionList items={mainItems} onNavigate={onNavigate} activeView={activeView} limit={3} isCollapsed={isCollapsed} />
        </div>

        {}
        <div className="flex flex-col gap-1 border-b border-slate-200/50 py-3 dark:border-white/5">
          <button className="flex items-center gap-2 px-3 py-2 text-lg font-semibold hover:bg-slate-100 rounded-xl dark:hover:bg-white/5">
            You <span className="text-xs">›</span>
          </button>
          <SectionList items={youItems} onNavigate={onNavigate} activeView={activeView} limit={3} isCollapsed={isCollapsed} />
        </div>

        {}
        <div className="flex flex-col gap-1 py-3">
          <h3 className="px-3 py-2 text-base font-semibold">Explore</h3>
          <SectionList items={exploreItems} onNavigate={onNavigate} activeView={activeView} limit={3} isCollapsed={isCollapsed} />
        </div>

        <div className="mt-auto py-4 px-3 text-xs text-slate-500 font-medium">
          <p>© 2024 EaseTube PK</p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
