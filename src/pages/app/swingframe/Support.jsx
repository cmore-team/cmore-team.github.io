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
            SwingFrame (스윙프레임) — 온디바이스 골프 스윙 분석기
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">고속(120/240fps) 스윙 영상 불러오기, 프레임 조그, 스윙 플레인 드로잉, 듀얼 비교 또는 앱 내 구입 문의는 아래 메일로 보내주세요. / For questions about 120/240fps video import, frame jogging, swing plane overlays, dual swing comparison, or purchases, please email us.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료와 Pro · Free and Pro</h2>
            <p className="text-gray-400">무료로 사진 보관함에서 무제한 스윙 영상을 불러와 0.125x~1.0x 슬로모션, 1프레임 버니어 조그, 스윙 플레인·머리 고정 원·각도기 드로잉, 템포 측정과 클럽별 보관을 평생 사용할 수 있습니다. Pro 1회 평생 결제로 임팩트 0F 동기화 듀얼 스윙 비교, 온디바이스 Apple Vision 관절·척추각 오버레이, HD 주석 PNG 및 슬로모션 MP4 내보내기가 해제됩니다. / Free forever covers unlimited video imports, slow-motion, 1-frame Vernier jog, optical drawing tools, and tempo ratios. One-time Pro unlocks impact-synced dual comparison, on-device Apple Vision pose geometry overlay, and HD PNG/MP4 exports.</p>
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
