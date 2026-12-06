import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function HarutimesSupport() {
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/70 border-b border-white/10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img src={logoWhite} alt="CMORE" className="h-6" />
          </Link>
          <Link to="/" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            CMORE
          </Link>
        </div>
      </nav>
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        <div className="mb-4">
          <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">
            Haru Times Tables: Daily Drill
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Support</h1>
        <p className="text-gray-500 text-sm mb-12">Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">What is free</h2>
            <p className="text-gray-400">Every times table, the daily 20-question drill, weak-table repeat, streaks and stars are free forever, with no time limit.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Haru Plus</h2>
            <p className="text-gray-400">Haru Plus is a one-time lifetime unlock. It adds a 60-second timed challenge, a shareable parent progress report and up to 4 child profiles.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Restore a purchase</h2>
            <p className="text-gray-400">Open Settings in the app and tap Restore Purchases while signed in to the same Apple ID that bought Haru Plus.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Ranges</h2>
            <p className="text-gray-400">Choose US 1-12, UK 1-12 or India 1-20 on the home screen. Tables you miss come back more often until you master them.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Contact</h2>
            <p className="text-gray-400"><a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
        </div>
      </main>
    </div>
  )
}
