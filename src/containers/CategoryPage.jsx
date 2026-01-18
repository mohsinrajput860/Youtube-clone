import { useMemo } from 'react'
import VideoCard from '../components/common/VideoCard'
import { videos } from '../constants/videos'

const CategoryPage = ({ category, onVideoSelect }) => {
    const filteredVideos = useMemo(() => {
        return videos.filter((video) => video.category === category)
    }, [category])

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{category}</h1>

            {filteredVideos.length > 0 ? (
                <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredVideos.map((video) => (
                        <VideoCard key={video.id} video={video} onSelect={onVideoSelect} />
                    ))}
                </section>
            ) : (
                <div className="flex h-64 items-center justify-center text-slate-500 dark:text-slate-400">
                    <p>No videos found in this category yet.</p>
                </div>
            )}
        </div>
    )
}

export default CategoryPage
