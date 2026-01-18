import { useState } from 'react'
import MainLayout from './layout/MainLayout'
import Home from './containers/Home'
import Search from './containers/Search'
import Watch from './containers/Watch'
import CategoryPage from './containers/CategoryPage'
import History from './containers/History'



const App = () => {
  const [searchInput, setSearchInput] = useState('')
  const [activeQuery, setActiveQuery] = useState('')
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [currentView, setCurrentView] = useState('Home')
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleSearchChange = (value) => {
    setSearchInput(value)
    if (!value.trim()) {
      setActiveQuery('')
    }
  }

  const handleNavigation = (view) => {
    setCurrentView(view)
    setSelectedVideo(null)
    setSearchInput('')
    setActiveQuery('')
    setIsMobileMenuOpen(false) 
  }

  const handleSearchSubmit = (query) => {
    const trimmed = query.trim()
    if (!trimmed) return
    setSearchInput(trimmed)
    setActiveQuery(trimmed)
    setSelectedVideo(null)
    setCurrentView('Home')
    setIsMobileMenuOpen(false)
  }

  const handleVideoSelect = (video) => {
    setSelectedVideo(video)
  }

  const handleResetToHome = () => {
    setSelectedVideo(null)
    setSearchInput('')
    setActiveQuery('')
    setCurrentView('Home')
  }

  const toggleSidebar = () => {
    
    if (window.innerWidth < 768) {
      setIsMobileMenuOpen((prev) => !prev)
    } else {
      setIsSidebarCollapsed((prev) => !prev)
    }
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  const isSearching = Boolean(activeQuery)

  let mainContent = <Home onVideoSelect={handleVideoSelect} />
  let viewKey = 'home'
  if (selectedVideo) {
    mainContent = <Watch video={selectedVideo} onSelectVideo={handleVideoSelect} />
    viewKey = `watch-${selectedVideo.id}`
  } else if (isSearching) {
    mainContent = <Search query={activeQuery} onVideoSelect={handleVideoSelect} />
    viewKey = `search-${activeQuery}`
  } else if (['Music', 'Movies', 'Gaming', 'News'].includes(currentView)) {
    mainContent = <CategoryPage category={currentView} onVideoSelect={handleVideoSelect} />
    viewKey = `category-${currentView}`
  } else if (currentView === 'History') {
    mainContent = <History onVideoSelect={handleVideoSelect} />
    viewKey = 'history'
  }

  const headerProps = {
    searchValue: searchInput,
    onSearchChange: handleSearchChange,
    onSearchSubmit: handleSearchSubmit,
    onLogoClick: handleResetToHome,
    onMenuClick: toggleSidebar,
  }

  const sidebarProps = {
    activeView: currentView,
    onNavigate: handleNavigation,
    isCollapsed: isSidebarCollapsed,
    isMobileOpen: isMobileMenuOpen,
    onMobileClose: closeMobileMenu,
  }

  return (
    <MainLayout
      headerProps={headerProps}
      sidebarProps={sidebarProps}
      isWatchPage={Boolean(selectedVideo)}
    >
      <div key={viewKey} className="animate-fade-in motion-safe:transition-all motion-safe:duration-300">
        {mainContent}
      </div>
    </MainLayout>
  )
}

export default App
