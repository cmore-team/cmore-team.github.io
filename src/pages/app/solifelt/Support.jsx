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
            <p className="text-gray-400">클론다이크·스파이더·프리셀 규칙, 오늘의 해답 챌린지, 테이블 테마 또는 구매 복원에 관한 문의는 아래 메일로 보내주세요. / For questions about Klondike, Spider, FreeCell, Daily Solvable Challenges, table themes, or purchases, email us below.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료와 Pro · Free &amp; Lifetime Pro</h2>
            <p className="text-gray-400">광고 없는 해답 보장 클론다이크(1장/3장 뽑기), 오늘의 챌린지, 1탭 스마트 이동, 무제한 되돌리기, 자동 정리는 평생 무료입니다. SoliFelt Pro(평생 1회 결제 · 구독 없음)는 스파이더(1/2/4수트), 프리셀 클래식 및 아티장 테이블 테마 3종(교토 화지 라이트·옵시디언 브라스·스위스 코발트)을 해제합니다. / Zero-ad guaranteed solvable Klondike (Draw 1 &amp; 3), Daily Challenges, Undo, and Auto-Finish are free forever. One-time Pro unlocks Spider, FreeCell, and 3 curated tabletop themes.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">재설치 또는 기기 변경 후 설정이나 결제 화면의 &ldquo;구매 복원(Restore Purchases)&rdquo;을 누르면 평생 이용권이 즉시 복원됩니다. / Tap Restore Purchases in Settings or on the unlock screen anytime.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/solifelt/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
