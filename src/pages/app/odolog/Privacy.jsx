import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function OdologPrivacy() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약 · Summary</h2>
            <p className="text-gray-400">OdoLog는 회원가입·계정·광고·외부 서버 저장 없이 모든 주행 경로, 위치 좌표, 차량 정보, 운행기록부(국세청·IRS)를 사용자의 iPhone 내부에만 저장합니다. / OdoLog requires no account and stores all GPS routes, vehicles, mileage logs, and tax exports strictly on your iPhone with zero cloud uploads and zero ads.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">위치 및 동작 권한 · Location &amp; Motion Permissions</h2>
            <p className="text-gray-400">실시간 주행 기록 및 선택적 자동 주행 감지(CoreLocation · CoreMotion)를 켜면 주행 거리와 경로를 기기 안에서만 계산합니다. 위치 좌표, 주소, 차량번호, 운행 금액은 외부 서버로 절대 전송되지 않습니다. / Location and Motion permissions are used solely on-device to measure trip distance and detect drives when enabled. Coordinates, addresses, and vehicle details never leave your device.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">선택적 익명 사용 통계 · Optional Opt-In Telemetry</h2>
            <p className="text-gray-400">사용자가 설정에서 명시적으로 동의한 경우에만 CMORE 자체 1차 수집 서버(telemetry.cmore.dev)로 개인 식별이 불가능한 앱 실행·결제 퍼널 이벤트(ProductInteraction, PurchaseHistory, 익명 DeviceID)를 전송할 수 있습니다. 추적(Tracking)이나 제3자 광고 공유는 일절 없으며, 설정 화면에서 언제든 끌 수 있습니다. / Only if you explicitly opt in within Settings, OdoLog sends anonymous first-party funnel events (app interaction, purchase events, anonymous device ID) to telemetry.cmore.dev—never linked to your identity, never used for tracking, and never containing trip or location data.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">데이터 보관 및 삭제 · Retention &amp; Deletion</h2>
            <p className="text-gray-400">모든 기록은 앱 내 로컬 저장소에 보관되며, 앱 내에서 개별 주행을 삭제하거나 앱을 삭제하면 기기에서 즉시 제거됩니다. / All mileage records stay locally on your iPhone and are removed immediately when deleted inside the app or upon uninstall.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 · Contact</h2>
            <p className="text-gray-400">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
            <p className="text-gray-400 mt-2"><Link className="text-white underline" to="/app/odolog/support">고객 지원 페이지 보기 · View Support Page</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
