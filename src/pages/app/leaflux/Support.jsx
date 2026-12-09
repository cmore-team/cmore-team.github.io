import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function LeafluxSupport() {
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
            잎빛 · LeafLux — 광학 조도계 &amp; 적응형 흙체크 식물 관리
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 · Contact</h2>
            <p className="text-gray-400">실시간 카메라 조도계(Lux/FC) 보정, 적응형 흙체크 물주기 미루기, 방별 채광 구역, PDF/CSV 내보내기 또는 구매 복원에 관한 문의는 아래 이메일로 연락해 주세요. / For help with optical Lux/FC calibration, adaptive soil-check schedules, room light zones, or purchases, contact us below.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료 기능과 Pro · Free &amp; Pro Plans</h2>
            <p className="text-gray-400">실시간 광학 조도계(Lux/FC), 최대 5그루 식물 등록, 적응형 흙체크 물주기·+2일 미루기, 방별 채광 구역 2곳은 무료입니다. LeafLux Pro(월간·연간·평생 이용)를 통해 무제한 식물 및 채광 구역, 비료·분갈이 기록, 성장 케어 카드 PNG, A4 PDF/CSV 백업을 모두 이용할 수 있습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">설정 또는 Pro 화면 하단의 &lsquo;구매 복원 (Restore Purchases)&rsquo;을 누르면 기존 구독 또는 평생 이용 권한이 즉시 복원됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/leaflux/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
