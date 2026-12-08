import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function PdfpackSupport() {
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
            PDFPack — 100% 오프라인 PDF 합치기 · 분할 · 압축 · 암호
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">PDF 병합, 페이지 범위 분할, 5MB/10MB 목표 용량 압축, AES 비밀번호 잠금/해제 또는 구독·평생 이용권 복원 문의는 아래 메일로 보내주세요. / For questions about PDF merging, splitting, target-size compression, AES encryption, or purchases, contact us below.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료와 Pro · Free &amp; Pro Plans</h2>
            <p className="text-gray-400">기본 PDF 보기·회전·최대 2개 문서 병합·10쪽 이하 분할·일 3회 표준 압축은 평생 무료입니다. PDFPack Pro(월간·연간·평생 중 선택)로 무제한 병합, 5MB/10MB 목표 압축, AES 비밀번호 잠금/해제를 제한 없이 이용하실 수 있습니다. / Basic merge, split, and daily compressions are free forever. PDFPack Pro (Monthly, Annual, or Lifetime) unlocks unlimited batch merge, 5MB/10MB compression targets, and local AES encryption.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">설정 또는 Pro 화면의 &ldquo;구매 복원(Restore Purchases)&rdquo;을 누르면 기존 구독 또는 평생 이용권이 즉시 복원됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/pdfpack/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
