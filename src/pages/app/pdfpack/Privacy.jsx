import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function PdfpackPrivacy() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약 · Summary</h2>
            <p className="text-gray-400">PDFPack은 회원가입·계정·광고·외부 서버 업로드 없이 모든 PDF 문서 병합·분할·압축·AES 비밀번호 암호화를 사용자의 iPhone 내부에서만 처리합니다. PDF 파일명, 문서 내용, 비밀번호는 외부로 절대 전송되지 않습니다. / PDFPack requires no account and performs all PDF merging, splitting, compression, and AES password encryption strictly on your iPhone with zero cloud uploads and zero ads.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">선택적 익명 사용 통계 · Optional Opt-In Telemetry</h2>
            <p className="text-gray-400">사용자가 설정에서 명시적으로 동의한 경우에만 CMORE 자체 1차 수집 서버(telemetry.cmore.dev)로 개인 식별이 불가능한 기능 사용 횟수 및 결제 퍼널 이벤트를 전송할 수 있습니다. 문서 내용·파일명·암호는 절대 포함되지 않으며, 설정에서 언제든 끌 수 있습니다. / Only if you explicitly opt in within Settings, PDFPack sends anonymous first-party feature counts to telemetry.cmore.dev—never linked to your identity and never containing any PDF content, filenames, or passwords.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">데이터 보관 및 삭제 · Retention &amp; Deletion</h2>
            <p className="text-gray-400">변환된 임시 파일은 앱 내 공유 완료 후 또는 앱 삭제 시 기기에서 즉시 제거됩니다. / Exported files stay solely on your device and are removed when cleared or uninstalled.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 · Contact</h2>
            <p className="text-gray-400">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
        </div>
      </main>
    </div>
  )
}
