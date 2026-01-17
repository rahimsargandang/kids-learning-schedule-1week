'use client'

import { useState } from 'react'
import { DaySchedule, DayOfWeek, getTopicById } from '@/lib/types'
import ActivityList from './ActivityList'
import TopicSelector from './TopicSelector'
import { TopicId } from '@/lib/types'

interface DayCardProps {
  schedule: DaySchedule
  onSelectTopic: (day: DayOfWeek, topicId: TopicId) => void
  onShuffleActivities: (day: DayOfWeek) => void
  isExpanded: boolean
  onToggleExpand: () => void
}

export default function DayCard({
  schedule,
  onSelectTopic,
  onShuffleActivities,
  isExpanded,
  onToggleExpand,
}: DayCardProps) {
  const [showTopicSelector, setShowTopicSelector] = useState(false)

  const dayColors: Record<DayOfWeek, { bg: string; text: string; gradient: string }> = {
    Monday: { bg: 'bg-coral', text: 'text-coral', gradient: 'from-coral to-red-400' },
    Tuesday: { bg: 'bg-peach', text: 'text-peach', gradient: 'from-peach to-orange-400' },
    Wednesday: { bg: 'bg-sunshine', text: 'text-amber-500', gradient: 'from-sunshine to-yellow-400' },
    Thursday: { bg: 'bg-mint', text: 'text-mint', gradient: 'from-mint to-green-400' },
    Friday: { bg: 'bg-sky', text: 'text-sky', gradient: 'from-sky to-blue-400' },
  }

  const dayEmojis: Record<DayOfWeek, string> = {
    Monday: '🌟',
    Tuesday: '🌈',
    Wednesday: '☀️',
    Thursday: '🌸',
    Friday: '🎉',
  }

  const colors = dayColors[schedule.day]
  const topic = schedule.topic ? getTopicById(schedule.topic) : null

  const handleTopicSelect = (topicId: TopicId) => {
    onSelectTopic(schedule.day, topicId)
  }

  return (
    <>
      <div
        className={`
          bg-white rounded-3xl shadow-lg overflow-hidden
          transition-all duration-300 ease-out
          ${isExpanded ? 'col-span-full md:col-span-2 lg:col-span-3' : ''}
          hover:shadow-xl card-glow
        `}
      >
        {/* Day Header */}
        <div
          className={`
            bg-gradient-to-r ${colors.gradient}
            p-4 cursor-pointer select-none
            hover:brightness-105 transition-all
          `}
          onClick={onToggleExpand}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl animate-float" style={{ animationDuration: '2s' }}>
                {dayEmojis[schedule.day]}
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-white drop-shadow">
                  {schedule.day}
                </h3>
                <p className="text-white/80 text-sm font-semibold">
                  1.5 hours of learning fun!
                </p>
              </div>
            </div>
            <div className={`
              w-10 h-10 bg-white/30 rounded-full flex items-center justify-center
              transition-transform duration-300
              ${isExpanded ? 'rotate-180' : ''}
            `}>
              <span className="text-white text-xl">▼</span>
            </div>
          </div>
        </div>

        {/* Topic Badge */}
        <div className="p-4 border-b border-gray-100">
          {topic ? (
            <button
              onClick={() => setShowTopicSelector(true)}
              className="w-full btn-bounce"
            >
              <div className={`
                flex items-center gap-3 p-3 rounded-2xl
                bg-gradient-to-r ${colors.gradient} bg-opacity-10
                border-2 border-dashed border-current ${colors.text}
                hover:border-solid transition-all
              `}>
                <span className="text-4xl">{topic.icon}</span>
                <div className="text-left">
                  <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
                    Today&apos;s Topic
                  </p>
                  <p className="font-bold text-gray-800 text-lg">{topic.name}</p>
                </div>
                <div className="ml-auto text-gray-400">
                  <span className="text-sm">tap to change</span>
                </div>
              </div>
            </button>
          ) : (
            <button
              onClick={() => setShowTopicSelector(true)}
              className="w-full btn-bounce"
            >
              <div className="
                flex items-center justify-center gap-3 p-4 rounded-2xl
                border-3 border-dashed border-gray-300
                bg-gray-50 hover:bg-gray-100 hover:border-gray-400
                transition-all pattern-dots
              ">
                <span className="text-4xl opacity-50">❓</span>
                <span className="font-bold text-gray-500">Pick a Topic!</span>
              </div>
            </button>
          )}
        </div>

        {/* Activities (shown when expanded or has activities) */}
        <div
          className={`
            overflow-hidden transition-all duration-300
            ${isExpanded ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}
          `}
        >
          <div className="p-4">
            <ActivityList
              activities={schedule.activities}
              onShuffle={schedule.topic ? () => onShuffleActivities(schedule.day) : undefined}
            />
          </div>
        </div>

        {/* Quick preview when collapsed */}
        {!isExpanded && schedule.activities.length > 0 && (
          <div className="p-4 pt-0">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>📋</span>
              <span>{schedule.activities.length} activities ready</span>
              <span className="ml-auto text-xs">tap to expand</span>
            </div>
          </div>
        )}
      </div>

      {/* Topic Selector Modal */}
      {showTopicSelector && (
        <TopicSelector
          day={schedule.day}
          currentTopic={schedule.topic}
          onSelectTopic={handleTopicSelect}
          onClose={() => setShowTopicSelector(false)}
        />
      )}
    </>
  )
}
