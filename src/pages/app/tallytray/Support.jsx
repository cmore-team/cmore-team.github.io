import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function TallytraySupport() {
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
            알셈 · TallyTray — 온디바이스 알약·소형물품 개수 세기 카메라
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 · Contact</h2>
            <p className="text-gray-400">온디바이스 자동 계수(원형 알약·캡슐·소형 부품), 1탭 번호 핀 보정, 목표 수량 대조, 다중 트레이 합산, 증빙 PNG·A4 PDF·CSV 내보내기 또는 구매 복원에 관한 문의는 아래 이메일로 연락해 주세요. / For help with on-device counting presets, tap-to-correct pins, target checks, multi-tray batch tally, PNG/PDF/CSV exports, or purchase restoration, contact us below.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료 기능과 평생 Pro · Free &amp; Lifetime Pro</h2>
            <p className="text-gray-400">광고와 회원가입 없이 카메라·사진 자동 계수, 1탭 핀 추가/삭제·확대·실행 취소, 분리 감도 조절, 목표 수량 대조 및 최근 10건 검수 기록을 평생 무료로 사용할 수 있습니다. 알셈 Pro(일회성 평생 잠금 해제, 구독 없음)로 다중 트레이 합산 카운트, 번호 핀 증빙 PNG·A4 PDF·CSV 내보내기, 무제한 기록 아카이브, 맞춤 물품 프리셋, 활성 구역(ROI) 마스킹, JSON 전체 백업·복원을 이용할 수 있습니다. / Unlimited camera/photo counting, 1-tap pin correction, target checks, and your latest 10 logs are free forever with zero ads and zero accounts. TallyTray Pro is a single one-time lifetime unlock (no subscription) adding multi-tray batch tally, annotated PNG/A4 PDF/CSV exports, unlimited history, custom presets, active ROI framing, and JSON backup/restore.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">설정 또는 Pro 화면 하단의 &lsquo;구매 복원 (Restore Purchases)&rsquo;을 누르면 동일한 Apple 계정으로 구매한 평생 이용 권한이 즉시 복원됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">시각적 계수 보조 안내 · Visual Counting Aid Notice</h2>
            <p className="text-gray-400">알셈(TallyTray)은 시각적 개수 세기를 돕는 보조 도구이며 의료기기나 약품 판별·처방 기능이 아닙니다. 최종 수량은 반드시 화면의 번호 핀으로 직접 확인해 주세요.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/tallytray/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
