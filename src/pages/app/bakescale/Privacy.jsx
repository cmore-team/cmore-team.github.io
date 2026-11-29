import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function BakescalePrivacy() {
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/70 border-b border-white/10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center"><img src={logoWhite} alt="CMORE" className="h-6" /></Link>
          <Link to="/" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"><ArrowLeft className="w-4 h-4" />CMORE</Link>
        </div>
      </nav>
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        <div className="mb-4"><span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">BakeScale · 베이커스 퍼센트·팬 환산</span></div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 / Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 11월</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">BakeScale은 어떠한 개인정보도 수집하지 않습니다. 계정과 외부 서버가 없으며, 모든 레시피 배합표·팬 환산 계산·PDF 카드는 사용자의 iPhone 내부에서만 오프라인으로 처리됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">수집하지 않는 정보</h2>
            <p className="text-gray-400">개발자는 사용자의 이름, 이메일, 위치, 기기 식별자, 레시피 데이터를 수집·전송하지 않습니다. 분석 SDK나 광고 SDK를 포함하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">인앱 결제 및 문의</h2>
            <p className="text-gray-400">BakeScale Pro 평생 잠금 해제는 Apple App Store(StoreKit)를 통해 처리됩니다. 문의: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
        </div>
      </main>
    </div>
  )
}
