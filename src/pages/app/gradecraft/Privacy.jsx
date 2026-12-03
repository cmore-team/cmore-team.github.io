import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function GradecraftPrivacy() {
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
            GradeCraft (학점계산) — 8개국 GPA·기말고사 목표점수 계산기
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">입력한 학기별 수강 과목, 8개국 학점 체계(4.5·4.3·4.0 등) GPA 계산 결과, 기말고사 목표 점수 역산, 재수강 시뮬레이션, 학업 계획 PDF·CSV 내보내기 및 선택적 온디바이스 Apple Intelligence 학업 요약은 모두 기기 안에서만 처리·저장됩니다. 계정과 클라우드 서버가 없으며 외부로 전송하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">오프라인 처리 및 온디바이스 AI</h2>
            <p className="text-gray-400">모든 8개국 GPA 환산, 가중 평가 기반 기말고사 필요 점수 역산, 재수강 학점 변동 시뮬레이션 및 PDF·CSV 학업 계획서 내보내기는 100% 오프라인으로 동작합니다. 지원 기기(iOS 26+)에서 제공되는 선택적 Apple Intelligence 학업 요약 역시 100% 기기 내부에서 처리됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제 및 개인정보 미수집</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 수집하지 않습니다. 분석·광고·크래시 리포팅 SDK를 포함하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">GradeCraft does not collect, track, or upload any personal data, course grades, GPA records, or academic plans. There are no accounts and zero cloud uploads. All 8-country GPA conversions, final exam score calculations, retake simulations, academic plan PDF/CSV exports, and optional on-device Apple Intelligence (iOS 26+) run strictly offline on your device.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 · Contact</h2>
            <p className="text-gray-400"><a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
        </div>
      </main>
    </div>
  )
}
