import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function SolifeltSupport() {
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
            SoliFelt (솔리펠트) — 광고 없는 클래식 솔리테어
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">클론다이크·스파이더·프리셀 게임 규칙, 해답 보장 딜, 테이블 테마 또는 앱 내 구입 문의는 아래 메일로 보내주세요. / For questions about Klondike, Spider, FreeCell, guaranteed-solvable deals, tabletop themes, or purchases, please email us.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료와 Pro · Free and Pro</h2>
            <p className="text-gray-400">무료로 광고 없이 클론다이크(1장·3장 뽑기), 매일 해답 보장 챌린지, 무제한 되돌리기·힌트·자동 완성을 평생 즐길 수 있습니다. Pro 1회 평생 결제로 스파이더(1·2·4수트), 프리셀 클래식 및 프리미엄 테이블 테마 3종(교토 화지, 옵시디언 브라스, 스위스 코발트)이 모두 열립니다. / Free forever includes ad-free Klondike (Draw 1 & 3), daily guaranteed-solvable deals, unlimited undo, hints, and auto-finish. One-time Pro unlocks Spider (1/2/4-suit), FreeCell Classic, and 3 curated tabletop themes.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">기기 변경 또는 재설치 후 설정(Settings)이나 결제 화면의 &ldquo;구매 복원(Restore Purchases)&rdquo;을 누르면 평생 이용권이 복원됩니다. 구독이 아니며 자동 갱신되지 않습니다. / Tap Restore Purchases in Settings or on the unlock screen to restore your one-time lifetime unlock. It is not a subscription and never renews.</p>
          </section>
        </div>
      </main>
    </div>
  )
}
