import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import type { SkillVideo } from '../types/skill'
import { formatDuration } from '../utils/format'

interface VideoStageProps {
  video: SkillVideo
  mode: 'card' | 'featured' | 'detail'
  isActivePreview?: boolean
  onActivatePreview?: () => void
  onDeactivatePreview?: () => void
}

export function VideoStage({
  video,
  mode,
  isActivePreview = false,
  onActivatePreview,
  onDeactivatePreview,
}: VideoStageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const isVertical = video.aspectRatio === '9:16'

  // Sync hover-preview playback for card mode (respecting prefers-reduced-motion)
  useEffect(() => {
    if (mode !== 'card') return
    const el = videoRef.current
    if (!el) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (isActivePreview && !reducedMotion) {
      el.muted = true
      const playPromise = el.play()
      if (playPromise) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false))
      }
    } else {
      el.pause()
      setIsPlaying(false)
    }
  }, [isActivePreview, mode])

  // Reset playback state when switching video source inside detail modal
  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    el.pause()
    el.currentTime = 0
    setIsPlaying(false)
  }, [video.url])

  const handleTogglePlay = (e: React.MouseEvent) => {
    e.stopPropagation()
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      onActivatePreview?.()
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    } else {
      el.pause()
      setIsPlaying(false)
      onDeactivatePreview?.()
    }
  }

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    const el = videoRef.current
    if (!el) return
    el.muted = !el.muted
    setIsMuted(el.muted)
  }

  // Detail modal native video stage
  if (mode === 'detail') {
    return (
      <div className="relative flex w-full items-center justify-center overflow-hidden bg-[var(--bg-inset)] border border-[var(--line-subtle)]">
        {isVertical ? (
          <div className="relative flex w-full items-center justify-center py-4 sm:py-6 min-h-[380px] sm:min-h-[480px]">
            <img
              src={video.posterUrl}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 blur-2xl scale-110"
            />
            <video
              ref={videoRef}
              src={video.url}
              poster={video.posterUrl}
              title={video.title}
              aria-label={video.title}
              controls
              playsInline
              loop
              preload="metadata"
              className="relative z-10 max-h-[540px] aspect-[9/16] w-auto bg-black shadow-2xl border border-[var(--line-subtle)]"
            />
          </div>
        ) : (
          <video
            ref={videoRef}
            src={video.url}
            poster={video.posterUrl}
            title={video.title}
            aria-label={video.title}
            controls
            playsInline
            loop
            preload="metadata"
            className="aspect-video w-full bg-black object-contain"
          />
        )}
      </div>
    )
  }

  // Card & Featured stage: uniform 16:9 cinema container that gracefully frames 9:16 without cropping
  return (
    <div
      className="group/video relative aspect-video w-full overflow-hidden bg-[var(--bg-inset)] border border-[var(--line-subtle)]"
      onMouseEnter={() => {
        if (mode === 'card') onActivatePreview?.()
      }}
      onMouseLeave={() => {
        if (mode === 'card') onDeactivatePreview?.()
      }}
    >
      {isVertical ? (
        <>
          <img
            src={video.posterUrl}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22 blur-2xl scale-110"
          />
          <div className="relative z-10 flex h-full w-full items-center justify-center py-2.5 sm:py-3">
            <video
              ref={videoRef}
              src={video.url}
              poster={video.posterUrl}
              muted={isMuted}
              loop
              playsInline
              preload={mode === 'featured' ? 'metadata' : 'none'}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="h-full aspect-[9/16] w-auto bg-black object-cover shadow-2xl border border-[var(--line-subtle)]"
            />
          </div>
        </>
      ) : (
        <video
          ref={videoRef}
          src={video.url}
          poster={video.posterUrl}
          muted={isMuted}
          loop
          playsInline
          preload={mode === 'featured' ? 'metadata' : 'none'}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="h-full w-full object-cover"
        />
      )}

      {/* Minimal accessible bottom control bar (WCAG 2.2.2 Pause/Stop/Hide) */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3.5 pb-3 pt-8">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Tạm dừng video output' : 'Phát video output'}
            className="inline-flex h-8 w-8 items-center justify-center bg-[#141414]/85 text-[var(--ink-primary)] border border-[var(--line-strong)] transition-colors duration-150 hover:bg-[var(--ink-primary)] hover:text-[#141414] cursor-pointer"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />}
          </button>

          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={isMuted ? 'Bật tiếng video' : 'Tắt tiếng video'}
            className="inline-flex h-8 w-8 items-center justify-center bg-[#141414]/85 text-[var(--ink-primary)] border border-[var(--line-subtle)] transition-colors duration-150 hover:border-[var(--line-strong)] cursor-pointer"
          >
            {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
        </div>

        <span className="text-scale-sm tabular-nums text-[var(--ink-primary)]/90">
          {video.aspectRatio} · {formatDuration(video.durationSec)}
        </span>
      </div>
    </div>
  )
}
