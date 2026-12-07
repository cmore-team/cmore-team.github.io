import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function SwingframePrivacy() {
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
            SwingFrame (스윙프레임) — 골프 스윙 프레임 · 슬로모션 분석
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약 · Summary</h2>
            <p className="text-gray-400">SwingFrame은 회원가입·클라우드 업로드·광고 없이 모든 골프 스윙 영상, 드로잉 선, Apple Vision 관절 좌표를 사용자의 iPhone 내부에서만 처리·저장합니다. / SwingFrame processes all golf swing videos, drawn reference lines, and Apple Vision body-pose coordinates 100% on-device with zero sign-in, zero cloud upload, and zero ads.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">사진 보관함 접근 · Photos Library Access</h2>
            <p className="text-gray-400">사용자가 직접 선택한 스윙 영상만 사진 보관함에서 불러오며, 내보낸 PNG 주석 이미지나 슬로모션 MP4를 저장할 때만 사진 추가 권한을 사용합니다. 영상이나 신체 좌표는 외부 서버로 절대 전송되지 않습니다. / Only videos you explicitly select from Photos are imported locally. Exported annotated images or slow-mo clips are saved only at your request and never leave your iPhone.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">선택적 익명 사용 통계 · Optional Opt-In Telemetry</h2>
            <p className="text-gray-400">사용자가 설정에서 명시적으로 동의한 경우에만 CMORE 자체 1차 수집 서버(telemetry.cmore.dev)로 개인 식별이 불가능한 기능 이용 퍼널 이벤트(ProductInteraction, PurchaseHistory, 익명 DeviceID)를 전송할 수 있습니다. 영상·사진·관절 좌표는 절대 포함되지 않으며, 설정에서 언제든 끌 수 있습니다. / Only if you explicitly opt in within Settings, anonymous funnel events may be sent to telemetry.cmore.dev—never linked to your identity, never used for tracking, and never containing videos, drawings, or pose landmarks.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 · Contact</h2>
            <p className="text-gray-400">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
            <p className="text-gray-400 mt-2"><Link className="text-white underline" to="/app/swingframe/support">고객 지원 페이지 보기 · View Support Page</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
