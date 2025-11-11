import Link from 'next/link'
import AdminGate from '@/components/AdminGate'
import AdminTable from '@/components/AdminTable'

export default function AdminPage() {
  return (
    <AdminGate>
      <main className="min-h-screen bg-gradient-to-br from-accent/10 via-leaf/10 to-sage/10 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center text-accent hover:text-accent-2 font-semibold mb-4"
            >
              ← Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
              Admin Panel 🔐
            </h1>
            <p className="text-gray-600">
              Manage RSVPs, messages, and export data
            </p>
          </div>

          <AdminTable />
        </div>
      </main>
    </AdminGate>
  )
}
