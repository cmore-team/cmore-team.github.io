import { Link } from 'react-router-dom'
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function HaruhangulPrivacy() {
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/70 border-b border-white/10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img src={logoWhite} alt="CMORE" className="h-6" />
          </Link>
          <Link
            to="/app/haruhangul"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            HaruHangul
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        <div className="mb-4">
          <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">
            HaruHangul · 하루한글
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">Effective Date: December 8, 2026</p>

        <div className="space-y-10 text-gray-400 leading-relaxed">
          <p>
            CMORE (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting your privacy.
            This Privacy Policy explains how <strong className="text-white">HaruHangul (하루한글)</strong>{' '}
            handles information when you use our daily Korean Hangul practice app on iPhone, iPad, and Mac.
          </p>

          <section className="p-5 rounded-2xl border border-emerald-400/20 bg-emerald-400/5">
            <div className="flex items-center gap-2 text-emerald-300 font-semibold mb-2">
              <ShieldCheck className="w-5 h-5" />
              100% On-Device Design
            </div>
            <p className="text-sm text-gray-300">
              HaruHangul does not collect, transmit, sell, or share any personal data. No account, no
              advertising SDK, and no third-party analytics SDK are included in the app.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Information Stored Only on Your Device</h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h3 className="text-white font-medium mb-2">Learning Progress &amp; Preferences</h3>
                <p className="text-sm">
                  Your streaks, 40-letter mastery map, first-attempt accuracy, median response pace,
                  spaced repetition schedules, Romanization preference, appearance theme, and audio
                  settings are stored exclusively on your device using Apple&rsquo;s local{' '}
                  <code>UserDefaults</code> storage. Deleting the app removes this local data.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h3 className="text-white font-medium mb-2">Korean Audio Playback</h3>
                <p className="text-sm">
                  Pronunciation audio uses Apple&rsquo;s on-device speech synthesis (AVSpeechSynthesizer).
                  HaruHangul does not record your microphone or transmit audio to any external server.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h3 className="text-white font-medium mb-2">Local Daily Reminders</h3>
                <p className="text-sm">
                  If you opt in to daily study reminders, notifications are scheduled locally via iOS
                  UserNotifications on your device. No push notification token or server is used.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h3 className="text-white font-medium mb-2">In-App Purchases (HaruHangul Pro)</h3>
                <p className="text-sm">
                  Optional Pro subscriptions (Annual, Monthly) and Lifetime purchases are processed
                  directly by Apple via StoreKit. CMORE never receives or stores your payment details
                  or Apple ID credentials.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">What We Do NOT Collect</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                No account, name, email address, phone number, or location data.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                No advertising networks, no IDFA / IDFV tracking, and no cross-app tracking.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                No third-party analytics SDKs and no external cloud servers receiving your practice logs.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Contact</h2>
            <p className="text-sm mb-4">
              If you have any questions about this Privacy Policy, please contact CMORE:
            </p>
            <a
              href="mailto:hunny3790@gmail.com?subject=HaruHangul%20Privacy"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-colors text-sm"
            >
              <Mail className="w-4 h-4" />
              hunny3790@gmail.com
            </a>
          </section>
        </div>
      </main>

      <footer className="border-t border-white/10 py-8 px-6">
        <div className="max-w-3xl mx-auto text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} CMORE. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
