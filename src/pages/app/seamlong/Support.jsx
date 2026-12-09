import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function SeamlongSupport() {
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
            이음샷 · SeamLong — 긴 스크린샷 자동 이어붙이기
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 · Contact</h2>
            <p className="text-gray-400">자동 이어붙이기, 1px 루페 미세 보정, 상태바 제거, A4 PDF 분할 저장 또는 구매 복원에 관한 문의는 아래 이메일로 연락해 주세요. / For help with auto-stitching, 1px optical loupe alignment, A4 PDF pagination, or purchases, contact us below.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료 기능과 Pro · Free &amp; Pro Plans</h2>
            <p className="text-gray-400">최대 3장 세로 자동 이어붙이기, 상태바·홈바 제거, 2.5× 루페 1px 보정, 무워터마크 원본 PNG 저장은 무료입니다. SeamLong Pro(월간·연간·평생 이용)를 구독하거나 잠금 해제하면 4~30장 이상 대용량 연결, 가로 파노라마, 에디토리얼 프레임, A4 다중 페이지 PDF 내보내기를 모두 이용할 수 있습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">설정 또는 Pro 화면 하단의 &lsquo;구매 복원 (Restore Purchases)&rsquo;을 누르면 기존 구독 또는 평생 이용 권한이 즉시 복원됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/seamlong/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
