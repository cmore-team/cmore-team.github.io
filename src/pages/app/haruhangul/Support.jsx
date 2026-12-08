import { Link } from 'react-router-dom'
import { ArrowLeft, Mail, RotateCcw, Bell, Volume2, ShieldCheck } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function HaruhangulSupport() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Support</h1>
        <p className="text-gray-500 text-sm mb-12">
          Help for HaruHangul, CMORE&rsquo;s daily 90-second Korean Hangul training app.
        </p>

        <section className="p-6 rounded-2xl border border-white/10 bg-white/5 mb-12">
          <Mail className="w-7 h-7 text-[#FF5636] mb-4" />
          <h2 className="text-xl font-semibold text-white mb-3">Contact</h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            For bugs, subscription restore help, pronunciation feedback, or general questions, email CMORE.
          </p>
          <a
            href="mailto:hunny3790@gmail.com?subject=HaruHangul%20Support"
            className="inline-flex items-center gap-2 px-5 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-colors"
          >
            <Mail className="w-4 h-4" />
            hunny3790@gmail.com
          </a>
        </section>

        <div className="space-y-10 text-gray-400 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Common Help Topics</h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <RotateCcw className="w-5 h-5 text-[#2DD4BF] mb-3" />
                <h3 className="text-white font-medium mb-2">Restore Pro Purchases</h3>
                <p className="text-sm">
                  Open Settings or the HaruHangul Pro screen and tap Restore Purchases. Subscriptions
                  (Annual / Monthly) and Lifetime purchases are tied to your Apple Account.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <Volume2 className="w-5 h-5 text-[#2DD4BF] mb-3" />
                <h3 className="text-white font-medium mb-2">Enhanced Korean Voice Quality</h3>
                <p className="text-sm">
                  HaruHangul plays Korean pronunciation 100% on-device. For even crisper voices, you can
                  download Apple&rsquo;s Enhanced Korean voice under iOS Settings &gt; Accessibility &gt;
                  Spoken Content &gt; Voices &gt; Korean.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <Bell className="w-5 h-5 text-[#2DD4BF] mb-3" />
                <h3 className="text-white font-medium mb-2">Daily Reminders</h3>
                <p className="text-sm">
                  If reminders do not arrive, open iOS Settings &gt; Notifications and confirm that
                  notifications are allowed for HaruHangul.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <ShieldCheck className="w-5 h-5 text-[#2DD4BF] mb-3" />
                <h3 className="text-white font-medium mb-2">Privacy</h3>
                <p className="text-sm">
                  HaruHangul requires no account and stores all streaks and mastery data locally on your
                  device. Read the full Privacy Policy for details.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Useful Links</h2>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/app/haruhangul"
                className="px-4 py-2 rounded-full border border-white/10 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                HaruHangul overview
              </Link>
              <Link
                to="/app/haruhangul/privacy"
                className="px-4 py-2 rounded-full border border-white/10 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                Privacy Policy
              </Link>
            </div>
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
