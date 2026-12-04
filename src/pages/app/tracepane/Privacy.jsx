import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function TracepanePrivacy() {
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
            TracePane (투영스케치) — AR 따라그리기·사진 선화 추출·비례 격자
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">카메라 AR 투영 영상, 불러온 참고 사진, 온디바이스 선화 추출 결과, 연습 일지, A4 도안 PDF 및 선택적 온디바이스 Apple Intelligence 스트로크 코칭은 모두 기기 안에서만 처리·저장됩니다. 계정과 서버가 전혀 없으며 외부로 전송하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">카메라 및 사진 권한 (100% 오프라인 처리)</h2>
            <p className="text-gray-400">카메라 권한은 종이 위에 도안을 실시간 투영하는 AR 모드와 ARKit 평면 고정에만 사용되며 영상 프레임은 저장되거나 서버로 전송되지 않습니다. 사진 불러오기는 iOS 시스템 PhotosPicker를 통해 선택한 이미지만 기기 내부 CoreImage/Vision 엔진으로 선화 변환하며, 사용자가 저장을 누를 때만 사진 보관함에 내보냅니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제 및 개인정보 미수집</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 수집하지 않습니다. 분석·광고·추적·크래시 리포팅 SDK를 포함하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">TracePane is a 100% offline Camera Lucida AR tracing and photo line-art studio. Camera frames, PhotosPicker selections, on-device CoreImage/Vision line-art extractions, practice logs, A4 PDF trace sheets, and optional on-device Apple Intelligence (iOS 26+) never leave your device. There are no accounts, zero servers, zero ads, and zero third-party tracking SDKs.</p>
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
