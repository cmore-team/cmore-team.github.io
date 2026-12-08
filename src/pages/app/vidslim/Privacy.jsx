import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function VidslimPrivacy() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Privacy Policy · プライバシーポリシー · 개인정보 처리방침</h1>
        <p className="text-gray-500 text-sm mb-12">Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Summary</h2>
            <p className="text-gray-400">VidSlim performs all video compression, bitrate calculation, and GPS metadata stripping strictly on your iPhone using Apple AVFoundation hardware encoders. No accounts, no ads, and zero cloud uploads. Videos never leave your device. / VidSlimはすべての動画圧縮・GPS削除を端末内のみで完結させ、外部サーバーへの送信は一切行いません。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Optional Opt-In Telemetry</h2>
            <p className="text-gray-400">Only if you explicitly opt in within Settings, VidSlim may send anonymous first-party feature counts to telemetry.cmore.dev—never linked to your identity and never containing any video files, thumbnails, or filenames.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Retention &amp; Deletion</h2>
            <p className="text-gray-400">Temporary compressed MP4 files remain exclusively on your device and are cleared automatically or when you uninstall the app.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Contact</h2>
            <p className="text-gray-400">Email: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
        </div>
      </main>
    </div>
  )
}
