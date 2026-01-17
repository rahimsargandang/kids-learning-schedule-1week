'use client'

import { useState, useEffect } from 'react'
import { WeekSchedule, DayOfWeek, TopicId, DAYS, getTopicById } from '@/lib/types'
import { getRandomActivities } from '@/lib/activities'
import { loadSchedule, saveSchedule, createEmptySchedule, updateDaySchedule } from '@/lib/storage'
import ActivityList from './ActivityList'
import TopicSelector from './TopicSelector'

export default function WeeklySchedule() {
  const [schedule, setSchedule] = useState<WeekSchedule | null>(null)
  const [selectedDay, setSelectedDay] = useState<DayOfWeek | null>(null)
  const [showTopicSelector, setShowTopicSelector] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  const dayColors: Record<DayOfWeek, { gradient: string; light: string }> = {
    Monday: { gradient: 'from-coral to-red-400', light: 'bg-coral/10' },
    Tuesday: { gradient: 'from-peach to-orange-400', light: 'bg-peach/10' },
    Wednesday: { gradient: 'from-sunshine to-yellow-400', light: 'bg-sunshine/10' },
    Thursday: { gradient: 'from-mint to-green-400', light: 'bg-mint/10' },
    Friday: { gradient: 'from-sky to-blue-400', light: 'bg-sky/10' },
  }

  const dayEmojis: Record<DayOfWeek, string> = {
    Monday: '🌟',
    Tuesday: '🌈',
    Wednesday: '☀️',
    Thursday: '🌸',
    Friday: '🎉',
  }

  // Load schedule from localStorage on mount
  useEffect(() => {
    const savedSchedule = loadSchedule()
    setSchedule(savedSchedule)
    setIsLoaded(true)
  }, [])

  // Save schedule whenever it changes
  useEffect(() => {
    if (schedule && isLoaded) {
      saveSchedule(schedule)
    }
  }, [schedule, isLoaded])

  const handleSelectTopic = (day: DayOfWeek, topicId: TopicId) => {
    if (!schedule) return

    const activities = getRandomActivities(topicId, 4)
    const newSchedule = updateDaySchedule(schedule, day, {
      topic: topicId,
      activities,
    })

    setSchedule(newSchedule)
    setSelectedDay(day)
  }

  const handleShuffleActivities = (day: DayOfWeek) => {
    if (!schedule || !schedule[day].topic) return

    const activities = getRandomActivities(schedule[day].topic!, 4)
    const newSchedule = updateDaySchedule(schedule, day, { activities })
    setSchedule(newSchedule)
  }

  const handleDayClick = (day: DayOfWeek) => {
    if (selectedDay === day) {
      // If clicking same day, open topic selector
      setShowTopicSelector(true)
    } else {
      setSelectedDay(day)
    }
  }

  const handleResetWeek = () => {
    setSchedule(createEmptySchedule())
    setSelectedDay(null)
  }

  if (!isLoaded || !schedule) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="text-6xl animate-bounce mb-4">🎨</div>
          <p className="text-gray-500 font-semibold">Loading your schedule...</p>
        </div>
      </div>
    )
  }

  const filledDays = DAYS.filter(day => schedule[day].topic !== null).length
  const selectedSchedule = selectedDay ? schedule[selectedDay] : null
  const selectedTopic = selectedSchedule?.topic ? getTopicById(selectedSchedule.topic) : null

  return (
    <div className="space-y-6">
      {/* Progress indicator */}
      <div className="bg-white rounded-2xl p-4 shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📅</span>
            <span className="font-bold text-gray-700">Week Progress</span>
          </div>
          <span className="text-sm text-gray-500 font-semibold">
            {filledDays} of 5 days planned
          </span>
        </div>
        <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-mint via-sky to-lavender transition-all duration-500 ease-out rounded-full"
            style={{ width: `${(filledDays / 5) * 100}%` }}
          />
        </div>
        {filledDays === 5 && (
          <p className="text-center mt-3 text-mint font-bold animate-pop">
            🎉 Amazing! Your whole week is planned! 🎉
          </p>
        )}
      </div>

      {/* Horizontal Day Cards Row - Equal Width */}
      <div className="grid grid-cols-5 gap-3">
        {DAYS.map((day, index) => {
          const daySchedule = schedule[day]
          const topic = daySchedule.topic ? getTopicById(daySchedule.topic) : null
          const isSelected = selectedDay === day
          const colors = dayColors[day]
          const activityCount = daySchedule.activities.length

          return (
            <button
              key={day}
              onClick={() => handleDayClick(day)}
              className={`
                rounded-2xl overflow-hidden shadow-lg
                transition-all duration-300 ease-out flex flex-col
                ${isSelected ? 'ring-4 ring-white ring-offset-2 ring-offset-gray-100 scale-[1.02]' : 'hover:scale-[1.02]'}
                animate-pop opacity-0
              `}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Day Header */}
              <div className={`bg-gradient-to-r ${colors.gradient} p-2 sm:p-3 text-white`}>
                <div className="flex items-center gap-1 sm:gap-2">
                  <span className="text-lg sm:text-2xl">{dayEmojis[day]}</span>
                  <div className="text-left min-w-0">
                    <h3 className="font-display text-sm sm:text-lg font-bold drop-shadow truncate">{day}</h3>
                    <p className="text-white/80 text-[10px] sm:text-xs">1.5 hours</p>
                  </div>
                </div>
              </div>

              {/* Topic Preview - Fixed Height */}
              <div className="bg-white p-2 sm:p-3 flex-1 flex items-center">
                {topic ? (
                  <div className="flex items-center gap-1 sm:gap-2 w-full">
                    <span className="text-2xl sm:text-3xl flex-shrink-0">{topic.icon}</span>
                    <div className="text-left min-w-0">
                      <p className="text-[8px] sm:text-[10px] text-gray-400 uppercase font-semibold">Topic</p>
                      <p className="font-bold text-gray-700 text-xs sm:text-sm truncate">{topic.name}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 sm:gap-2 text-gray-400 w-full">
                    <span className="text-2xl sm:text-3xl opacity-50 flex-shrink-0">❓</span>
                    <span className="font-semibold text-xs sm:text-sm">Pick Topic!</span>
                  </div>
                )}
              </div>

              {/* Activity count - Always shown for consistent height */}
              <div className={`${activityCount > 0 ? colors.light : 'bg-gray-50'} px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-xs font-semibold text-gray-600`}>
                {activityCount > 0 ? `📋 ${activityCount} activities` : '📋 No activities'}
              </div>
            </button>
          )
        })}
      </div>

      {/* Selected Day Details Panel */}
      {selectedDay && selectedSchedule && (
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden animate-pop">
          {/* Panel Header */}
          <div className={`bg-gradient-to-r ${dayColors[selectedDay].gradient} p-4 sm:p-6`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{dayEmojis[selectedDay]}</span>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white drop-shadow">
                    {selectedDay}&apos;s Plan
                  </h2>
                  <p className="text-white/80 font-semibold">1.5 hours of learning fun!</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedDay(null)}
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white text-xl transition-colors"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Topic Section */}
          <div className="p-4 sm:p-6 border-b border-gray-100">
            <h3 className="font-bold text-gray-600 text-sm uppercase tracking-wide mb-3">
              Today&apos;s Topic
            </h3>
            {selectedTopic ? (
              <button
                onClick={() => setShowTopicSelector(true)}
                className="w-full"
              >
                <div className={`
                  flex items-center gap-4 p-4 rounded-2xl overflow-hidden
                  ${dayColors[selectedDay].light}
                  border-2 border-dashed border-gray-300
                  hover:border-solid hover:border-gray-400
                  hover:shadow-md transition-all
                `}>
                  <span className="text-4xl flex-shrink-0">{selectedTopic.icon}</span>
                  <div className="text-left flex-1 min-w-0">
                    <p className="font-bold text-gray-800 text-xl">{selectedTopic.name}</p>
                    <p className="text-gray-500 text-sm">Tap to change topic</p>
                  </div>
                  <span className="text-xl flex-shrink-0">✏️</span>
                </div>
              </button>
            ) : (
              <button
                onClick={() => setShowTopicSelector(true)}
                className="w-full"
              >
                <div className="
                  flex items-center justify-center gap-4 p-6 rounded-2xl overflow-hidden
                  border-2 border-dashed border-gray-300
                  bg-gray-50 hover:bg-gray-100 hover:border-gray-400
                  hover:shadow-md transition-all
                ">
                  <span className="text-4xl">🎯</span>
                  <span className="font-bold text-gray-500 text-xl">Pick a Topic to Start!</span>
                </div>
              </button>
            )}
          </div>

          {/* Activities Section */}
          <div className="p-4 sm:p-6">
            <h3 className="font-bold text-gray-600 text-sm uppercase tracking-wide mb-3">
              Activities
            </h3>
            <ActivityList
              activities={selectedSchedule.activities}
              onShuffle={selectedSchedule.topic ? () => handleShuffleActivities(selectedDay) : undefined}
            />
          </div>
        </div>
      )}

      {/* Empty state when no day selected */}
      {!selectedDay && (
        <div className="bg-white/60 rounded-3xl p-8 text-center">
          <div className="text-6xl mb-4 animate-float">👆</div>
          <h3 className="font-display text-2xl font-bold text-gray-700 mb-2">
            Select a Day to Begin!
          </h3>
          <p className="text-gray-500">
            Tap on any day above to pick a topic and see fun activities
          </p>
        </div>
      )}

      {/* Reset button */}
      <div className="text-center pt-4">
        <button
          onClick={handleResetWeek}
          className="btn-bounce px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-600 font-bold rounded-full transition-colors"
        >
          <span className="flex items-center gap-2">
            <span>🔄</span>
            <span>Start Fresh</span>
          </span>
        </button>
      </div>

      {/* Topic Selector Modal */}
      {showTopicSelector && selectedDay && (
        <TopicSelector
          day={selectedDay}
          currentTopic={selectedSchedule?.topic || null}
          onSelectTopic={(topicId) => handleSelectTopic(selectedDay, topicId)}
          onClose={() => setShowTopicSelector(false)}
        />
      )}
    </div>
  )
}
