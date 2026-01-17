'use client'

import { useState } from 'react'
import { TopicId, TOPICS, DayOfWeek } from '@/lib/types'

interface TopicSelectorProps {
  day: DayOfWeek
  currentTopic: TopicId | null
  onSelectTopic: (topicId: TopicId) => void
  onClose: () => void
}

export default function TopicSelector({ day, currentTopic, onSelectTopic, onClose }: TopicSelectorProps) {
  const [selectedTopic, setSelectedTopic] = useState<TopicId | null>(currentTopic)

  const topicBgColors: Record<TopicId, string> = {
    numbers: 'from-sky to-blue-400',
    animals: 'from-peach to-orange-400',
    food: 'from-coral to-red-400',
    colors: 'from-lavender to-purple-400',
    shapes: 'from-sunshine to-yellow-400',
    letters: 'from-mint to-green-400',
    nature: 'from-emerald-400 to-teal-400',
    music: 'from-bubblegum to-pink-400',
  }

  const handleSelect = (topicId: TopicId) => {
    setSelectedTopic(topicId)
  }

  const handleConfirm = () => {
    if (selectedTopic) {
      onSelectTopic(selectedTopic)
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-[540px] max-h-[90vh] overflow-hidden animate-pop">
        {/* Header */}
        <div className="bg-gradient-to-r from-sunshine via-coral to-lavender p-5 text-center relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-2 left-4 w-8 h-8 bg-white/20 rounded-full" />
          <div className="absolute top-8 left-12 w-4 h-4 bg-white/30 rounded-full" />
          <div className="absolute bottom-4 right-8 w-6 h-6 bg-white/20 rounded-full" />
          <div className="absolute top-4 right-16 w-3 h-3 bg-white/40 rounded-full" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 bg-white/30 hover:bg-white/50 rounded-full flex items-center justify-center transition-colors text-xl"
          >
            ✕
          </button>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white drop-shadow-lg pr-10">
            Pick a Topic for {day}! 🎉
          </h2>
          <p className="text-white/90 mt-2 font-semibold text-sm">
            What do you want to learn today?
          </p>
        </div>

        {/* Topics Grid - 4 columns, 2 rows */}
        <div className="p-5">
          <div className="grid grid-cols-4 gap-3">
            {TOPICS.map((topic, index) => (
              <button
                key={topic.id}
                onClick={() => handleSelect(topic.id)}
                className={`
                  topic-card relative p-3 rounded-2xl text-center aspect-square
                  flex flex-col items-center justify-center
                  bg-gradient-to-br ${topicBgColors[topic.id]}
                  ${selectedTopic === topic.id
                    ? 'ring-4 ring-white ring-offset-2 ring-offset-gray-100 scale-105'
                    : 'hover:ring-2 hover:ring-white/50'
                  }
                  shadow-lg hover:shadow-xl transition-all
                  animate-pop opacity-0
                `}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {selectedTopic === topic.id && (
                  <div className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-white rounded-full shadow-lg flex items-center justify-center text-xs font-bold animate-pop">
                    ✓
                  </div>
                )}
                <div className="text-3xl sm:text-4xl mb-1">
                  {topic.icon}
                </div>
                <span className="font-bold text-white text-xs sm:text-sm drop-shadow leading-tight">
                  {topic.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 pt-0 flex justify-center gap-4">
          <button
            onClick={onClose}
            className="btn-bounce px-6 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-full transition-colors text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedTopic}
            className={`
              btn-bounce px-6 py-2.5 font-bold rounded-full transition-all text-sm
              ${selectedTopic
                ? 'bg-gradient-to-r from-mint to-sky text-white shadow-lg hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            <span className="flex items-center gap-2">
              <span>Let&apos;s Go!</span>
              <span className="text-lg">🚀</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
