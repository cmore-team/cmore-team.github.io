import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function AtmogaugePrivacy() {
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
            AtmoGauge (기압체감) — 로컬 기압계·기압 변화 체감 기록
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">기기 기압 센서 측정값, 기압 변화 추이, 개인 체감·컨디션 기록, 내보내기 데이터 및 선택적 온디바이스 Apple Intelligence 요약은 모두 기기 안에서만 처리·저장됩니다. 계정과 클라우드 서버가 없으며 위치 정보나 건강 데이터가 외부로 전송되지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">동작 및 기압 센서(CMAltimeter) 및 오프라인 처리</h2>
            <p className="text-gray-400">동작 및 기압계(Motion &amp; Barometer / CMAltimeter) 센서 접근 권한은 선택 사항이며 오직 기기 내부에서 현재 로컬 대기압과 기압 변화를 측정·표시하는 용도로만 사용됩니다. 위치 정보, 건강 데이터, 기압 측정값 및 체감 메모는 절대 기기 밖으로 전송되거나 제3자와 공유되지 않으며, 모든 기능과 지원 기기(iOS 26+)의 선택적 Apple Intelligence 요약은 100% 오프라인으로 기기 내부에서만 동작합니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제 및 개인정보 미수집</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 수집하지 않습니다. 분석·광고·추적·크래시 리포팅 SDK를 포함하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">AtmoGauge does not collect, track, or upload any personal data, atmospheric pressure logs, comfort notes, location data, or health data. There are no accounts, no cloud servers, and zero third-party tracking. Optional Motion &amp; Barometer (CMAltimeter) sensor access is used strictly on-device solely for local atmospheric pressure readings, and zero location or health data leaves your device. All pressure tracking, exports, and optional on-device Apple Intelligence (iOS 26+) run 100% offline on your device.</p>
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
