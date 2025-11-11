'use client'

import { useState } from 'react'
import useSWR, { mutate } from 'swr'

const fetcher = (url: string) => fetch(url).then((r) => r.json())

interface Message {
  id: string
  name: string
  body: string
  createdAt: string
}

function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

  if (diffInSeconds < 60) {
    return rtf.format(-diffInSeconds, 'second')
  } else if (diffInSeconds < 3600) {
    return rtf.format(-Math.floor(diffInSeconds / 60), 'minute')
  } else if (diffInSeconds < 86400) {
    return rtf.format(-Math.floor(diffInSeconds / 3600), 'hour')
  } else {
    return rtf.format(-Math.floor(diffInSeconds / 86400), 'day')
  }
}

export default function MessageBoard() {
  const { data: messages, error } = useSWR<Message[]>('/api/messages', fetcher, {
    refreshInterval: 5000,
  })
  const [formData, setFormData] = useState({ name: '', body: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        if (data.field) {
          setErrors({ [data.field]: data.error })
        } else {
          setErrors({ general: data.error })
        }
        return
      }

      // Success - clear form and refresh
      setFormData({ name: '', body: '' })
      mutate('/api/messages')
    } catch (error) {
      setErrors({ general: 'Something went wrong. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Post Form */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Post a Message</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          {errors.general && (
            <div className="bg-red-50 border-2 border-red-500 text-red-800 px-4 py-3 rounded-xl" role="alert">
              {errors.general}
            </div>
          )}

          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
              Your Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
              required
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && (
              <p id="name-error" className="mt-2 text-sm text-red-600" aria-live="polite">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="body" className="block text-sm font-semibold text-gray-700 mb-2">
              Message <span className="text-red-600">*</span>
              <span className="text-gray-500 font-normal ml-2">(max 500 characters)</span>
            </label>
            <textarea
              id="body"
              value={formData.body}
              onChange={(e) => setFormData({ ...formData, body: e.target.value })}
              rows={3}
              maxLength={500}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent ${
                errors.body ? 'border-red-500' : 'border-gray-300'
              }`}
              required
              aria-invalid={!!errors.body}
              aria-describedby={errors.body ? 'body-error' : undefined}
            />
            <div className="flex justify-between items-center mt-1">
              {errors.body && (
                <p id="body-error" className="text-sm text-red-600" aria-live="polite">
                  {errors.body}
                </p>
              )}
              <p className="text-sm text-gray-500 ml-auto">{formData.body.length}/500</p>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-accent hover:bg-accent-2 text-white font-bold py-3 px-6 rounded-2xl transition-colors focus:outline-none focus:ring-4 focus:ring-accent/50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Posting...' : 'Post Message'}
          </button>
        </form>
      </div>

      {/* Messages List */}
      <div className="space-y-4">
        {error && <div className="text-red-600">Failed to load messages</div>}
        {!messages && !error && <div className="text-gray-600">Loading messages...</div>}
        
        {messages && messages.length === 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center text-gray-500">
            No messages yet. Be the first to share your thoughts!
          </div>
        )}

        {messages && messages.map((message) => (
          <div key={message.id} className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex justify-between items-start mb-3">
              <span className="font-bold text-gray-800">{message.name}</span>
              <span className="text-sm text-gray-500">{formatRelativeTime(message.createdAt)}</span>
            </div>
            <p className="text-gray-700 whitespace-pre-wrap">{message.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
