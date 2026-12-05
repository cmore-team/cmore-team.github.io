import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function EvenfareSupport() {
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
            Evenfare (정산티켓) — 오프라인 다통화 여행 가계부·더치페이 정산
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">여행·멤버·지출 기록, 환율, 정산(최소 송금), 영수증 이미지·CSV·백업 파일 또는 앱 내 구입에 관한 문의는 아래 메일로 보내주세요. / For questions about trips, expenses, exchange rates, settlement, receipt images, CSV or backup files, or purchases, please email us.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">환율 · Exchange Rates</h2>
            <p className="text-gray-400">지출마다 입력 당시 환율이 함께 저장되므로, 나중에 환율을 받아도 이미 적은 기록은 바뀌지 않습니다. 카드 명세서 환율을 직접 입력할 수 있고, 앱에 들어 있는 기본 참고 환율표나 &ldquo;최신 환율 받기&rdquo;로 받은 환율표를 오프라인에서 쓸 수 있습니다. / Each expense keeps the rate it was entered with. You can type your card statement rate or use the built-in or downloaded reference table offline.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">기록 옮기기 · Moving Trips</h2>
            <p className="text-gray-400">기록은 서버로 보내지 않습니다. iPhone 기기 백업에서 새 기기를 복원하면 기록도 함께 옮겨집니다. Pro의 여행 백업 파일을 내보내 다른 기기에서 가져올 수도 있으며, 가져오기는 무료이고 항상 새 여행으로 추가됩니다. / Trips move with an iPhone device backup, or with a Pro trip backup file; importing is free and always adds a new trip.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">기기 변경 또는 재설치 후 설정(Settings)의 &ldquo;구매 복원(Restore Purchases)&rdquo;을 누르면 평생 이용권이 복원됩니다. 복원할 내역이 없거나 실패하면 이유가 표시됩니다. / After reinstalling or switching devices, tap Restore Purchases in Settings to restore the lifetime unlock.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/evenfare/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
