'use client'

import useSWR from 'swr'

const fetcher = (url: string) => fetch(url).then((r) => r.json())

interface Stats {
  families: number
  guests: number
  categories: {
    APPETIZER: number
    MAIN: number
    SIDE: number
    DESSERT: number
  }
}

export default function StatsCards() {
  const { data: stats, error } = useSWR<Stats>('/api/stats', fetcher, {
    refreshInterval: 2000,
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    dedupingInterval: 0,
  })

  if (error) return <div className="text-red-600">Failed to load stats</div>
  if (!stats) return <div className="text-gray-600">Loading...</div>

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-leaf">
        <div className="text-4xl font-bold text-accent mb-2">{stats.families}</div>
        <div className="text-gray-700 font-semibold">
          {stats.families === 1 ? 'Family' : 'Families'} Attending
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-sage">
        <div className="text-4xl font-bold text-accent mb-2">{stats.guests}</div>
        <div className="text-gray-700 font-semibold">Total Guests</div>
      </div>
    </div>
  )
}
