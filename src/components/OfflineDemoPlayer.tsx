import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  Gauge,
  Maximize2,
  Minimize2,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  Settings2,
  Volume1,
  Volume2,
  VolumeX,
} from 'lucide-react'

import demo240Url from '../assets/demo/demo-240p.mp4'
import demo360Url from '../assets/demo/demo-360p.mp4'
import demo480Url from '../assets/demo/demo-480p.mp4'
import demoPosterUrl from '../assets/demo/demo-poster.jpg'

interface QualityOption {
  id: '480p' | '360p' | '240p'
  label: string
  badge: string
  src: string
}

const QUALITY_OPTIONS: QualityOption[] = [
  { id: '480p', label: '480p', badge: 'Жоғары (Түпнұсқа)', src: demo480Url },
  { id: '360p', label: '360p', badge: 'Орташа', src: demo360Url },
  { id: '240p', label: '240p', badge: 'Эконом', src: demo240Url },
]

const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25, 1.5, 2]

function formatClock(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00'
  const total = Math.floor(sec)
  const mins = Math.floor(total / 60)
  const rem = total % 60
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`
}

interface OfflineDemoPlayerProps {
  poster?: string
}

export function OfflineDemoPlayer({ poster = demoPosterUrl }: OfflineDemoPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const pendingRestoreRef = useRef<{
    time: number
    wasPlaying: boolean
    rate: number
    volume: number
    muted: boolean
  } | null>(null)

  const [qualityId, setQualityId] = useState<QualityOption['id']>('480p')
  const [isPlaying, setIsPlaying] = useState(false)
  const [isBuffering, setIsBuffering] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [bufferedEnd, setBufferedEnd] = useState(0)
  const [volume, setVolume] = useState(0.85)
  const [muted, setMuted] = useState(false)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [openMenu, setOpenMenu] = useState<'speed' | 'quality' | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [videoError, setVideoError] = useState(false)

  const currentQuality =
    QUALITY_OPTIONS.find((q) => q.id === qualityId) ?? QUALITY_OPTIONS[0]

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current)
    }
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  // Sync volume & playback rate to the HTMLVideoElement
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.volume = volume
    video.muted = muted
    video.playbackRate = playbackRate
  }, [volume, muted, playbackRate])

  const togglePlay = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    setOpenMenu(null)
    if (video.paused || video.ended) {
      void video.play().catch(() => undefined)
    } else {
      video.pause()
    }
  }, [])

  const seekTo = useCallback(
    (nextTime: number) => {
      const video = videoRef.current
      if (!video) return
      const clamped = Math.max(0, Math.min(duration || video.duration || 0, nextTime))
      video.currentTime = clamped
      setCurrentTime(clamped)
    },
    [duration],
  )

  const skipBy = useCallback(
    (delta: number) => {
      const video = videoRef.current
      if (!video) return
      seekTo(video.currentTime + delta)
    },
    [seekTo],
  )

  const adjustVolume = useCallback((delta: number) => {
    setMuted(false)
    setVolume((prev) => {
      const next = Math.round(Math.max(0, Math.min(1, prev + delta)) * 100) / 100
      if (next === 0) setMuted(true)
      return next
    })
  }, [])

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      if (prev && volume === 0) setVolume(0.5)
      return !prev
    })
  }, [volume])

  const handleSpeedSelect = useCallback((rate: number) => {
    setPlaybackRate(rate)
    if (videoRef.current) videoRef.current.playbackRate = rate
    setOpenMenu(null)
  }, [])

  const handleQualitySelect = useCallback(
    (nextId: QualityOption['id']) => {
      setOpenMenu(null)
      if (nextId === qualityId) return
      const video = videoRef.current
      if (video) {
        pendingRestoreRef.current = {
          time: video.currentTime,
          wasPlaying: !video.paused && !video.ended,
          rate: playbackRate,
          volume,
          muted,
        }
        video.pause()
      }
      setIsBuffering(true)
      setVideoError(false)
      setQualityId(nextId)
    },
    [qualityId, playbackRate, volume, muted],
  )

  const handleLoadedMetadata = () => {
    const video = videoRef.current
    if (!video) return
    setDuration(video.duration || 0)
    const pending = pendingRestoreRef.current
    if (pending) {
      pendingRestoreRef.current = null
      video.currentTime = Math.min(pending.time, video.duration || pending.time)
      video.playbackRate = pending.rate
      video.volume = pending.volume
      video.muted = pending.muted
      if (pending.wasPlaying) {
        void video.play().catch(() => undefined)
      }
    } else {
      video.volume = volume
      video.muted = muted
      video.playbackRate = playbackRate
    }
    setIsBuffering(false)
  }

  const handleTimeUpdate = () => {
    const video = videoRef.current
    if (!video) return
    setCurrentTime(video.currentTime)
    if (video.buffered.length > 0) {
      setBufferedEnd(video.buffered.end(video.buffered.length - 1))
    }
  }

  const toggleVideoFullscreen = () => {
    const el = containerRef.current
    if (!el) return
    if (document.fullscreenElement === el) {
      void document.exitFullscreen?.()
    } else {
      void el.requestFullscreen?.().catch(() => undefined)
    }
  }

  const effectiveVolume = muted ? 0 : volume
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0
  const bufferedPct = duration > 0 ? Math.min(100, (bufferedEnd / duration) * 100) : 0

  return (
    <div
      ref={containerRef}
      data-no-swipe="true"
      onClick={() => openMenu && setOpenMenu(null)}
      className="group relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[20px] bg-[#0D0922] select-none"
    >
      {/* Main Video Surface */}
      <video
        key={qualityId}
        ref={videoRef}
        src={currentQuality.src}
        poster={poster}
        playsInline
        preload="auto"
        onClick={(e) => {
          e.stopPropagation()
          togglePlay()
        }}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onWaiting={() => setIsBuffering(true)}
        onCanPlay={() => setIsBuffering(false)}
        onError={() => {
          setIsBuffering(false)
          setIsPlaying(false)
          setVideoError(true)
        }}
        className="h-full w-full cursor-pointer object-contain bg-[#0D0922]"
      />

      {/* Top Subtle Status Pill (Quality + Speed badge) */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[11px] font-semibold text-violet-100 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>Офлайн демо-бейне • {currentQuality.label}</span>
        </span>
        {playbackRate !== 1 && (
          <span className="rounded-full border border-violet-300/35 bg-violet-500/45 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-md">
            {playbackRate}×
          </span>
        )}
      </div>

      {/* Center Glossy Play Button Overlay (when paused) */}
      <AnimatePresence>
        {!isPlaying && !isBuffering && !videoError && (
          <motion.button
            key="center-play"
            type="button"
            aria-label="Бейнені ойнату"
            onClick={(e) => {
              e.stopPropagation()
              togglePlay()
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.15 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="absolute z-20 flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-violet-500/80 text-white shadow-[0_14px_38px_rgba(109,40,217,0.65)] backdrop-blur-xl sm:h-[72px] sm:w-[72px]"
          >
            <Play className="ml-1 h-7 w-7 fill-white stroke-white sm:h-8 sm:w-8" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Buffering Spinner */}
      {isBuffering && !videoError && (
        <div className="pointer-events-none absolute z-20 flex h-14 w-14 items-center justify-center rounded-full bg-black/50 backdrop-blur-md">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-violet-300/30 border-t-violet-200" />
        </div>
      )}

      {/* Error Fallback */}
      {videoError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#150F34]/95 p-6 text-center">
          <p className="font-display text-lg font-bold text-white">
            Бейнефайлды жүктеу мүмкін болмады
          </p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setVideoError(false)
              videoRef.current?.load()
            }}
            className="bento-inner-pill cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold text-white hover:bg-white/20"
          >
            Қайта жүктеу
          </button>
        </div>
      )}

      {/* Bottom Glassmorphic Player Control Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#090618]/95 via-[#0F0A28]/80 to-transparent px-3 pt-7 pb-3 sm:px-4"
      >
        {/* Seekable Timeline */}
        <div className="mb-2.5 flex items-center gap-2.5">
          <span className="min-w-[40px] font-mono text-[11px] font-semibold tabular-nums text-violet-100/90">
            {formatClock(currentTime)}
          </span>

          <div className="relative flex h-5 flex-1 items-center">
            {/* Background track */}
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
              {/* Buffered track */}
              <div
                className="h-full bg-white/30 transition-all"
                style={{ width: `${bufferedPct}%` }}
              />
            </div>
            {/* Active played bar */}
            <div
              className="pointer-events-none absolute left-0 h-1.5 rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-white shadow-[0_0_12px_rgba(196,181,253,0.85)]"
              style={{ width: `${progressPct}%` }}
            />
            <input
              id="demo-video-timeline"
              type="range"
              aria-label="Бейне уақытын жылжыту"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={(e) => seekTo(Number(e.target.value))}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </div>

          <span className="min-w-[40px] text-right font-mono text-[11px] font-semibold tabular-nums text-violet-200/80">
            {formatClock(duration)}
          </span>
        </div>

        {/* Controls Row: Play/Pause, Skip, Volume (- / slider / +), Speed, Quality, Fullscreen */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Left group: Play/Pause + Skip ±10s + Volume Controls */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Play / Pause */}
            <button
              id="demo-video-play"
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Пауза' : 'Ойнату'}
              title={isPlaying ? 'Пауза' : 'Ойнату'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-violet-500/80 text-white shadow-[0_2px_12px_rgba(139,92,246,0.55)] transition hover:bg-violet-400"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-white" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-white" />
              )}
            </button>

            {/* Rewind 10s / Forward 10s */}
            <button
              type="button"
              onClick={() => skipBy(-10)}
              aria-label="10 секунд артқа"
              title="-10 сек"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-violet-100 transition hover:bg-white/20 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => skipBy(10)}
              aria-label="10 секунд алға"
              title="+10 сек"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-violet-100 transition hover:bg-white/20 hover:text-white"
            >
              <RotateCw className="h-3.5 w-3.5" />
            </button>

            {/* Volume Group: Mute + Volume Down (-) + Slider + Volume Up (+) */}
            <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2 py-1">
              <button
                id="demo-video-mute"
                type="button"
                onClick={toggleMute}
                aria-label={effectiveVolume === 0 ? 'Дыбысты қосу' : 'Дыбысты өшіру'}
                title={effectiveVolume === 0 ? 'Дыбысты қосу' : 'Дыбысты өшіру'}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-violet-100 transition hover:bg-white/15 hover:text-white"
              >
                {effectiveVolume === 0 ? (
                  <VolumeX className="h-3.5 w-3.5 text-rose-300" />
                ) : effectiveVolume < 0.5 ? (
                  <Volume1 className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
              </button>

              <button
                id="demo-video-vol-down"
                type="button"
                onClick={() => adjustVolume(-0.1)}
                aria-label="Дыбысты азайту"
                title="Дыбысты азайту (-10%)"
                className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/90 transition hover:bg-white/25"
              >
                <Minus className="h-3 w-3" />
              </button>

              <input
                id="demo-video-volume"
                type="range"
                aria-label="Дыбыс деңгейі"
                min={0}
                max={1}
                step={0.05}
                value={effectiveVolume}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  setVolume(v)
                  setMuted(v === 0)
                }}
                className="hidden h-1 w-14 cursor-pointer accent-violet-400 sm:block"
              />

              <button
                id="demo-video-vol-up"
                type="button"
                onClick={() => adjustVolume(0.1)}
                aria-label="Дыбысты көбейту"
                title="Дыбысты көбейту (+10%)"
                className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/90 transition hover:bg-white/25"
              >
                <Plus className="h-3 w-3" />
              </button>

              <span className="min-w-[30px] text-center font-mono text-[10.5px] font-bold tabular-nums text-violet-100/90">
                {Math.round(effectiveVolume * 100)}%
              </span>
            </div>
          </div>

          {/* Right group: Playback Speed + Quality Selector + Fullscreen */}
          <div className="relative flex items-center gap-1.5">
            {/* Speed Selector */}
            <div className="relative">
              <button
                id="demo-video-speed"
                type="button"
                onClick={() => setOpenMenu((m) => (m === 'speed' ? null : 'speed'))}
                aria-label="Ойнату жылдамдығы"
                title="Жылдамдық"
                className={`inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border px-2.5 text-[11.5px] font-bold transition ${
                  openMenu === 'speed'
                    ? 'border-violet-300/70 bg-violet-500/60 text-white'
                    : 'border-white/15 bg-white/10 text-violet-100 hover:bg-white/20 hover:text-white'
                }`}
              >
                <Gauge className="h-3.5 w-3.5" />
                <span>{playbackRate}×</span>
              </button>

              <AnimatePresence>
                {openMenu === 'speed' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.94 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 bottom-10 z-40 w-36 overflow-hidden rounded-2xl border border-white/20 bg-[#1B1340]/95 p-1.5 shadow-[0_18px_40px_rgba(5,2,20,0.75)] backdrop-blur-2xl"
                  >
                    <div className="px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-violet-300">
                      Жылдамдық
                    </div>
                    {SPEED_OPTIONS.map((rate) => {
                      const active = rate === playbackRate
                      return (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => handleSpeedSelect(rate)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-[12.5px] font-semibold transition ${
                            active
                              ? 'bg-violet-500/50 text-white'
                              : 'text-violet-100/85 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span>{rate === 1 ? '1× (Қалыпты)' : `${rate}×`}</span>
                          {active && <Check className="h-3.5 w-3.5 text-emerald-300" />}
                        </button>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quality Selector */}
            <div className="relative">
              <button
                id="demo-video-quality"
                type="button"
                onClick={() => setOpenMenu((m) => (m === 'quality' ? null : 'quality'))}
                aria-label="Бейне сапасы"
                title="Сапа (Качество)"
                className={`inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border px-2.5 text-[11.5px] font-bold transition ${
                  openMenu === 'quality'
                    ? 'border-violet-300/70 bg-violet-500/60 text-white'
                    : 'border-white/15 bg-white/10 text-violet-100 hover:bg-white/20 hover:text-white'
                }`}
              >
                <Settings2 className="h-3.5 w-3.5" />
                <span>{currentQuality.label}</span>
              </button>

              <AnimatePresence>
                {openMenu === 'quality' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.94 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 bottom-10 z-40 w-48 overflow-hidden rounded-2xl border border-white/20 bg-[#1B1340]/95 p-1.5 shadow-[0_18px_40px_rgba(5,2,20,0.75)] backdrop-blur-2xl"
                  >
                    <div className="px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-violet-300">
                      Бейне сапасы
                    </div>
                    {QUALITY_OPTIONS.map((opt) => {
                      const active = opt.id === qualityId
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleQualitySelect(opt.id)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-[12px] font-semibold transition ${
                            active
                              ? 'bg-violet-500/50 text-white'
                              : 'text-violet-100/85 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <div>
                            <div className="font-bold">{opt.label}</div>
                            <div className="text-[10.5px] font-medium text-violet-200/80">
                              {opt.badge}
                            </div>
                          </div>
                          {active && <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" />}
                        </button>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Video Fullscreen */}
            <button
              id="demo-video-fullscreen"
              type="button"
              onClick={toggleVideoFullscreen}
              aria-label={isFullscreen ? 'Толық экраннан шығу' : 'Бейнені толық экранда ашу'}
              title={isFullscreen ? 'Толық экраннан шығу' : 'Толық экран'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-violet-100 transition hover:bg-white/20 hover:text-white"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
