'use client'

import useSWR from 'swr'
import { useState } from 'react'

const fetcher = (url: string) => fetch(url).then((r) => r.json())

interface Dish {
  id: string
  category: string
  name: string
}

interface Rsvp {
  id: string
  familyName: string
  guests: number
  dishes: Dish[]
}

export default function RsvpTable() {
  const { data: rsvps, error } = useSWR<Rsvp[]>('/api/rsvps', fetcher, {
    refreshInterval: 5000,
    revalidateOnFocus: false,
  })
  const [sortBy, setSortBy] = useState<'family' | 'category'>('family')

  if (error) {
    console.error('RSVP fetch error:', error)
    return <div className="text-red-600">Failed to load RSVPs</div>
  }
  if (!rsvps || !Array.isArray(rsvps)) return <div className="text-gray-600">Loading...</div>
  
  console.log('RSVPs loaded:', rsvps)

  const sortedRsvps = [...rsvps].sort((a, b) => {
    if (sortBy === 'family') {
      return a.familyName.localeCompare(b.familyName)
    } else {
      // Sort by first dish category
      const aCat = a.dishes[0]?.category || ''
      const bCat = b.dishes[0]?.category || ''
      return aCat.localeCompare(bCat)
    }
  })

  const categoryLabels: Record<string, string> = {
    APPETIZER: 'Appetizer',
    MAIN: 'Main Dish',
    SIDE: 'Side Dish',
    DESSERT: 'Dessert',
  }

  return (
    <div className="space-y-4">
      {/* v2.0 - Multiple dishes support */}
      <div className="flex gap-3">
        <button
          onClick={() => setSortBy('family')}
          className={`px-4 py-2 rounded-xl font-medium transition-colors ${
            sortBy === 'family'
              ? 'bg-accent text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Sort by Family
        </button>
        <button
          onClick={() => setSortBy('category')}
          className={`px-4 py-2 rounded-xl font-medium transition-colors ${
            sortBy === 'category'
              ? 'bg-accent text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Sort by Category
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-accent text-white">
              <th className="px-4 py-3 text-left rounded-tl-xl">Family</th>
              <th className="px-4 py-3 text-left">Guests</th>
              <th className="px-4 py-3 text-left rounded-tr-xl">Bringing</th>
            </tr>
          </thead>
          <tbody>
            {sortedRsvps.map((rsvp, index) => (
              <tr
                key={rsvp.id}
                className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="px-4 py-3 font-semibold">{rsvp.familyName}</td>
                <td className="px-4 py-3">{rsvp.guests}</td>
                <td className="px-4 py-3">
                  {rsvp.dishes && rsvp.dishes.length > 0 ? (
                    <ul className="space-y-1">
                      {rsvp.dishes.map((dish) => (
                        <li key={dish.id}>
                          <span className="font-medium text-accent-2">
                            {categoryLabels[dish.category] || dish.category}:
                          </span>{' '}
                          {dish.name}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="text-gray-400">No dishes listed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sortedRsvps.length === 0 && (
        <p className="text-center text-gray-500 py-8">No RSVPs yet. Be the first!</p>
      )}
    </div>
  )
}
