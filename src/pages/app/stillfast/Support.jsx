import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function StillfastSupport() {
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
            비움 · StillFast — 간헐적 단식 타이머 &amp; 체중 기록
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 · Contact</h2>
            <p className="text-gray-400">단식 타이머(16:8·14:10·18:6·20:4·사용자 맞춤), 잠금화면·Dynamic Island 실시간 현황(Live Activity), 홈·잠금화면 위젯, Apple 건강 체중 연동, PDF/CSV 내보내기 또는 구매 복원에 관한 문의는 아래 이메일로 연락해 주세요. / For help with fasting schedules, Live Activity, home/lock screen widgets, Apple Health weight sync, PDF/CSV export, or purchase restoration, contact us below.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료 기능과 평생 Pro · Free &amp; Lifetime Pro</h2>
            <p className="text-gray-400">광고와 회원가입 없이 16:8·14:10·18:6·20:4 프리셋 타이머, 시작 시각 소급 수정, 일일 수분 기록, 최근 7일 단식·체중 기록 및 Apple 건강 체중 양방향 연동의 기본 흐름을 무료로 사용할 수 있습니다. 비움 Pro(일회성 평생 잠금 해제, 구독 없음)로 잠금화면·Dynamic Island 실시간 현황, 홈·잠금화면 위젯, 사용자 맞춤 단식 시간, 전체 기간 캘린더·체중 추이 및 PDF/CSV 내보내기를 이용할 수 있습니다. / Core presets (16:8, 14:10, 18:6, 20:4), retroactive start-time editing, hydration logging, and 7-day history are free with zero ads and zero accounts. StillFast Pro is a single one-time lifetime unlock (no subscription) adding Live Activity, widgets, custom schedules, full-history trends, and PDF/CSV export.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">설정 또는 Pro 화면 하단의 &lsquo;구매 복원 (Restore Purchases)&rsquo;을 누르면 동일한 Apple 계정으로 구매한 평생 이용 권한이 즉시 복원됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">비의료 안내 · Non-Medical Disclaimer</h2>
            <p className="text-gray-400">비움(StillFast)은 개인의 식사 시간 간격과 체중 변화를 기록하는 생활 습관 도구이며, 의학적 조언·진단·치료를 제공하지 않습니다. 건강 상태에 따라 단식 전 전문가와 상의하세요.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/stillfast/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
