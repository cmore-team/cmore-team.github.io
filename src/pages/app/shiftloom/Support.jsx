import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function ShiftloomSupport() {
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
            시프트룸 (ShiftLoom) — 광고 없는 교대근무 달력·무료 위젯
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support · サポート</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">교대근무 패턴 설정, 홈·잠금화면 무료 위젯 추가, 배우자/동료 같이 쉬는 날 비교, PDF·iCalendar(.ics) 내보내기 또는 앱 내 구입 복원에 관한 문의는 아래 메일로 보내주세요. / For shift pattern setup, free Home &amp; Lock Screen widgets, shared day-off matching, PDF/.ics exports, or purchase inquiries, please email us below.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료 위젯 설정 · Free Widgets</h2>
            <p className="text-gray-400">홈 화면이나 잠금 화면을 길게 눌러 &ldquo;+&rdquo; 버튼에서 ShiftLoom 위젯을 추가한 뒤, &ldquo;위젯 편집&rdquo;에서 교대 패턴·근무조·기준일을 선택하세요. 모든 위젯 크기는 무료로 제공됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">기기 변경 또는 재설치 후 앱 내 설정(Settings) 화면의 &ldquo;이전 구매 복원(Restore Purchases)&rdquo; 버튼을 누르면 기존 평생 이용권이 즉시 복원됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/shiftloom/privacy">개인정보 처리방침 보기 →</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
