import Link from 'next/link'
import RsvpForm from '@/components/RsvpForm'
import RsvpTable from '@/components/RsvpTable'
import StatsCards from '@/components/StatsCards'
import DishBar from '@/components/DishBar'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent/10 via-leaf/10 to-sage/10 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6">
            <div className="text-6xl mb-4">🦃</div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
              Miles Family Thanksgiving
            </h1>
            <div className="text-2xl md:text-3xl text-accent-2 font-semibold mb-6">
              Wednesday, November 26, 2025
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur rounded-2xl shadow-xl p-8 mb-8 border-2 border-accent/20">
            <div className="space-y-3 text-lg">
              <p className="text-gray-700">
                <span className="font-bold text-accent">Hosts:</span> John & Jennifer Miles
              </p>
              <p className="text-gray-700">
                <span className="font-bold text-accent">Arrival:</span> 2:30 PM • 
                <span className="font-bold text-accent ml-2">Dinner:</span> 3:00 PM
              </p>
              <p className="text-gray-700">
                <span className="font-bold text-accent">Location:</span> At the home of John & Jennifer Miles
              </p>
            </div>
          </div>

          <a
            href="#rsvp"
            className="inline-block bg-accent hover:bg-accent-2 text-white font-bold py-4 px-12 rounded-2xl text-xl transition-colors shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-accent/50"
          >
            RSVP Now
          </a>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Who&apos;s Coming?
          </h2>
          <StatsCards />
          <div className="mt-8">
            <DishBar />
          </div>
        </div>
      </section>

      {/* RSVP Form Section */}
      <section id="rsvp" className="py-16 px-4 bg-gradient-to-br from-sage/10 to-leaf/10">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">
            RSVP for Thanksgiving
          </h2>
          <p className="text-gray-600 text-center mb-8">
            Let us know you&apos;re coming and what you&apos;ll bring!
          </p>
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <RsvpForm />
          </div>
        </div>
      </section>

      {/* Guest List Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Guest List & Dishes
          </h2>
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <RsvpTable />
          </div>
        </div>
      </section>

      {/* Links Section */}
      <section className="py-12 px-4 bg-gradient-to-br from-accent/10 to-leaf/10">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <Link
            href="/chatter"
            className="inline-block bg-sage hover:bg-sage/80 text-white font-bold py-3 px-8 rounded-2xl transition-colors shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-sage/50"
          >
            💬 Event Chatter
          </Link>
          <div className="text-sm text-gray-600">
            <Link href="/admin" className="hover:text-accent underline">
              Admin
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-accent-2 text-white py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg mb-2">Miles Family Thanksgiving 2025</p>
          <p className="text-sm opacity-80">
            We&apos;re grateful for family, friends, and good food. 🍂
          </p>
        </div>
      </footer>
    </main>
  )
}
