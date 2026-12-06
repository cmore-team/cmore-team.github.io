import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function HarukanjiPrivacy() {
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
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20" lang="ja">
        <div className="mb-4">
          <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">
            ハル漢字 - 毎日の漢字ドリル
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">プライバシーポリシー · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">施行日: 2026年12月 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">概要</h2>
            <p className="text-gray-400">ハル漢字は個人データを収集しません。アカウント、広告、分析ツール、第三者のトラッキングSDKはなく、サーバーには何も送信しません。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">学習記録はこの端末だけに保存</h2>
            <p className="text-gray-400">子どもの名前、解答、連続記録、星、まちがえた漢字の記録は、この端末のアプリ内にだけ保存されます。開発者が見ることはできません。有効にしている端末のバックアップ（iCloudバックアップなど）に含まれることがあり、アプリを削除するとこれらのデータも削除されます。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">保護者レポート</h2>
            <p className="text-gray-400">保護者レポートPDFは端末内で作成されます。共有シートで送り先を選んだときだけ、端末の外に出ます。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">お子さまについて</h2>
            <p className="text-gray-400">このアプリは小学生が保護者と一緒に使うことを想定しています。お子さまの個人情報を収集・利用・開示することはありません。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">購入</h2>
            <p className="text-gray-400">ハル漢字プラスの購入はAppleがApp Storeで処理します。開発者が支払い情報やApple IDを受け取ることはありません。</p>
          </section>
          <section lang="en">
            <h2 className="text-xl font-semibold text-white mb-3">English summary</h2>
            <p className="text-gray-400">Haru Kanji collects no personal data. There are no accounts, ads, analytics or third-party tracking SDKs, and nothing is sent to a server. Child names, answers, streaks, stars and missed-kanji history stay only on this device. The parent report PDF leaves the device only when you choose a destination in the share sheet. Purchases are processed by Apple; the developer never receives payment details or your Apple ID.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">お問い合わせ · Contact</h2>
            <p className="text-gray-400"><a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
        </div>
      </main>
    </div>
  )
}
