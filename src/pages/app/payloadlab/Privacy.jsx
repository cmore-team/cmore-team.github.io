import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function PayloadlabPrivacy() {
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
            PayloadLab — 오프라인 JSON·JWT·정규식
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">붙여넣은 JSON 페이로드, JWT 토큰, HS256 검증 키, 정규식, Cron 표현식, 스니펫 보관함은 100% 기기 안에서만 처리됩니다. 외부 네트워크 통신·계정·서버·광고·추적 SDK가 전혀 없습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">로컬 전용 보안 설계</h2>
            <p className="text-gray-400">PayloadLab은 비행기 모드에서도 동일하게 동작하는 완전 오프라인 개발자 도구입니다. 모든 파싱, Diff 비교, CryptoKit 서명 검증은 기기 메모리 안에서만 실행되며 외부로 전송되지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제 및 개인정보 미수집</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 수집하지 않습니다. 분석 SDK·광고 SDK·크래시 리포팅 SDK를 포함하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">PayloadLab — Offline Dev Tools is strictly air-gapped and on-device. It never transmits, logs, or uploads JSON payloads, JWT tokens, secrets, regex patterns, cron expressions, or saved snippets. Zero analytics, zero ads, and zero cloud servers.</p>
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
