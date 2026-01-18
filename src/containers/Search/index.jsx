
import { useEffect, useMemo, useState } from 'react'
import VideoCard from '../../components/common/VideoCard'
import VideoCardSkeleton from '../../components/common/VideoCardSkeleton'
import CategoryBar from '../../components/home/CategoryBar'
import { videos } from '../../constants/videos'
import { categories } from '../../constants/categories'


const Search = ({ query, onVideoSelect }) => {
  const normalizedQuery = query.trim().toLowerCase()
  const [isLoading, setIsLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')

  const results = useMemo(() => {
    if (!normalizedQuery) return []
    return videos.filter((video) => {
      const titleMatch = video.title.toLowerCase().includes(normalizedQuery)
      const channelMatch = video.channel.toLowerCase().includes(normalizedQuery)
      const matchesSearch = titleMatch || channelMatch

      if (activeCategory === 'All') return matchesSearch
      return matchesSearch && video.category === activeCategory
    })
  }, [normalizedQuery, activeCategory])

  useEffect(() => {
    setIsLoading(true)
    const timeout = window.setTimeout(() => {
      setIsLoading(false)
    }, 350)
    return () => window.clearTimeout(timeout)
  }, [normalizedQuery, activeCategory])

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200/60 bg-white/90 px-6 py-4 text-sm text-slate-500 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
        Showing results for <span className="font-semibold text-slate-900 dark:text-white">{query}</span>
      </div>

      <div className="hidden md:block">
        <CategoryBar
          categories={categories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          <VideoCardSkeleton />
        </div>
      ) : results.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((video) => (
            <VideoCard key={video.id} video={video} onSelect={onVideoSelect} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300/70 bg-white/60 px-8 py-12 text-center text-slate-500 dark:border-slate-700 dark:bg-white/5 dark:text-slate-400">
          <p className="text-lg font-semibold text-slate-800 dark:text-white">No videos found</p>
          <p className="mt-2 text-sm">
            Try refining your search terms or explore trending categories on the Home page.
          </p>
        </div>
      )}
    </div>
  )
}

export default Search
