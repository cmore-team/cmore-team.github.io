import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function UnitcartPrivacy() {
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
            UnitCart (단가비교) — 마트 단가 비교·가격표 OCR
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">장보기 상품별 가격·용량·묶음 단가 비교 기록, 카메라·사진 보관함에서 촬영·선택한 마트 가격표의 온디바이스 Vision OCR 인식 결과, 팬트리 기준 단가 히스토리, 내보내기 데이터 및 선택적 온디바이스 Apple Intelligence 장보기 요약은 모두 기기 안에서만 처리·저장됩니다. 계정과 클라우드 서버가 없으며 외부로 전송하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">카메라·사진 보관함 및 온디바이스 OCR 처리</h2>
            <p className="text-gray-400">카메라 촬영과 사진 보관함(Photos)에서 선택한 진열대 가격표 이미지는 오직 기기 내부의 Apple Vision OCR로 가격과 용량을 읽어 단가를 계산하는 용도로만 사용되며 외부 서버나 제3자에게 업로드되지 않습니다. 모든 단위 환산, 팬트리 기준 단가 기록 관리와 내보내기는 100% 오프라인으로 동작하며, 지원 기기(iOS 26+)에서 제공되는 선택적 Apple Intelligence 장보기 요약 역시 100% 기기 내부에서 처리됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제 및 개인정보 미수집</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 수집하지 않습니다. 분석·광고·크래시 리포팅 SDK를 포함하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">UnitCart does not collect, track, or upload any personal data, shopping comparisons, shelf-tag photos, or pantry baseline histories. There are no accounts and zero cloud uploads. Camera captures, photo library selections, on-device Apple Vision shelf-tag OCR, unit-price comparisons, and optional on-device Apple Intelligence (iOS 26+) run strictly offline on your device.</p>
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
