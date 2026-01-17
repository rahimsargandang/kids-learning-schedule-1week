'use client'

import { useEffect, useState } from 'react'
import WeeklySchedule from '@/components/WeeklySchedule'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <main className="min-h-screen py-8 px-4">
      {/* Floating decorative elements */}
      <div className="fixed pointer-events-none">
        <div className="absolute top-20 left-10 text-6xl opacity-20 animate-float" style={{ animationDelay: '0s' }}>⭐</div>
        <div className="absolute top-40 right-20 text-5xl opacity-20 animate-float" style={{ animationDelay: '0.5s' }}>🌈</div>
        <div className="absolute bottom-40 left-20 text-5xl opacity-20 animate-float" style={{ animationDelay: '1s' }}>🎨</div>
        <div className="absolute bottom-20 right-10 text-6xl opacity-20 animate-float" style={{ animationDelay: '1.5s' }}>🎵</div>
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <header className="text-center mb-10 relative">
          {/* Decorative background blob */}
          <div className="absolute inset-0 -z-10 flex items-center justify-center">
            <div className="w-96 h-32 bg-gradient-to-r from-sunshine/30 via-coral/20 to-lavender/30 rounded-full blur-3xl" />
          </div>

          {/* Title with bouncing letters effect */}
          <div className="mb-4">
            <h1 className="font-display text-5xl md:text-7xl font-bold text-gray-800 drop-shadow-lg">
              <span className="inline-block animate-pop" style={{ animationDelay: '0.1s' }}>K</span>
              <span className="inline-block animate-pop" style={{ animationDelay: '0.15s' }}>i</span>
              <span className="inline-block animate-pop" style={{ animationDelay: '0.2s' }}>d</span>
              <span className="inline-block animate-pop" style={{ animationDelay: '0.25s' }}>s</span>
              <span className="inline-block mx-3"> </span>
              <span className="inline-block animate-pop text-coral" style={{ animationDelay: '0.3s' }}>L</span>
              <span className="inline-block animate-pop text-peach" style={{ animationDelay: '0.35s' }}>e</span>
              <span className="inline-block animate-pop text-sunshine" style={{ animationDelay: '0.4s' }}>a</span>
              <span className="inline-block animate-pop text-mint" style={{ animationDelay: '0.45s' }}>r</span>
              <span className="inline-block animate-pop text-sky" style={{ animationDelay: '0.5s' }}>n</span>
              <span className="inline-block animate-pop text-lavender" style={{ animationDelay: '0.55s' }}>i</span>
              <span className="inline-block animate-pop text-bubblegum" style={{ animationDelay: '0.6s' }}>n</span>
              <span className="inline-block animate-pop text-coral" style={{ animationDelay: '0.65s' }}>g</span>
            </h1>
          </div>

          {/* Subtitle with emoji decorations */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="text-3xl animate-float" style={{ animationDelay: '0.2s' }}>📚</span>
            <p className="text-xl md:text-2xl text-gray-600 font-semibold">
              Plan your fun learning week!
            </p>
            <span className="text-3xl animate-float" style={{ animationDelay: '0.4s' }}>🎉</span>
          </div>

          {/* Info badges */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md font-semibold text-gray-700">
              <span className="text-xl">👶</span>
              <span>Ages 4-6</span>
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md font-semibold text-gray-700">
              <span className="text-xl">📅</span>
              <span>Mon - Fri</span>
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md font-semibold text-gray-700">
              <span className="text-xl">⏰</span>
              <span>1.5 hours/day</span>
            </span>
          </div>
        </header>

        {/* Instructions card */}
        <div className="bg-white/80 backdrop-blur rounded-3xl p-6 mb-8 shadow-lg border-2 border-dashed border-sunshine animate-pop" style={{ animationDelay: '0.3s' }}>
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="text-5xl animate-wiggle">👆</div>
            <div className="text-center md:text-left">
              <h2 className="font-display text-2xl font-bold text-gray-800 mb-1">
                How to Use
              </h2>
              <p className="text-gray-600">
                Click on any day to <span className="font-bold text-coral">pick a topic</span>, and we&apos;ll suggest fun activities!
                Use the <span className="font-bold text-sky">shuffle button</span> to get new activity ideas.
              </p>
            </div>
            <div className="flex gap-2 text-3xl">
              <span className="animate-float" style={{ animationDelay: '0s' }}>🎲</span>
              <span className="animate-float" style={{ animationDelay: '0.3s' }}>✨</span>
              <span className="animate-float" style={{ animationDelay: '0.6s' }}>🌟</span>
            </div>
          </div>
        </div>

        {/* Weekly Schedule */}
        {mounted && <WeeklySchedule />}

        {/* Footer */}
        <footer className="text-center mt-12 pb-8">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/60 rounded-full">
            <span className="text-2xl">💝</span>
            <p className="text-gray-500 font-semibold">
              Made with love for little learners
            </p>
            <span className="text-2xl">🌟</span>
          </div>
        </footer>
      </div>
    </main>
  )
}
