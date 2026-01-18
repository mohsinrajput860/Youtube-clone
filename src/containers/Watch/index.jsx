
import { useMemo } from 'react'
import {
  HandThumbUpIcon,
  HandThumbDownIcon,
  ShareIcon,
  ArrowDownTrayIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline'
import VideoCard from '../../components/common/VideoCard'
import { videos } from '../../constants/videos'

const FALLBACK_VIDEO =
  'https://samplelib.com/lib/preview/mp4/sample-5s.mp4'

const Watch = ({ video, onSelectVideo }) => {
  const suggestions = useMemo(() => {
    if (!video) return []
    return videos
      .filter((item) => item.category === video.category && item.id !== video.id)
      .slice(0, 8)
  }, [video])

  const moreVideos = useMemo(() => {
    
    
    return videos.filter((item) => item.id !== video.id).slice(0, 12)
  }, [video])

  if (!video) return null

  return (
    <div className="space-y-6 xl:flex xl:gap-8 xl:space-y-0">
      <div className="flex-1 space-y-6">
        <section className="rounded-none border-b border-slate-200/70 bg-white/90 pb-4 shadow-sm md:rounded-3xl md:border md:p-4 md:shadow-xl dark:border-white/10 dark:bg-slate-900/80">
          <div className="aspect-video overflow-hidden bg-black shadow-lg md:rounded-2xl">
            <video
              key={video.id}
              controls
              playsInline
              className="h-full w-full object-cover"
              poster={video.thumbnail}
            >
              <source src={video.previewVideo || FALLBACK_VIDEO} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          <div className="mt-4 space-y-4 px-4 md:px-0">
            <h1 className="font-display text-xl font-bold text-slate-900 md:text-2xl dark:text-white">
              {video.title}
            </h1>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  {}
                  <div className="flex h-full w-full items-center justify-center text-xs font-bold text-slate-500 uppercase">
                    {video.channel.substring(0, 2)}
                  </div>
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">
                    {video.channel}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {video.views} • 2 hours ago
                  </p>
                </div>
                <button className="ml-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
                  Subscribe
                </button>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex flex-shrink-0 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-900 hover:bg-slate-200 md:gap-2 md:px-4 md:py-2 md:text-sm dark:text-white dark:hover:bg-slate-700">
                    <HandThumbUpIcon className="h-4 w-4 md:h-5 md:w-5" />
                    12K
                  </button>
                  <div className="w-px bg-slate-300 dark:bg-slate-600"></div>
                  <button className="px-3 py-1.5 hover:bg-slate-200 md:px-4 md:py-2 dark:hover:bg-slate-700 text-slate-900 dark:text-white">
                    <HandThumbDownIcon className="h-4 w-4 md:h-5 md:w-5" />
                  </button>
                </div>

                <button className="flex flex-shrink-0 items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-900 hover:bg-slate-200 md:gap-2 md:px-4 md:py-2 md:text-sm dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700">
                  <ShareIcon className="h-4 w-4 md:h-5 md:w-5" />
                  Share
                </button>

                <button className="hidden sm:flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700">
                  <ArrowDownTrayIcon className="h-5 w-5" />
                  Download
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-slate-100 p-3 text-sm text-slate-800 dark:bg-slate-800 dark:text-slate-200">
              <p>
                <span className="font-bold">{video.views}</span> • 1 year ago
              </p>
              <p className="mt-1">
                Enjoy this amazing video presented by {video.channel}. Don't forget to like, share and subscribe for more content!
              </p>
            </div>
          </div>
        </section>

        {}
        <section className="space-y-6">
          <div className="flex items-center gap-8">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              128 Comments
            </h2>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              <AdjustmentsHorizontalIcon className="h-5 w-5" />
              Sort by
            </div>
          </div>

          {}
          <div className="flex gap-4">
            <div className="h-10 w-10 flex-shrink-0 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">
              U
            </div>
            <div className="flex-1 space-y-2">
              <input
                type="text"
                placeholder="Add a comment..."
                className="w-full border-b border-slate-300 bg-transparent py-1 text-slate-900 outline-none focus:border-slate-900 dark:border-slate-700 dark:text-white dark:focus:border-white"
              />
              <div className="flex justify-end gap-2">
                <button className="rounded-full px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                  Cancel
                </button>
                <button className="rounded-full bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
                  Comment
                </button>
              </div>
            </div>
          </div>

          {}
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-4">
                <div className="h-10 w-10 flex-shrink-0 rounded-full bg-slate-200 dark:bg-slate-700" />
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-slate-900 dark:text-white">User {i}</span>
                    <span className="text-slate-500">2 months ago</span>
                  </div>
                  <p className="text-sm text-slate-800 dark:text-slate-200">
                    This is such a great video! I really learned a lot from this. Keep up the good work!
                  </p>
                  <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                    <button className="flex items-center gap-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full p-1">
                      <HandThumbUpIcon className="h-4 w-4" />
                      <span className="text-xs">12</span>
                    </button>
                    <button className="hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full p-1">
                      <HandThumbDownIcon className="h-4 w-4" />
                    </button>
                    <button className="text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 px-2 py-1 rounded-full">Reply</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <aside className="space-y-4 xl:block xl:w-80 2xl:w-[400px]">
        <div className="space-y-3">
          {}
          {[...suggestions, ...moreVideos].map((item, index) => (
            <VideoCard
              
              key={`${item.id}-${index}`}
              video={item}
              variant="compact"
              disablePreview
              onSelect={onSelectVideo}
            />
          ))}
        </div>
      </aside>
    </div>
  )
}

export default Watch
