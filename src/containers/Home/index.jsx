
import { useEffect, useMemo, useState } from 'react'
import CategoryBar from '../../components/home/CategoryBar'
import VideoCard from '../../components/common/VideoCard'
import VideoCardSkeleton from '../../components/common/VideoCardSkeleton'
import { categories } from '../../constants/categories'
import { videos } from '../../constants/videos'

const Home = ({ onVideoSelect }) => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [isLoading, setIsLoading] = useState(true)

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'All') return videos
    return videos.filter((video) => video.category === activeCategory)
  }, [activeCategory])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    setIsLoading(true)
    const timeout = window.setTimeout(() => {
      setIsLoading(false)
    }, 350)
    return () => window.clearTimeout(timeout)
  }, [activeCategory])

  return (
    <div className="space-y-8">
      <div className="hidden md:block">
        <CategoryBar
          categories={categories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {isLoading ? (
          <VideoCardSkeleton count={Math.max(filteredVideos.length, 4)} />
        ) : (
          filteredVideos.map((video) => (
            <VideoCard key={video.id} video={video} onSelect={onVideoSelect} />
          ))
        )}
      </section>
    </div>
  )
}

export default Home
