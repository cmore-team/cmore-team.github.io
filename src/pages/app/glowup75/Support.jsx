import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function Glowup75Support() {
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
            Glow Up 75 (글로업 75) — 남자 자기관리 루틴
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">매일 체크, 연속 기록, 75일 진행판, 주간 리포트, 루틴 가이드 또는 구독에 관한 문의는 아래 메일로 보내주세요. / For questions about daily checks, streaks, the 75-day board, weekly reports, routine guides, or your subscription, please email us.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">점수와 연속 기록 · Score and Streak</h2>
            <p className="text-gray-400">점수는 외모 평가가 아니라 실천률입니다. 오늘, 영역별, 75일 전체에서 체크한 습관의 비율을 보여 줍니다. 8개 영역 중 6개 이상을 체크하면 연속 기록이 이어집니다. / Your score is your completion rate, never an appearance rating. Check 6 of 8 areas to keep your streak going.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구독과 해지 · Subscription</h2>
            <p className="text-gray-400">Glow Up 75 Pro는 3일 무료 체험이 있는 주간 자동 갱신 구독입니다. 체험이나 한 주가 끝나기 24시간 전까지 iPhone 설정 &gt; 내 이름 &gt; 구독에서 해지하지 않으면 매주 갱신됩니다. 구독이 끝나도 매일 기록과 무료 기능은 그대로 남습니다. / Pro is a weekly auto-renewing subscription with a 3-day free trial. Cancel at least 24 hours before the period ends in Settings &gt; your name &gt; Subscriptions. Your records stay when Pro ends.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">기기 변경 또는 재설치 후 설정(Settings)이나 결제 화면의 &ldquo;구매 복원(Restore Purchases)&rdquo;을 누르면 구독이 다시 적용됩니다. / After reinstalling or switching devices, tap Restore Purchases in Settings or on the purchase screen.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">기록 옮기기 · Moving to a New iPhone</h2>
            <p className="text-gray-400">기록은 서버로 보내지 않습니다. iPhone 기기 백업에서 새 기기를 복원하면 기록도 함께 옮겨집니다. 백업 없이 앱을 삭제하면 기록은 복구할 수 없습니다. / Your records move with an iPhone device backup; deleting the app without a backup erases them.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">안전 안내 · Safety</h2>
            <p className="text-gray-400">모든 루틴은 일상 습관이며 의학적 조언이 아닙니다. 아프면 건너뛰고, 피부·머리·건강 고민은 전문가와 상담하세요. / Routines are everyday habits, not medical advice. See a professional for skin, hair or health concerns.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/glowup75/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
