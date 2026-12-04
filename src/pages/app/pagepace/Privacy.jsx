import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function PagepacePrivacy() {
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
            PagePace (독서페이스) — 독서 속도·완독 페이스·ISBN 스캔
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">독서 목록, 책별 페이지 진행 기록, 독서 속도·완독 예상일 계산, 선택적 카메라 ISBN 바코드 스캔 결과, 내보내기 데이터 및 선택적 온디바이스 Apple Intelligence 독서 요약은 모두 기기 안에서만 처리·저장됩니다. 계정과 클라우드 서버가 없으며 외부로 전송하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">카메라 및 온디바이스 ISBN 바코드 스캔</h2>
            <p className="text-gray-400">카메라 접근 권한은 선택 사항이며 오직 기기 내부에서 도서 ISBN 바코드를 스캔해 책을 빠르게 등록하는 용도로만 사용됩니다. 촬영 영상이나 바코드 스캔 결과는 외부 서버나 제3자에게 업로드되지 않으며 어떠한 데이터도 기기를 떠나지 않습니다. 모든 독서 페이스 계산·기록 관리·내보내기 및 지원 기기(iOS 26+)의 선택적 Apple Intelligence 기능은 100% 오프라인으로 기기 내부에서만 동작합니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제 및 개인정보 미수집</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 수집하지 않습니다. 분석·광고·추적·크래시 리포팅 SDK를 포함하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">PagePace does not collect, track, or upload any personal data, reading logs, book libraries, or pace statistics. There are no accounts, no cloud servers, and zero third-party tracking. Optional camera access is used strictly on-device solely for ISBN barcode scanning, and zero data leaves your device. All reading pace calculations, exports, and optional on-device Apple Intelligence (iOS 26+) run 100% offline on your device.</p>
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
