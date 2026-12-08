import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function RollmeterSupport() {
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
            フィルム手帖 (RollMeter) — アナログ露出計・36枚EXIF手帖
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">サポート · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">お問い合わせ · Contact</h2>
            <p className="text-gray-400">スポット露出計、EVキャリブレーション補正、フィルムロール記録、コンタクトシート出力や購入復元に関するご質問は下記メールまでご連絡ください。 / For questions about spot metering, EV calibration, film rolls, contact sheet PNG export, or purchases, contact us below.</p>
            <p className="text-gray-400 mt-3">メール: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">無料プランとPro · Free &amp; Pro Plans</h2>
            <p className="text-gray-400">リアルタイム露出計・露出ロック・2本までのフィルム記録（各36コマ）は無料でご利用いただけます。Pro（月額・年額・買い切り）で無制限のフィルム管理、±3.0 EVキャリブレーション、相反則不軌補正、コンタクトシートPNG出力が解除されます。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">購入を復元 · Restore Purchases</h2>
            <p className="text-gray-400">設定またはPro画面の「購入を復元 (Restore Purchases)」をタップすると、ご契約中のプランまたは買い切り権限が即座に復元されます。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">プライバシーポリシー · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/rollmeter/privacy">プライバシーポリシーを見る · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
