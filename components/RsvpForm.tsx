'use client'

import { useState } from 'react'
import { mutate } from 'swr'

export default function RsvpForm() {
  const [formData, setFormData] = useState({
    familyName: '',
    contactEmail: '',
    guests: 1,
    dishCategory: '',
    dishName: '',
    notes: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setSuccess(false)
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/rsvps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          guests: Number(formData.guests),
        }),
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

      // Success!
      setSuccess(true)
      setFormData({
        familyName: '',
        contactEmail: '',
        guests: 1,
        dishCategory: '',
        dishName: '',
        notes: '',
      })

      // Refresh data
      mutate('/api/rsvps')
      mutate('/api/stats')

      // Clear success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000)
    } catch (error) {
      setErrors({ general: 'Something went wrong. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {success && (
        <div
          className="bg-green-50 border-2 border-green-500 text-green-800 px-6 py-4 rounded-2xl"
          role="alert"
          aria-live="polite"
        >
          <strong className="font-bold">Success! </strong>
          <span>Your RSVP has been submitted. We can&apos;t wait to see you!</span>
        </div>
      )}

      {errors.general && (
        <div
          className="bg-red-50 border-2 border-red-500 text-red-800 px-6 py-4 rounded-2xl"
          role="alert"
          aria-live="polite"
        >
          {errors.general}
        </div>
      )}

      <div>
        <label htmlFor="familyName" className="block text-sm font-semibold text-gray-700 mb-2">
          Family Name <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          id="familyName"
          value={formData.familyName}
          onChange={(e) => setFormData({ ...formData, familyName: e.target.value })}
          className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent ${
            errors.familyName ? 'border-red-500' : 'border-gray-300'
          }`}
          required
          aria-invalid={!!errors.familyName}
          aria-describedby={errors.familyName ? 'familyName-error' : undefined}
        />
        {errors.familyName && (
          <p id="familyName-error" className="mt-2 text-sm text-red-600" aria-live="polite">
            {errors.familyName}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contactEmail" className="block text-sm font-semibold text-gray-700 mb-2">
          Contact Email <span className="text-red-600">*</span>
        </label>
        <input
          type="email"
          id="contactEmail"
          value={formData.contactEmail}
          onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
          className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent ${
            errors.contactEmail ? 'border-red-500' : 'border-gray-300'
          }`}
          required
          aria-invalid={!!errors.contactEmail}
          aria-describedby={errors.contactEmail ? 'contactEmail-error' : undefined}
        />
        {errors.contactEmail && (
          <p id="contactEmail-error" className="mt-2 text-sm text-red-600" aria-live="polite">
            {errors.contactEmail}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="guests" className="block text-sm font-semibold text-gray-700 mb-2">
          Number of Guests <span className="text-red-600">*</span>
        </label>
        <input
          type="number"
          id="guests"
          min="1"
          max="40"
          value={formData.guests}
          onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
          className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent ${
            errors.guests ? 'border-red-500' : 'border-gray-300'
          }`}
          required
          aria-invalid={!!errors.guests}
          aria-describedby={errors.guests ? 'guests-error' : undefined}
        />
        {errors.guests && (
          <p id="guests-error" className="mt-2 text-sm text-red-600" aria-live="polite">
            {errors.guests}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="dishCategory" className="block text-sm font-semibold text-gray-700 mb-2">
          What will you bring? <span className="text-red-600">*</span>
        </label>
        <select
          id="dishCategory"
          value={formData.dishCategory}
          onChange={(e) => setFormData({ ...formData, dishCategory: e.target.value })}
          className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent ${
            errors.dishCategory ? 'border-red-500' : 'border-gray-300'
          }`}
          required
          aria-invalid={!!errors.dishCategory}
          aria-describedby={errors.dishCategory ? 'dishCategory-error' : undefined}
        >
          <option value="">Select a category</option>
          <option value="APPETIZER">Appetizer</option>
          <option value="MAIN">Main Dish</option>
          <option value="SIDE">Side Dish</option>
          <option value="DESSERT">Dessert</option>
        </select>
        {errors.dishCategory && (
          <p id="dishCategory-error" className="mt-2 text-sm text-red-600" aria-live="polite">
            {errors.dishCategory}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="dishName" className="block text-sm font-semibold text-gray-700 mb-2">
          Dish Name (optional)
        </label>
        <input
          type="text"
          id="dishName"
          value={formData.dishName}
          onChange={(e) => setFormData({ ...formData, dishName: e.target.value })}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder="e.g., Grandma's Apple Pie"
        />
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-semibold text-gray-700 mb-2">
          Special Notes (optional)
        </label>
        <textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          rows={3}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder="Dietary restrictions, arrival time, etc."
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-accent hover:bg-accent-2 text-white font-bold py-4 px-8 rounded-2xl transition-colors focus:outline-none focus:ring-4 focus:ring-accent/50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Submitting...' : 'Submit RSVP'}
      </button>
    </form>
  )
}
