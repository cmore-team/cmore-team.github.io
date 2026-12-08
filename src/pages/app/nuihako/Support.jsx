import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function NuihakoSupport() {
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
            ぬい箱 (NuiHako) — 推しぬい飾り棚 · 自動切り抜きコレクション
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">サポート · 고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">お問い合わせ · Contact</h2>
            <p className="text-gray-400">自動切り抜き、飾り棚テーマ（檜の棚・アクリル棚・翠の間）、ダブり防止チェック、JSONバックアップ、購入復元に関するご質問は下記メールまでご連絡ください。 / For support with Vision auto-cutout, shelf themes, duplicate checks, JSON backups, or purchases, email us below.</p>
            <p className="text-gray-400 mt-3">Email: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">無料機能とProプラン · Free &amp; Pro Plans</h2>
            <p className="text-gray-400">檜の飾り棚1つ（15体まで）・Apple Vision自動切り抜き・ダブり防止チェック・ぬい活メモはずっと無料です。ぬい箱 Pro（月額・年額・買い切りから選択）で棚・登録数の無制限化、アクリル/翠の間テーマ、高解像度「飾り棚カード」PNG書き出しおよびJSONバックアップを解放できます。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">購入の復元 · Restore Purchases</h2>
            <p className="text-gray-400">機種変更や再インストール後は、設定またはPro画面の「購入を復元 (Restore Purchases)」をタップするとすぐにご利用いただけます。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">プライバシーポリシー · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/nuihako/privacy">プライバシーポリシーを見る · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
