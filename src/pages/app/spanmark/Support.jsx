import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function SpanmarkSupport() {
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
            눈금 · SpanMark — AR 레이저 줄자 · 규격 판정 · 1:1 물리 캘리퍼스
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 · Contact</h2>
            <p className="text-gray-400">LiDAR·ARKit 정밀 길이·면적·높이·3D 박스 계측, 가구·가전 규격 대조(Fit Check), 2축 레이저 수평계, 1:1 화면 물리 캘리퍼스(85.6mm 카드 보정), 사진 기준물 후측정, 치수 주석 PNG·A4 PDF·CSV 내보내기 또는 구매 복원에 관한 문의는 아래 이메일로 연락해 주세요. / For help with ARKit/LiDAR measuring, Fit Check presets, 2-axis laser level, 1:1 physical caliper calibration, photo scale measuring, PNG/PDF/CSV exports, or purchase restoration, contact us below.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료 기능과 평생 Pro · Free &amp; Lifetime Pro</h2>
            <p className="text-gray-400">광고·구독·회원가입 없이 AR 직선·연속선·수직 높이, 0°/90° 직각 스냅, 2.5× 루페, 2축 레이저 수평계, 1:1 0.1mm 물리 캘리퍼스 및 최근 10건 공간 보관함을 평생 무료로 사용할 수 있습니다. 눈금 Pro(일회성 평생 잠금해제, 자동 갱신 없음)로 바닥·벽 면적(㎡·평), 3D 박스(W×D×H·부피·대각선 인치), 전체 규격 대조 및 사용자 목표 치수, 사진 기준물 후측정, 무제한 공간 보관함, 치수 주석 PNG·A4 실측서 PDF·CSV·JSON 백업을 이용할 수 있습니다. / AR Line/Polyline, Vertical Height, 90° Ortho Snap, 2.5× Loupe, 2-Axis Laser Level, 1:1 0.1mm Caliper, and your latest 10 room records are free forever with zero ads. SpanMark Pro is a single one-time lifetime unlock adding Floor/Wall Area, 3D Box, full Fit Check + custom targets, Photo Scale post-measurement, unlimited room vault, annotated PNG/A4 PDF/CSV exports, and JSON backup.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">도구·설정 탭 또는 Pro 화면 하단의 &lsquo;이전 구매 복원 (Restore Purchases)&rsquo;을 누르면 동일한 Apple 계정으로 구매한 평생 이용 권한이 즉시 복원됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">측정 정밀도 안내 · Measurement Accuracy Note</h2>
            <p className="text-gray-400">LiDAR 지원 기기에서는 높은 정밀도를 제공하지만, 조명·반사면·거리에 따라 AR 측정 오차가 발생할 수 있습니다. 시공·맞춤 제작 전에는 반드시 실물 줄자로 최종 치수를 확인해 주세요.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/spanmark/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
