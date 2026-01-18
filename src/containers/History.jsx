import VideoCard from '../components/common/VideoCard'
import { videos } from '../constants/videos'

const History = ({ onVideoSelect }) => {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Watch History</h1>

            <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {videos.slice(0, 4).map((video) => (
                    <VideoCard key={video.id} video={video} onSelect={onVideoSelect} />
                ))}
            </section>

            <div className="text-center text-sm text-slate-500 dark:text-slate-400">
                <p>This is your watch history (simulated).</p>
            </div>
        </div>
    )
}

export default History
