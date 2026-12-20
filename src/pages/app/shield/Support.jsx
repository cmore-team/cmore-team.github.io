import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

const APP_STORE_URL = 'https://apps.apple.com/app/id6845894674'

export default function ShieldSupport() {
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/70 border-b border-white/10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img src={logoWhite} alt="CMORE" className="h-6" />
          </Link>
          <div className="flex items-center gap-4">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[#4CE3AB] hover:text-white transition-colors"
            >
              App Store
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <Link to="/app/shield" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Shield
            </Link>
          </div>
        </div>
      </nav>
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        <div className="mb-4">
          <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">
            Shield — 딥 포커스 앱 차단
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내</h2>
            <p className="text-gray-400">스크린 타임(FamilyControls) 앱 차단, Strict Mode, Dynamic Island 라이브 액티비티, 홈 위젯, Mac Pen 2 E2EE 연동 또는 구매 복원에 관한 문의는 아래 메일로 보내주세요.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">자주 묻는 질문 · FAQ</h2>
            <p className="text-gray-400">• 스크린 타임 권한은 아이폰 설정 → 스크린 타임에서 언제든 변경하거나 해제할 수 있습니다.<br />• 기기 변경 또는 재설치 후 Limits 탭의 &ldquo;SHIELD PRO → Restore Purchases&rdquo;를 누르면 기존 구매 내역이 즉시 복원됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/shield/privacy">개인정보 처리방침 보기 →</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
