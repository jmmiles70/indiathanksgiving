'use client'

import { useState } from 'react'
import useSWR, { mutate } from 'swr'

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
  notes: string | null
  createdAt: string
}

interface Message {
  id: string
  name: string
  body: string
  createdAt: string
}

function getAdminToken() {
  return process.env.NEXT_PUBLIC_ADMIN_CODE || 'thanksgiving2025'
}

export default function AdminTable() {
  const { data: rsvps } = useSWR<Rsvp[]>('/api/rsvps', fetcher, { refreshInterval: 5000 })
  const { data: messages } = useSWR<Message[]>('/api/messages', fetcher, { refreshInterval: 5000 })
  const { data: stats } = useSWR('/api/stats', fetcher, { refreshInterval: 5000 })
  

  const handleDeleteRsvp = async (id: string) => {
    if (!confirm('Are you sure you want to delete this RSVP?')) return

    try {
      const response = await fetch(`/api/rsvps/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${getAdminToken()}` },
      })

      if (response.ok) {
        mutate('/api/rsvps')
        mutate('/api/stats')
      } else {
        alert('Failed to delete RSVP')
      }
    } catch (error) {
      alert('Error deleting RSVP')
    }
  }


  const handleDeleteMessage = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return

    try {
      const response = await fetch(`/api/messages/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${getAdminToken()}` },
      })

      if (response.ok) {
        mutate('/api/messages')
      } else {
        alert('Failed to delete message')
      }
    } catch (error) {
      alert('Error deleting message')
    }
  }

  const handleExportRsvps = async () => {
    try {
      const response = await fetch('/api/export/rsvps.csv', {
        headers: { Authorization: `Bearer ${getAdminToken()}` },
      })
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'rsvps.csv'
      a.click()
    } catch (error) {
      alert('Error exporting RSVPs')
    }
  }

  const handleExportMessages = async () => {
    try {
      const response = await fetch('/api/export/messages.csv', {
        headers: { Authorization: `Bearer ${getAdminToken()}` },
      })
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'messages.csv'
      a.click()
    } catch (error) {
      alert('Error exporting messages')
    }
  }

  return (
    <div className="space-y-8">
      {/* Stats */}
      {stats && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">{stats.families}</div>
              <div className="text-sm text-gray-600">Families</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">{stats.guests}</div>
              <div className="text-sm text-gray-600">Guests</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-leaf">{stats.categories.APPETIZER}</div>
              <div className="text-sm text-gray-600">Appetizers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-sage">{stats.categories.SIDE + stats.categories.DESSERT}</div>
              <div className="text-sm text-gray-600">Sides + Desserts</div>
            </div>
          </div>
        </div>
      )}

      {/* Export Buttons */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Export Data</h2>
        <div className="flex gap-4">
          <button
            onClick={handleExportRsvps}
            className="bg-accent hover:bg-accent-2 text-white font-bold py-3 px-6 rounded-xl transition-colors"
          >
            📥 Export RSVPs CSV
          </button>
          <button
            onClick={handleExportMessages}
            className="bg-sage hover:bg-sage/80 text-white font-bold py-3 px-6 rounded-xl transition-colors"
          >
            📥 Export Messages CSV
          </button>
        </div>
      </div>

      {/* RSVPs Management */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Manage RSVPs</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-accent text-white">
                <th className="px-4 py-3 text-left">Family</th>
                <th className="px-4 py-3 text-left">Guests</th>
                <th className="px-4 py-3 text-left">Dishes</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rsvps?.map((rsvp) => (
                <tr key={rsvp.id} className="border-t">
                  <td className="px-4 py-3">{rsvp.familyName}</td>
                  <td className="px-4 py-3">{rsvp.guests}</td>
                  <td className="px-4 py-3">
                    {rsvp.dishes.length > 0 ? (
                      <ul className="text-sm space-y-1">
                        {rsvp.dishes.map((dish) => (
                          <li key={dish.id}>
                            <span className="font-medium">{dish.category}:</span> {dish.name}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDeleteRsvp(rsvp.id)}
                        className="text-red-600 hover:text-red-800 font-semibold"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Messages Management */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Manage Messages</h2>
        <div className="space-y-4">
          {messages?.map((message) => (
            <div key={message.id} className="border-2 border-gray-200 rounded-xl p-4">
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-gray-800">{message.name}</span>
                <button
                  onClick={() => handleDeleteMessage(message.id)}
                  className="text-red-600 hover:text-red-800 font-semibold"
                >
                  Delete
                </button>
              </div>
              <p className="text-gray-700 mb-2">{message.body}</p>
              <p className="text-sm text-gray-500">{new Date(message.createdAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
