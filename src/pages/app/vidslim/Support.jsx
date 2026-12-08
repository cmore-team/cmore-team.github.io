import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function VidslimSupport() {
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
            VidSlim — 100% Offline Target-MB Video Compressor
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Support · サポート · 고객 지원</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Contact</h2>
            <p className="text-gray-400">Questions about target-MB compression (10MB Discord, 25MB LINE/Mail), HEVC/H.264 exports, or Pro purchase restoration? Reach us anytime below.</p>
            <p className="text-gray-400 mt-3">Email: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Free &amp; Pro Plans</h2>
            <p className="text-gray-400">Up to 3 single-video exports per day (10MB, 25MB, and 50% presets) plus GPS strip are free forever. VidSlim Pro (Monthly, Annual, or Lifetime) unlocks unlimited daily exports, custom MB slider (2–500 MB), batch album shrink, and 4K resolution preservation.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Restore Purchases</h2>
            <p className="text-gray-400">Open Settings or the Pro upgrade screen and tap &ldquo;Restore Purchases&rdquo; to restore your active subscription or Lifetime unlock immediately.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/vidslim/privacy">View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
