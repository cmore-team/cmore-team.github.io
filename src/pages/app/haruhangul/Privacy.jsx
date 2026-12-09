import { Link } from 'react-router-dom'
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function HaruhangulPrivacy() {
  return (
    <div className="min-h-screen bg-black text-white [overflow-wrap:anywhere] [&_p]:[text-wrap:pretty]">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/70 border-b border-white/10">
        <div className="max-w-[64ch] mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex min-h-11 items-center">
            <img src={logoWhite} alt="CMORE" className="h-6" />
          </Link>
          <Link
            to="/app/haruhangul"
            className="flex min-h-11 items-center gap-2 text-[15px] text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            HaruHangul
          </Link>
        </div>
      </nav>

      <main className="max-w-[64ch] mx-auto px-6 pt-28 pb-20 text-[17px]">
        <div className="mb-4">
          <span className="inline-block px-3 py-1 text-[15px] font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">
            HaruHangul · 하루한글
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-gray-400 text-[15px] mb-12">Effective Date: December 9, 2026</p>

        <div className="space-y-10 text-gray-400 leading-relaxed">
          <p>
            CMORE (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting your privacy.
            This Privacy Policy explains how <strong className="text-white">HaruHangul (하루한글)</strong>{' '}
            handles information when you use our daily Korean Hangul practice app on iPhone, iPad, and Mac.
          </p>

          <section className="p-5 rounded-2xl border border-emerald-400/20 bg-emerald-400/5">
            <div className="flex items-center gap-2 text-emerald-300 font-semibold mb-2">
              <ShieldCheck className="w-5 h-5" />
              Learning Records Stay on Your Device
            </div>
            <p className="text-[17px] text-gray-300">
              HaruHangul does not require an app account or send your learning records to our servers.
              The app has no advertising or behavioral tracking SDK. Apple purchase notifications are
              handled separately as described below.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Information Stored Only on Your Device</h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h3 className="text-white font-medium mb-2">Learning Progress &amp; Preferences</h3>
                <p className="text-[17px]">
                  Your streaks, 40-letter mastery map, first-attempt accuracy, median response pace,
                  spaced repetition schedules, Romanization preference, appearance theme, and audio
                  settings are stored exclusively on your device using Apple&rsquo;s local{' '}
                  <code>UserDefaults</code> storage. Deleting the app removes this local data.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h3 className="text-white font-medium mb-2">Korean Audio Playback</h3>
                <p className="text-[17px]">
                  Pronunciation audio uses Apple&rsquo;s on-device speech synthesis (AVSpeechSynthesizer).
                  HaruHangul does not record your microphone or transmit audio to any external server.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h3 className="text-white font-medium mb-2">Local Daily Reminders</h3>
                <p className="text-[17px]">
                  If you opt in to daily study reminders, notifications are scheduled locally via iOS
                  UserNotifications on your device. No push notification token or server is used.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h3 className="text-white font-medium mb-2">Purchase Access on Your Device</h3>
                <p className="text-[17px]">
                  Optional Pro subscriptions (Annual, Monthly) and Lifetime purchases are processed
                  by Apple. Pro access and restoration in the app are checked through StoreKit.
                  We do not receive payment card details, bank account details, or Apple Account credentials.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Purchase and Subscription Records</h2>
            <div className="space-y-4 text-[17px]">
              <p>
                Apple sends signed purchase and subscription notifications to our purchase-record service.
                We store transaction and original transaction identifiers, the purchased product, purchase
                and expiry dates, renewal and refund status, ownership type, price, currency, and the
                App Store storefront country or region when Apple supplies them.
              </p>
              <p>
                These identifiers associate records with the same purchase or subscription. They do not
                give us your Apple Account email address. We use the records to monitor purchases,
                renewals, and refunds and to analyze purchase and refund totals. The purchase-record
                service uses Cloudflare Workers and D1.
              </p>
              <p>
                We do not use purchase records for targeted advertising or combine them with other
                companies&rsquo; data for advertising measurement. Operational notices may summarize
                a product, amount, currency, and storefront without including transaction identifiers.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Storage and Retention</h2>
            <div className="space-y-4 text-[17px]">
              <p>
                The current purchase-record system has no automatic expiry or user-facing deletion
                function for its server records. Removing HaruHangul from your device, cancelling a
                subscription, or receiving a refund does not automatically delete those records.
              </p>
              <p>
                Contact CMORE about access, correction, or deletion requests concerning these records.
                We review requests under applicable law and any accounting or legal retention obligations.
                Apple&rsquo;s own handling of App Store information is governed by Apple&rsquo;s privacy practices.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Other Information</h2>
            <ul className="space-y-3 text-[17px]">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                The app does not ask for your name, email address, phone number, or device location.
                If you contact support, we receive your email and the information you choose to provide.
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
            <p className="text-[17px] mb-4">
              If you have any questions about this Privacy Policy, please contact CMORE:
            </p>
            <a
              href="mailto:contact@cmore.dev?subject=HaruHangul%20Privacy"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-colors text-[17px]"
            >
              <Mail className="w-4 h-4" />
              contact@cmore.dev
            </a>
          </section>
        </div>
      </main>

      <footer className="border-t border-white/10 py-8 px-6">
        <div className="max-w-[64ch] mx-auto text-center text-gray-400 text-[15px]">
          &copy; {new Date().getFullYear()} CMORE. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
