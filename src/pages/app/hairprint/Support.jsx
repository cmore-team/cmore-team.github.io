import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function HairprintSupport() {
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
            Hairprint (모발 타입 테스트) — 얼굴형 헤어컷 추천
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">모발 타입 퀴즈, 정면 사진 분석, 리포트, 30일 루틴 카드 또는 구독에 관한 문의는 아래 메일로 보내주세요. / For questions about the hair type quiz, photo analysis, your report, the 30-day routine card, or your subscription, please email us.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">사진 분석 팁 · Photo Tips</h2>
            <p className="text-gray-400">사진은 선택입니다. 넣는다면 정면을 보고, 얼굴 양쪽에 빛이 고르게 닿는 사진이 가장 잘 읽힙니다. 사진으로 확실하지 않은 항목은 짐작하지 않고 버튼 질문 하나로 다시 물어봅니다. 사진은 iPhone 안에서만 분석하고 저장하지 않습니다. / The photo is optional. A front-facing photo with even light works best; anything unclear becomes one extra button question. The photo is analyzed only on your iPhone and never saved.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">리포트 안내 · About the Report</h2>
            <p className="text-gray-400">리포트는 일반적인 관리 팁이며 의료 조언이 아닙니다. 두피·피부 고민이 계속되면 전문가와 상담하세요. / The report gives general grooming tips and is not medical advice.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구독과 해지 · Subscription</h2>
            <p className="text-gray-400">Hairprint Pro는 3일 무료 체험이 있는 주간 자동 갱신 구독입니다. 기간 종료 24시간 전까지 iPhone 설정 &gt; 내 이름 &gt; 구독에서 자동 갱신을 끄지 않으면 매주 갱신됩니다. 구독이 끝나면 무료 리포트로 돌아가고 답한 내용은 그대로 남습니다. / Hairprint Pro is a weekly auto-renewing subscription with a 3-day free trial. Turn off auto-renew at least 24 hours before the period ends in Settings &gt; your name &gt; Subscriptions. Your answers stay when Pro ends.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">기기 변경 또는 재설치 후 결제 화면이나 설정(오른쪽 위 톱니바퀴)의 &ldquo;구매 복원(Restore Purchases)&rdquo;을 누르면 구독이 다시 적용됩니다. / After reinstalling or switching devices, tap Restore Purchases on the purchase screen or in Settings (gear icon).</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/hairprint/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
