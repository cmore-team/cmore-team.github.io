import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function BalanceliftSupport() {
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
            BalanceLift: Posture Check
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Support · 支持 · 支援 · सहायता</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Contact</h2>
            <p className="text-gray-400 mt-3">Questions about movement tests, your weekly plan, posture scans, iCloud backup, or subscriptions? Email us and we will reply as soon as we can. / 如有问题请发送邮件。/ 如有問題請來信。/ सवालों के लिए हमें ईमेल करें।</p>
            <p className="text-gray-400 mt-3">Email: <a className="text-white underline" href="mailto:ckanywhere723@gmail.com">ckanywhere723@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Restore purchases</h2>
            <p className="text-gray-400 mt-3">After reinstalling or switching devices, open Settings in the app and tap “Restore Purchases” while signed in to the same Apple Account.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Manage or cancel your subscription</h2>
            <p className="text-gray-400 mt-3">Open iOS Settings → your name → Subscriptions → BalanceLift. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Your data</h2>
            <p className="text-gray-400 mt-3">Your data stays on your device and, if iCloud is on, in your private iCloud backup. If iCloud is off, deleting the app or changing devices can erase your history and photos.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy</h2>
            <p className="text-gray-400 mt-3"><Link className="text-white underline" to="/app/balancelift/privacy">Read the privacy policy →</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
