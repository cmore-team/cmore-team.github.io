import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function SolifeltPrivacy() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약 · Summary</h2>
            <p className="text-gray-400">SoliFelt는 광고 SDK, 외부 추적기, 회원가입 없이 100% 오프라인으로 동작합니다. 모든 게임 진행과 승리 통계는 사용자의 iPhone에만 보관됩니다. / SoliFelt includes zero ad SDKs, zero third-party trackers, and no sign-in. All card deals, settings, and win statistics stay strictly on your iPhone.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">선택적 익명 사용 통계 · Optional Opt-In Telemetry</h2>
            <p className="text-gray-400">사용자가 설정에서 명시적으로 동의한 경우에만 CMORE 자체 1차 수집 서버(telemetry.cmore.dev)로 개인 식별이 불가능한 앱 실행·결제 퍼널 이벤트(ProductInteraction, PurchaseHistory, 익명 DeviceID)를 전송할 수 있습니다. 추적(Tracking)이나 광고 공유는 전혀 없으며, 설정 화면에서 언제든 끌 수 있습니다. / Only if you explicitly opt in within Settings, anonymous first-party funnel events may be sent to telemetry.cmore.dev—never linked to your identity and never used for ad tracking.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 · Contact</h2>
            <p className="text-gray-400">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
            <p className="text-gray-400 mt-2"><Link className="text-white underline" to="/app/solifelt/support">고객 지원 페이지 보기 · View Support Page</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
