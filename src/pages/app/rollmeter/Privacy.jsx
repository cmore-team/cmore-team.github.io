import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function RollmeterPrivacy() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">プライバシーポリシー · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">施行日: 2026年12月 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">概要 · Summary</h2>
            <p className="text-gray-400">フィルム手帖（RollMeter）はカメラの露出センサーからリアルタイムにEVを計測しますが、映像や写真は一切保存・外部送信されません。装填したフィルム記録・コマ別EXIF・メモはすべてお使いのiPhone内にのみ保存されます。 / RollMeter reads camera sensor exposure strictly on-device for live EV metering without recording or uploading camera frames. All film rolls and frame logs stay 100% on your iPhone.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">選択的な匿名統計 · Optional Opt-In Telemetry</h2>
            <p className="text-gray-400">設定で明示的に同意された場合のみ、個人を特定できない機能利用回数をCMORE自社サーバー（telemetry.cmore.dev）へ送信することがあります。カメラ映像や撮影メモは一切含まれません。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">データ保管と削除 · Retention &amp; Deletion</h2>
            <p className="text-gray-400">記録データは端末内にのみ保管され、アプリの削除により直ちに消去されます。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">お問い合わせ · Contact</h2>
            <p className="text-gray-400">メール: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
        </div>
      </main>
    </div>
  )
}
