import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function OdologSupport() {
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
            OdoLog (주행일지) — 업무 주행 자동 기록 · 운행기록부
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">자동 주행 감지, 국세청 별지 제17호서식·IRS 내보내기, 다중 차량 관리 또는 구매 복원에 관한 문의는 아래 메일로 보내주세요. / For questions about automatic drive detection, NTS/IRS tax exports, multi-vehicle tracking, or purchases, email us below.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료와 Pro · Free &amp; Lifetime Pro</h2>
            <p className="text-gray-400">무제한 수동/GPS 주행 기록, 자동 주행 감지, 1탭 업무/개인 분류, 연간 공제 예상액 집계는 평생 무료입니다. OdoLog Pro는 평생 1회 결제로 국세청 별지 제17호서식 PDF/CSV, IRS 표준 마일리지 CSV/PDF, 다중 차량, 사용자 공제 단가 및 JSON 전체 백업/복원을 해제합니다. 구독이 아니며 자동 갱신되지 않습니다. / Unlimited logging, automatic drive detection, 1-tap classification, and live deduction estimates are free forever. One-time Pro unlocks NTS/IRS PDF &amp; CSV exports, unlimited vehicles, custom rates, and JSON backup.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">기기 변경 또는 재설치 후 설정 또는 결제 화면의 &ldquo;구매 복원(Restore Purchases)&rdquo;을 누르면 평생 이용권이 즉시 복원됩니다. / Tap Restore Purchases in Settings or on the unlock screen after reinstalling or changing devices.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/odolog/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
