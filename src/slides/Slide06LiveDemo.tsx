import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ExternalLink,
  Globe,
  Radio,
  WifiOff,
} from 'lucide-react'
import { InteractiveBentoCard } from '../components/BentoSurface'
import { MascotSlot } from '../components/MascotSlot'
import { OfflineDemoPlayer } from '../components/OfflineDemoPlayer'
import { SLIDE_SPRING } from '../lib/motion'

const LIVE_DEMO_URL = 'https://eseptaldau-ai.vercel.app/'

export function Slide06LiveDemo() {
  const [mode, setMode] = useState<'live' | 'offline'>('live')
  const [iframeLoaded, setIframeLoaded] = useState(false)

  return (
    <section
      aria-label="09 / 15 — LIVE DEMO"
      className="mx-auto grid h-full w-full max-w-[1500px] grid-cols-1 items-center gap-5 px-5 sm:px-8 lg:grid-cols-12 lg:gap-7"
    >
      {/* Left: Zerek Mascot (jump) */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={SLIDE_SPRING}
        className="flex flex-col items-center justify-center lg:col-span-3"
      >
        <MascotSlot size="md" />
      </motion.div>

      {/* Right: iOS Browser Window with Live Iframe & Offline Video Player Toggle */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ ...SLIDE_SPRING, delay: 0.05 }}
        className="flex h-[520px] sm:h-[570px] lg:h-[min(640px,100%)] w-full flex-col lg:col-span-9"
      >
        <InteractiveBentoCard
          maxTilt={1.5}
          className="flex h-full w-full flex-col p-3 sm:p-3.5"
        >
          {/* iOS Window Top Bar */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-black/25 px-3 py-2">
            {/* Left: iOS dots + URL Pill */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
              </div>
              <div className="flex items-center gap-1.5 truncate rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[12px] font-medium text-violet-100/90">
                <Globe className="h-3.5 w-3.5 shrink-0 text-violet-300" />
                <span className="truncate">Zerek AI • Веб-прототип</span>
              </div>
            </div>

            {/* Right: Live / Offline Segmented Toggle + Open External */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Демо режимі"
                className="flex items-center rounded-full border border-white/15 bg-black/30 p-0.5"
              >
                <button
                  id="demo-mode-live"
                  type="button"
                  onClick={() => setMode('live')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold transition-all ${
                    mode === 'live'
                      ? 'bg-violet-500 text-white shadow-[0_2px_10px_rgba(139,92,246,0.65)]'
                      : 'text-violet-200/80 hover:text-white'
                  }`}
                >
                  <Radio className="h-3 w-3" />
                  <span>Тікелей режим (Live)</span>
                </button>
                <button
                  id="demo-mode-offline"
                  type="button"
                  onClick={() => setMode('offline')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold transition-all ${
                    mode === 'offline'
                      ? 'bg-violet-500 text-white shadow-[0_2px_10px_rgba(139,92,246,0.65)]'
                      : 'text-violet-200/80 hover:text-white'
                  }`}
                >
                  <WifiOff className="h-3 w-3" />
                  <span>Офлайн резерв (Видео)</span>
                </button>
              </div>

              <a
                id="demo-open-external"
                href={LIVE_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bento-inner-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-semibold text-white transition hover:bg-white/25"
              >
                <span>Жаңа бетте ашу</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Compact 4-step Live Demo Scenario Strip */}
          <div className="mb-2.5 flex flex-wrap items-center gap-1.5 px-1">
            {[
              '1. Дәптер фотосын жүктеу',
              '2. Зерек қатені табады',
              '3. Сократтық сұрақ',
              '4. Оқушы өзі түзетеді',
            ].map((step) => (
              <span
                key={step}
                className="bento-inner-pill rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-violet-100/90"
              >
                {step}
              </span>
            ))}
          </div>

          {/* Main Window Viewport */}
          <div className="relative flex-1 overflow-hidden rounded-[20px] border border-white/18 bg-[#181236]">
            {mode === 'live' ? (
              <>
                {!iframeLoaded && (
                  <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#1B143D]/90 px-6 text-center">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-300/30 border-t-violet-300" />
                    <p className="text-[14px] font-semibold text-violet-100">
                      Тікелей веб-қосымша жүктелуде...
                    </p>
                    <p className="text-[12.5px] text-violet-200/75">
                      Интернет байланысы болмаса, жоғарыдан «Офлайн резерв
                      (Видео)» режиміне ауыстырыңыз.
                    </p>
                  </div>
                )}
                <iframe
                  src={LIVE_DEMO_URL}
                  title="Zerek AI — Тікелей демо"
                  onLoad={() => setIframeLoaded(true)}
                  className="h-full w-full border-0 bg-white"
                  allow="clipboard-read; clipboard-write"
                />
              </>
            ) : (
              <OfflineDemoPlayer />
            )}
          </div>
        </InteractiveBentoCard>
      </motion.div>
    </section>
  )
}
