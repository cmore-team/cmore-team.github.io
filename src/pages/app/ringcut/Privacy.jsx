import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function RingcutPrivacy() {
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/70 border-b border-white/10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center"><img src={logoWhite} alt="CMORE" className="h-6" /></Link>
          <Link to="/" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"><ArrowLeft className="w-4 h-4" />CMORE</Link>
        </div>
      </nav>
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        <div className="mb-4"><span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">RingCut · 아이폰 벨소리·오디오 편집</span></div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 / Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 11월</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">RingCut은 어떠한 개인정보도 수집하지 않습니다. 모든 오디오 파형 분석, 동영상 음원 추출, 트리밍 및 파일 내보내기는 사용자의 iPhone 내부에서만 오프라인으로 처리됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">파일 및 사진 선택기</h2>
            <p className="text-gray-400">RingCut은 시스템 파일 선택기와 사진 선택기를 통해 사용자가 직접 고른 오디오·동영상 파일에만 접근합니다. 선택한 파일은 외부 서버로 전송되지 않으며, 기기 내에서 편집된 결과물만 사용자가 지정한 위치로 내보냅니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">인앱 결제 및 문의</h2>
            <p className="text-gray-400">RingCut Pro 평생 잠금 해제는 Apple App Store(StoreKit)를 통해 처리됩니다. 문의: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
        </div>
      </main>
    </div>
  )
}
