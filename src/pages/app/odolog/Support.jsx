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
            OdoLog (주행일지) — 업무용 차량 운행기록부·IRS 마일리지
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">주행 자동 감지, 국세청 별지 제17호서식·IRS 마일리지 PDF/CSV 내보내기, 차량 관리 또는 앱 내 구입 문의는 아래 메일로 보내주세요. / For questions about drive detection, Korean NTS Form 17 or US IRS mileage PDF/CSV exports, or purchases, please email us.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료와 Pro · Free and Pro</h2>
            <p className="text-gray-400">무료로 주행 자동 감지·수동 입력·업무/개인 분류 및 월별 공제 추이를 이용할 수 있습니다. Pro 1회 평생 결제로 국세청 별지 제17호서식 PDF/CSV, US IRS 마일리지 CSV/PDF, 다중 차량 관리 및 로컬 JSON 백업을 무제한 사용할 수 있습니다. / Free includes drive logging, classification, and deduction tracking. A one-time Pro lifetime unlock enables unlimited NTS/IRS PDF & CSV exports, multi-vehicle logs, and local JSON backup.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">위치 권한 안내 · Location Permission</h2>
            <p className="text-gray-400">자동 주행 감지를 켠 경우에만 기기 내에서 이동 거리를 계산하며, 위치 좌표는 개발자 서버로 전송되지 않습니다. 수동 주행 입력만 사용한다면 위치 권한 없이도 모든 기록 기능을 쓸 수 있습니다. / Location is used strictly on-device when automatic drive tracking is enabled and is never uploaded to any server. Manual trip logging works without location access.</p>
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
