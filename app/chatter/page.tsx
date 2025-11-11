import Link from 'next/link'
import MessageBoard from '@/components/MessageBoard'

export default function ChatterPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-accent/10 via-leaf/10 to-sage/10 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-accent hover:text-accent-2 font-semibold mb-4"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Event Chatter 💬
          </h1>
          <p className="text-gray-600">
            Share your excitement, ask questions, or just say hello!
          </p>
        </div>

        <MessageBoard />
      </div>
    </main>
  )
}
