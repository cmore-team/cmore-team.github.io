import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function TrailpaceSupport() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support · サポート</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">오프라인 GPX 고도 프로파일 분석, Naismith·Tobler 예상 소요시간(ETA) 및 일몰 회귀 타이머, DD·DMS·UTM 구조 좌표 변환, 산행 카드 PDF 내보내기 또는 앱 내 구입 복원에 관한 문의는 아래 메일로 보내주세요. / For offline GPX elevation profiles, Naismith/Tobler ETA &amp; sunset turnaround clock, DD/DMS/UTM rescue coordinates, PDF trail cards, or purchase inquiries, please email us below.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">기기 변경 또는 재설치 후 앱 내 설정(Settings) 화면의 &ldquo;구매 복원(Restore Purchases)&rdquo; 버튼을 누르면 기존 평생 이용권이 즉시 복원됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/trailpace/privacy">개인정보 처리방침 보기 →</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
