const VideoCardSkeleton = ({ count = 8 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={`skeleton-${index}`}
          className="animate-fade-in rounded-2xl border border-slate-200/60 bg-white/70 p-4 shadow-sm dark:border-white/10 dark:bg-white/5"
          style={{ animationDelay: `${index * 40}ms` }}
        >
          <div className="aspect-video overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800">
            <div className="h-full w-full animate-pulse-soft bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800" />
          </div>

          <div className="mt-4 space-y-2">
            <div className="h-3 w-1/3 rounded-full bg-slate-200 dark:bg-slate-700" />
            <div className="h-4 w-5/6 rounded-full bg-slate-200 dark:bg-slate-700" />
            <div className="h-4 w-2/3 rounded-full bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      ))}
    </>
  )
}

export default VideoCardSkeleton
