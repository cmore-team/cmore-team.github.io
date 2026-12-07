import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function SwingframePrivacy() {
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
            SwingFrame (스윙프레임) — 온디바이스 골프 스윙 분석기
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일 2026-12-07 · CMORE</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">기기 내 저장 · On-Device First</h2>
            <p className="text-gray-400">불러온 골프 스윙 영상, 드로잉 좌표, 온디바이스 Apple Vision 관절 분석 결과, 내보내기 이미지는 모두 기기 내부에서만 처리·저장되며 외부 서버로 업로드되지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">익명 사용 통계 (선택 동의 시에만)</h2>
            <p className="text-gray-400">앱 품질 개선을 위한 익명 사용 통계는 사용자가 직접 동의한 경우에만 CMORE 자체 서버(<code className="text-gray-200">telemetry.cmore.dev</code>)로 전송되며, 동의하지 않으면 아무것도 보내지 않습니다. 설정에서 언제든 끌 수 있으며 끄는 즉시 기기의 익명 ID를 초기화합니다. 광고 SDK·추적 식별자(IDFA)·계정 로그인은 포함하지 않습니다.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">절대 전송하지 않는 정보</strong> — 골프 스윙 영상, 프레임 이미지, 관절 좌표, 드로잉 주석 및 클럽 메모는 어떤 경우에도 기기 밖으로 전송되지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제 · Purchases</h2>
            <p className="text-gray-400">평생 이용권 결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 받지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">SwingFrame processes all golf swing videos, optical drawings, Apple Vision body-pose geometry, and exports 100% on-device. No videos or images ever leave your iPhone. The app requires no account, contains no ads or third-party tracking SDKs, and only sends anonymous usage events to CMORE's first-party server (<code className="text-gray-200">telemetry.cmore.dev</code>) if you explicitly opt in via Settings. Purchases are processed exclusively by Apple.</p>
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
