'use client'

import { useState } from 'react'

interface AdminGateProps {
  children: React.ReactNode
}

export default function AdminGate({ children }: AdminGateProps) {
  const [passcode, setPasscode] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const adminCode = process.env.NEXT_PUBLIC_ADMIN_CODE || 'thanksgiving2025'
    
    if (passcode === adminCode) {
      setIsAuthenticated(true)
      setError('')
      // Store in sessionStorage
      sessionStorage.setItem('admin_auth', 'true')
    } else {
      setError('Incorrect passcode')
    }
  }

  // Check sessionStorage on mount
  if (typeof window !== 'undefined' && !isAuthenticated) {
    const stored = sessionStorage.getItem('admin_auth')
    if (stored === 'true') {
      setIsAuthenticated(true)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-accent/10 via-leaf/10 to-sage/10 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Admin Access
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 border-2 border-red-500 text-red-800 px-4 py-3 rounded-xl" role="alert">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="passcode" className="block text-sm font-semibold text-gray-700 mb-2">
                Enter Admin Passcode
              </label>
              <input
                type="password"
                id="passcode"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                required
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="w-full bg-accent hover:bg-accent-2 text-white font-bold py-3 px-6 rounded-2xl transition-colors focus:outline-none focus:ring-4 focus:ring-accent/50"
            >
              Access Admin Panel
            </button>
          </form>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
