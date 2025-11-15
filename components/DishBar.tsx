'use client'

import useSWR from 'swr'

const fetcher = (url: string) => fetch(url).then((r) => r.json())

interface Stats {
  categories: {
    APPETIZER: number
    MAIN: number
    SIDE: number
    DESSERT: number
  }
}

export default function DishBar() {
  const { data: stats, error } = useSWR<Stats>('/api/stats', fetcher, {
    refreshInterval: 5000,
  })

  if (error) return null
  if (!stats || !stats.categories) return null

  const total = stats.categories.APPETIZER + stats.categories.MAIN + stats.categories.SIDE + stats.categories.DESSERT
  if (total === 0) return null

  const appetizersPercent = (stats.categories.APPETIZER / total) * 100
  const mainsPercent = (stats.categories.MAIN / total) * 100
  const sidesPercent = (stats.categories.SIDE / total) * 100
  const dessertsPercent = (stats.categories.DESSERT / total) * 100

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Dish Breakdown</h3>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between mb-2">
            <span className="font-semibold text-gray-700">Appetizers</span>
            <span className="text-gray-600">{stats.categories.APPETIZER}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-leaf h-full rounded-full transition-all duration-500"
              style={{ width: `${appetizersPercent}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <span className="font-semibold text-gray-700">Main Dishes</span>
            <span className="text-gray-600">{stats.categories.MAIN}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-accent-2 h-full rounded-full transition-all duration-500"
              style={{ width: `${mainsPercent}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <span className="font-semibold text-gray-700">Side Dishes</span>
            <span className="text-gray-600">{stats.categories.SIDE}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-accent h-full rounded-full transition-all duration-500"
              style={{ width: `${sidesPercent}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <span className="font-semibold text-gray-700">Desserts</span>
            <span className="text-gray-600">{stats.categories.DESSERT}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-sage h-full rounded-full transition-all duration-500"
              style={{ width: `${dessertsPercent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
