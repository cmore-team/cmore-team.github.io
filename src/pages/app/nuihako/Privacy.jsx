import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function NuihakoPrivacy() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">プライバシーポリシー · 개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">施行日: 2026年12月 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">概要 · Summary</h2>
            <p className="text-gray-400">「ぬい箱 (NuiHako)」は会員登録・ログイン・広告・外部サーバーへの写真アップロードを一切行いません。Apple Visionによる自動切り抜き画像、飾り棚データ、おでかけ記録、推し活家計簿はすべてお使いのiPhone内にのみ保存されます。 / NuiHako requires no account and stores all user photos, Vision cutouts, display shelves, outing logs, and spending records strictly on your iPhone with zero cloud uploads and zero ads.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">写真ライブラリへのアクセス · Photo Library</h2>
            <p className="text-gray-400">選択した写真のみを端末内のApple Visionで切り抜いてローカル保存します。写真データが外部へ送信されることはありません。 / Only photos you explicitly select are processed on-device via Apple Vision; images never leave your device.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">任意の匿名利用統計 · Optional Opt-In Telemetry</h2>
            <p className="text-gray-400">設定で明示的に同意した場合のみ、個人を特定しない機能利用回数等を自社サーバー(telemetry.cmore.dev)へ送信する場合があります。写真・メモ・購入金額は一切含まれず、設定からいつでもオフにできます。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">お問い合わせ · Contact</h2>
            <p className="text-gray-400">Email: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
        </div>
      </main>
    </div>
  )
}
