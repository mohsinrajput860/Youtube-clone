
import { useEffect, useRef, useState } from 'react'

const HOVER_DELAY_MS = 300

const VideoCard = ({
  video,
  onSelect,
  variant = 'default',
  disablePreview = false,
}) => {
  const [showPreview, setShowPreview] = useState(false)
  const [canPreview, setCanPreview] = useState(true)
  const hoverTimeoutRef = useRef()
  const videoRef = useRef(null)

  const isCompact = variant === 'compact'
  const shouldPreview = !disablePreview && !isCompact

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const updateCanPreview = () => setCanPreview(mediaQuery.matches)
    updateCanPreview()
    mediaQuery.addEventListener('change', updateCanPreview)
    return () => {
      mediaQuery.removeEventListener('change', updateCanPreview)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
      }
    }
  }, [])

  const stopPreview = () => {
    setShowPreview(false)
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }

  const handleMouseEnter = () => {
    if (!shouldPreview || !canPreview || !video.previewVideo) return
    hoverTimeoutRef.current = window.setTimeout(() => {
      setShowPreview(true)
      if (videoRef.current) {
        videoRef.current.play().catch(() => {})
      }
    }, HOVER_DELAY_MS)
  }

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
      hoverTimeoutRef.current = undefined
    }
    stopPreview()
  }

  useEffect(() => {
    if (!canPreview || !shouldPreview) {
      stopPreview()
    }
  }, [canPreview, shouldPreview])

  const handleSelect = () => {
    stopPreview()
    onSelect?.(video)
  }

  const mediaClasses = isCompact
    ? 'relative h-28 w-40 flex-shrink-0 overflow-hidden rounded-2xl'
    : 'relative aspect-video overflow-hidden rounded-2xl'

  const CardTag = onSelect ? 'button' : 'article'

  const cardClasses = [
    'group overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 text-left shadow-sm motion-safe:transition-all motion-safe:duration-300 motion-safe:ease-out dark:border-white/10 dark:bg-white/5',
    onSelect ? 'w-full' : '',
    isCompact
      ? 'flex gap-3 hover:bg-slate-50/70 dark:hover:bg-white/10'
      : 'hover:-translate-y-1 hover:shadow-xl',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <CardTag
      type={onSelect ? 'button' : undefined}
      className={cardClasses}
      onClick={onSelect ? handleSelect : undefined}
    >
      <div
        className={mediaClasses}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <img
          src={video.thumbnail}
          alt={video.title}
          className={`absolute inset-0 h-full w-full object-cover transition duration-300 ease-out ${
            showPreview ? 'opacity-0 scale-100' : 'opacity-100 group-hover:scale-105'
          }`}
        />

        {shouldPreview && video.previewVideo && (
          <video
            ref={videoRef}
            src={video.previewVideo}
            muted
            loop
            playsInline
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              showPreview ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>

      <div className={`px-4 py-4 ${isCompact ? 'flex flex-col justify-center' : ''}`}>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-primary/80 dark:text-brand-accent/80">
          {video.category}
        </p>
        <h3
          className={`mt-2 font-semibold text-slate-900 dark:text-white ${
            isCompact ? 'line-clamp-2 text-sm' : 'line-clamp-2 text-base'
          }`}
        >
          {video.title}
        </h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{video.channel}</p>
        <p className="text-xs text-slate-400 dark:text-slate-500">{video.views}</p>
      </div>
    </CardTag>
  )
}

export default VideoCard
