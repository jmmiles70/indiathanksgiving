'use client'

import { useState } from 'react'
import { mutate } from 'swr'

interface Dish {
  category: string
  name: string
}

export default function RsvpForm() {
  const [formData, setFormData] = useState({
    familyName: '',
    guests: 1,
    notes: '',
  })
  const [dishes, setDishes] = useState<Dish[]>([{ category: '', name: '' }])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const addDish = () => {
    setDishes([...dishes, { category: '', name: '' }])
  }

  const removeDish = (index: number) => {
    if (dishes.length > 1) {
      setDishes(dishes.filter((_, i) => i !== index))
    }
  }

  const updateDish = (index: number, field: 'category' | 'name', value: string) => {
    const newDishes = [...dishes]
    newDishes[index][field] = value
    setDishes(newDishes)
  }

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
          dishes: dishes.filter(d => d.category && d.name),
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
        guests: 1,
        notes: '',
      })
      setDishes([{ category: '', name: '' }])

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
          Household <span className="text-red-600">*</span>
        </label>
        <select
          id="familyName"
          value={formData.familyName}
          onChange={(e) => setFormData({ ...formData, familyName: e.target.value })}
          className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent ${
            errors.familyName ? 'border-red-500' : 'border-gray-300'
          }`}
          required
          aria-invalid={!!errors.familyName}
          aria-describedby={errors.familyName ? 'familyName-error' : undefined}
        >
          <option value="">Select your household</option>
          <option value="Our Mom">Our Mom</option>
          <option value="Indiah's Crew">Indiah&apos;s Crew</option>
          <option value="Aasiya's Crew">Aasiya&apos;s Crew</option>
          <option value="Shaheed's Crew">Shaheed&apos;s Crew</option>
          <option value="Tyler's Crew">Tyler&apos;s Crew</option>
        </select>
        {errors.familyName && (
          <p id="familyName-error" className="mt-2 text-sm text-red-600" aria-live="polite">
            {errors.familyName}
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
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          What are you bringing? <span className="text-red-600">*</span>
        </label>
        <div className="space-y-3">
          {dishes.map((dish, index) => (
            <div key={index} className="flex gap-3 items-start">
              <select
                value={dish.category}
                onChange={(e) => updateDish(index, 'category', e.target.value)}
                className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                required
              >
                <option value="">Select category</option>
                <option value="APPETIZER">Appetizer</option>
                <option value="MAIN">Main Dish</option>
                <option value="SIDE">Side Dish</option>
                <option value="DESSERT">Dessert</option>
              </select>
              <input
                type="text"
                value={dish.name}
                onChange={(e) => updateDish(index, 'name', e.target.value)}
                placeholder="Dish name"
                className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
              {dishes.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeDish(index)}
                  className="px-4 py-3 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 font-semibold"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addDish}
          className="mt-3 px-4 py-2 bg-sage text-white rounded-xl hover:opacity-90 font-semibold"
        >
          + Add Another Dish
        </button>
        {errors.dishes && (
          <p className="mt-2 text-sm text-red-600" aria-live="polite">
            {errors.dishes}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-semibold text-gray-700 mb-2">
          Special Notes or Dietary Restrictions
        </label>
        <textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
          rows={3}
          placeholder="Any allergies, dietary restrictions, or special notes..."
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-accent text-white font-bold py-4 px-6 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed text-lg"
      >
        {isSubmitting ? 'Submitting...' : 'Submit RSVP'}
      </button>
    </form>
  )
}
