'use client'

import { Activity } from '@/lib/types'
import { getActivityTypeLabel } from '@/lib/activities'

interface ActivityListProps {
  activities: Activity[]
  onShuffle?: () => void
}

export default function ActivityList({ activities, onShuffle }: ActivityListProps) {
  const typeColors: Record<Activity['type'], string> = {
    game: 'bg-coral/20 text-coral border-coral',
    craft: 'bg-lavender/20 text-purple-600 border-lavender',
    video: 'bg-sky/20 text-sky border-sky',
    worksheet: 'bg-sunshine/20 text-amber-600 border-sunshine',
    physical: 'bg-mint/20 text-green-600 border-mint',
    story: 'bg-peach/20 text-orange-600 border-peach',
  }

  const typeBgGradients: Record<Activity['type'], string> = {
    game: 'from-coral/10 to-coral/5',
    craft: 'from-lavender/10 to-lavender/5',
    video: 'from-sky/10 to-sky/5',
    worksheet: 'from-sunshine/10 to-sunshine/5',
    physical: 'from-mint/10 to-mint/5',
    story: 'from-peach/10 to-peach/5',
  }

  if (activities.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="text-6xl mb-4 animate-float">🎯</div>
        <p className="text-gray-500 font-semibold">Pick a topic to see fun activities!</p>
      </div>
    )
  }

  const totalDuration = activities.reduce((sum, act) => sum + act.duration, 0)

  return (
    <div className="space-y-3">
      {/* Header with total time and shuffle */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">⏱️</span>
          <span className="font-bold text-gray-700">
            {totalDuration} minutes of fun!
          </span>
        </div>
        {onShuffle && (
          <button
            onClick={onShuffle}
            className="btn-bounce flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-lavender to-sky text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-shadow"
          >
            <span className="text-lg">🎲</span>
            <span>Shuffle</span>
          </button>
        )}
      </div>

      {/* Activity cards */}
      <div className="space-y-3">
        {activities.map((activity, index) => (
          <div
            key={activity.id}
            className={`
              animate-pop opacity-0 stagger-${index + 1}
              bg-gradient-to-r ${typeBgGradients[activity.type]}
              rounded-2xl p-4 border-2 border-white/50
              hover:scale-[1.02] transition-transform cursor-default
              shadow-sm hover:shadow-md
            `}
          >
            <div className="flex items-start gap-3">
              {/* Activity icon */}
              <div className="text-4xl flex-shrink-0 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                {activity.icon}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h4 className="font-bold text-gray-800 text-lg leading-tight">
                    {activity.title}
                  </h4>
                  <span className={`
                    px-2 py-0.5 rounded-full text-xs font-bold border
                    ${typeColors[activity.type]}
                  `}>
                    {getActivityTypeLabel(activity.type)}
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {activity.description}
                </p>
                <div className="flex items-center gap-1 mt-2 text-gray-500 text-sm">
                  <span>⏰</span>
                  <span>{activity.duration} min</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fun completion message */}
      <div className="text-center pt-4">
        <p className="text-gray-500 text-sm font-medium">
          🌟 Complete all activities to become a Learning Star! 🌟
        </p>
      </div>
    </div>
  )
}
