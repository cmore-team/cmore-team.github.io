import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function TodaklogSupport() {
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
            TodakLog (토닥로그) — 수유·수면·기저귀 원탭 기록
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">수유·수면·기저귀 기록, 타이머, 7일 그래프, 깨시 참고 시간, PDF·CSV 내보내기, 백업·복원 또는 앱 내 구입에 관한 문의는 아래 메일로 보내주세요. / For questions about logging, timers, charts, wake-window references, PDF/CSV export, backup and restore, or purchases, please email us.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">기록 옮기기 · Backup</h2>
            <p className="text-gray-400">기록은 서버로 보내지 않습니다. iPhone 기기 백업에서 새 기기를 복원하면 기록도 함께 옮겨지고, Pro의 JSON 백업 파일로 직접 옮길 수도 있습니다. 둘 다 없이 앱을 삭제하면 기록은 복구할 수 없습니다. / Records move with an iPhone device backup or a Pro JSON backup; deleting the app without either erases them.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">기기 변경 또는 재설치 후 설정(Settings)의 &ldquo;구매 복원(Restore Purchases)&rdquo;을 누르면 평생 이용권이 복원됩니다. / After reinstalling or switching devices, tap Restore Purchases in Settings to restore the lifetime unlock.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">의료 안내 · Medical Notice</h2>
            <p className="text-gray-400">TodakLog는 보호자가 직접 기록하는 도구이며 진단이나 의학적 조언을 하지 않습니다. 깨시 참고 시간은 월령별 일반 범위입니다. 아기 건강은 소아과와 상담하세요. / TodakLog is a record-keeping tool, not medical advice.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/todaklog/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
