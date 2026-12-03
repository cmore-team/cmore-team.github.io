import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function TrailpacePrivacy() {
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
            TrailPace (산행페이스) — GPX 고도표·하산 일몰 타이머
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">불러온 GPX 산행 트랙과 고도 프로파일, Naismith·Tobler 예상 소요시간(ETA) 계산, 일몰 회귀(턴어라운드) 시각, DD·DMS·UTM 구조 좌표 변환, 산행 카드 PDF 내보내기 및 선택적 온디바이스 Apple Intelligence 산행 브리핑은 모두 기기 안에서만 처리·저장됩니다. 계정과 클라우드 서버가 없으며 외부로 전송하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">GPX 파일·위치 좌표 및 오프라인 처리</h2>
            <p className="text-gray-400">불러온 GPX 파일과 위치 좌표(DD·DMS·UTM)는 오직 기기 내부에서 고도 프로파일 분석, 예상 소요시간·일몰 회귀 시각 계산, 응급 구조 좌표 확인 및 산행 카드 PDF 생성 용도로만 사용되며 외부 서버나 제3자에게 업로드되거나 추적되지 않습니다. 모든 계산과 PDF 내보내기는 100% 오프라인으로 동작하며, 지원 기기(iOS 26+)에서 제공되는 선택적 Apple Intelligence 산행 브리핑 역시 100% 기기 내부에서 처리됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제 및 개인정보 미수집</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 수집하지 않습니다. 분석·광고·크래시 리포팅 SDK를 포함하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">TrailPace does not collect, track, or upload any personal data, GPX tracks, elevation profiles, or coordinates. There are no accounts and zero cloud uploads. All GPX elevation analysis, Naismith/Tobler ETA and sunset turnaround clock calculations, DD/DMS/UTM rescue coordinate conversions, PDF trail card exports, and optional on-device Apple Intelligence (iOS 26+) run strictly offline on your device.</p>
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
