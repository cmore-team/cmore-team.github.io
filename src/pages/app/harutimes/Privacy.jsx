import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function HarutimesPrivacy() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Summary</h2>
            <p className="text-gray-400">Haru Times Tables collects no personal data. There are no accounts, ads, analytics or third-party tracking SDKs, and nothing is sent to a server.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Practice data stays on this device</h2>
            <p className="text-gray-400">Child profile names, answers, streaks, stars and weak-table history are stored only in the app&apos;s storage on this device. The developer cannot see them. They can be included in device backups you enable (iCloud Backup or a Finder backup), which Apple protects. Deleting the app deletes this data.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Parent report</h2>
            <p className="text-gray-400">The parent progress report is created on the device. It leaves the device only when you choose a destination in the share sheet.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Children</h2>
            <p className="text-gray-400">The app is designed for children practising multiplication with a parent. It does not collect, use or disclose personal information from children.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Purchases</h2>
            <p className="text-gray-400">The optional Haru Plus unlock is processed by Apple through the App Store. The developer does not receive payment details or your Apple ID.</p>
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
