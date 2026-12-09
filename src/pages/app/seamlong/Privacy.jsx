import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function SeamlongPrivacy() {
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
            이음샷 · SeamLong — 100% 온디바이스 긴 스크린샷 이어붙이기
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약 · Summary</h2>
            <p className="text-gray-400">이음샷(SeamLong)은 Apple Vision 기반 스크린샷 자동 정렬, 상태바·홈바 제거, 1px 이음새 미세 보정, PNG 및 A4 PDF 내보내기를 100% 사용자의 iPhone·iPad 기기 내부에서만 처리합니다. 스크린샷 이미지는 외부 서버로 절대 전송되지 않습니다. / SeamLong performs all screenshot alignment, status bar stripping, 1px seam refinement, and PNG/PDF export strictly on-device with zero ads, zero accounts, and zero cloud uploads.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">선택적 익명 사용 통계 · Optional Opt-In Telemetry</h2>
            <p className="text-gray-400">사용자가 설정에서 명시적으로 동의한 경우에만 개인 식별이 불가능한 기능 사용 횟수를 CMORE 자체 1차 수집 서버(telemetry.cmore.dev)로 전송할 수 있습니다. 스크린샷 이미지나 내용은 절대 포함되지 않습니다. / Anonymous feature counts may be sent to CMORE&apos;s first-party endpoint (telemetry.cmore.dev) only when explicitly enabled in Settings. Screenshots and user content are never uploaded.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">데이터 보관 및 삭제 · Retention &amp; Deletion</h2>
            <p className="text-gray-400">작업 중인 이미지와 설정은 기기 내부에만 임시 보관되며, 내보내기 완료 또는 앱 삭제 시 즉시 제거됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 · Contact</h2>
            <p className="text-gray-400">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
        </div>
      </main>
    </div>
  )
}
