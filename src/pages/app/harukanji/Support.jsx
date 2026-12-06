import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function HarukanjiSupport() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">サポート · Support</h1>
        <p className="text-gray-500 text-sm mb-12">施行日: 2026年12月 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">無料でできること</h2>
            <p className="text-gray-400">1・2年の漢字（240字）すべて、毎日の「きょうの10もん」、連続記録と星は、ずっと無料です。広告はありません。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">ハル漢字プラス</h2>
            <p className="text-gray-400">1回の買い切りで、自動更新はありません。3〜6年の漢字、まちがえた漢字だけの復習、保護者レポートPDF、子ども3人までの記録が使えるようになります。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">購入を復元する</h2>
            <p className="text-gray-400">ハル漢字プラスを購入したときと同じApple IDでサインインした状態で、アプリの「設定」から「購入を復元」をタップしてください。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">書き問題の答え合わせ</h2>
            <p className="text-gray-400">手書きの字は自動では採点しません。指で書いたあと「こたえを見る」をタップし、お手本とくらべて「できた」か「まちがえた」を自分で選びます。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">漢字データの出典</h2>
            <p className="text-gray-400">学年別の漢字は文部科学省「学年別漢字配当表」（2020年度）に基づいています。読みと画数は KANJIDIC2（© EDRDG, CC BY-SA 4.0）から1〜6年の1,026字を抽出・加工したものです。アプリの「設定」にも出典を表示しています。</p>
          </section>
          <section lang="en">
            <h2 className="text-xl font-semibold text-white mb-3">English</h2>
            <p className="text-gray-400">Grades 1-2 (240 kanji), the daily 10 questions, streaks and stars are free with no ads. Haru Kanji Plus is a one-time purchase that unlocks grades 3-6, missed-kanji review, the parent report PDF and up to 3 child profiles. To restore a purchase, open Settings in the app and tap Restore Purchases. Handwriting is self-checked: write, tap to reveal the answer, then mark it right or wrong. Readings and stroke counts are adapted from KANJIDIC2 (© EDRDG, CC BY-SA 4.0).</p>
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
