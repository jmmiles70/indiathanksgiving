'use client'

import { useState } from 'react'
import useSWR, { mutate } from 'swr'

const fetcher = (url: string) => fetch(url).then((r) => r.json())

interface Rsvp {
  id: string
  familyName: string
  contactEmail: string
  guests: number
  dishCategory: 'APPETIZER' | 'MAIN' | 'SIDE' | 'DESSERT'
  dishName: string | null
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
  
  const [editingRsvp, setEditingRsvp] = useState<Rsvp | null>(null)
  const [editForm, setEditForm] = useState<Partial<Rsvp>>({})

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

  const handleEditRsvp = (rsvp: Rsvp) => {
    setEditingRsvp(rsvp)
    setEditForm(rsvp)
  }

  const handleSaveRsvp = async () => {
    if (!editingRsvp) return

    try {
      const response = await fetch(`/api/rsvps/${editingRsvp.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getAdminToken()}`,
        },
        body: JSON.stringify(editForm),
      })

      if (response.ok) {
        mutate('/api/rsvps')
        mutate('/api/stats')
        setEditingRsvp(null)
        setEditForm({})
      } else {
        const data = await response.json()
        alert(data.error || 'Failed to update RSVP')
      }
    } catch (error) {
      alert('Error updating RSVP')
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
              <tr className="bg-gray-100">
                <th className="px-4 py-3 text-left">Family</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Guests</th>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-left">Dish</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rsvps?.map((rsvp) => (
                <tr key={rsvp.id} className="border-t">
                  <td className="px-4 py-3">{rsvp.familyName}</td>
                  <td className="px-4 py-3 text-sm">{rsvp.contactEmail}</td>
                  <td className="px-4 py-3">{rsvp.guests}</td>
                  <td className="px-4 py-3">{rsvp.dishCategory}</td>
                  <td className="px-4 py-3">{rsvp.dishName || '—'}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditRsvp(rsvp)}
                        className="text-blue-600 hover:text-blue-800 font-semibold"
                      >
                        Edit
                      </button>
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

      {/* Edit Modal */}
      {editingRsvp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Edit RSVP</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Family Name</label>
                <input
                  type="text"
                  value={editForm.familyName || ''}
                  onChange={(e) => setEditForm({ ...editForm, familyName: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={editForm.contactEmail || ''}
                  onChange={(e) => setEditForm({ ...editForm, contactEmail: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Guests</label>
                <input
                  type="number"
                  value={editForm.guests || 1}
                  onChange={(e) => setEditForm({ ...editForm, guests: Number(e.target.value) })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                <select
                  value={editForm.dishCategory || ''}
                  onChange={(e) => setEditForm({ ...editForm, dishCategory: e.target.value as any })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="APPETIZER">Appetizer</option>
                  <option value="MAIN">Main</option>
                  <option value="SIDE">Side</option>
                  <option value="DESSERT">Dessert</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Dish Name</label>
                <input
                  type="text"
                  value={editForm.dishName || ''}
                  onChange={(e) => setEditForm({ ...editForm, dishName: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
                <textarea
                  value={editForm.notes || ''}
                  onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleSaveRsvp}
                  className="flex-1 bg-accent hover:bg-accent-2 text-white font-bold py-3 px-6 rounded-xl transition-colors"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => {
                    setEditingRsvp(null)
                    setEditForm({})
                  }}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-6 rounded-xl transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
