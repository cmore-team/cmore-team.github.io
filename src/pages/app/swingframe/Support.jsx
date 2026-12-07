import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function SwingframeSupport() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">240fps 슬로모션 불러오기, 1프레임 버니어 조그, 임팩트 동기 비교, 내보내기 또는 앱 내 구입 문의는 아래 메일로 보내주세요. / For questions about slow-mo import, Vernier 1-frame jogging, impact-synced comparison, export, or purchases, please email us.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료와 Pro · Free &amp; Lifetime Pro</h2>
            <p className="text-gray-400">사진 보관함 무제한 불러오기, 0.125x~1.0x 슬로모션, 1프레임 버니어 조그, 플레인/원/각도기/자유선 드로잉 및 구간 북마크는 평생 무료입니다. SwingFrame Pro(평생 1회 결제 · 구독 없음)는 임팩트 0F 동기 나란히 비교, Apple Vision 온디바이스 관절 기하 오버레이, PNG 프레임·비교 이미지 및 슬로모션 MP4 내보내기를 해제합니다. / Unlimited Photos import, slow motion, 1-frame Vernier jog, drawing tools, and phase bookmarks are free forever. One-time Pro unlocks impact-synced comparison, Apple Vision pose geometry overlay, and HD export.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">재설치 또는 기기 변경 후 설정이나 결제 화면의 &ldquo;구매 복원(Restore Purchases)&rdquo;을 누르면 평생 이용권이 복원됩니다. / Tap Restore Purchases in Settings or on the unlock screen anytime.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/swingframe/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
