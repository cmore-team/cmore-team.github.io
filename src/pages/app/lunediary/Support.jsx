import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function LunediarySupport() {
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
            LuneDiary (달빛주기) — 가입 없는 오프라인 생리·배란 다이어리
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support · サポート</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">생리·배란 기록, 주기 예측, 기초체온 그래프, 알림, Face ID 잠금, 진료용 PDF·CSV 내보내기, 백업·복원 또는 앱 내 구입에 관한 문의는 아래 메일로 보내주세요. / For questions about logging, predictions, BBT charts, reminders, Face ID lock, PDF/CSV export, backup and restore, or purchases, please email us.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">기록 백업·옮기기 · Backup</h2>
            <p className="text-gray-400">기록은 서버로 보내지 않고 클라우드 동기화도 하지 않습니다. iPhone 기기 백업(iCloud 백업·Finder 백업)에서 새 기기를 복원하면 기록도 함께 옮겨집니다. Pro(평생 이용권)의 JSON 백업으로 파일을 직접 저장해 옮길 수도 있습니다. 기기 백업도 JSON 백업도 없이 앱을 삭제하면 기록은 복구할 수 없습니다. / Records are never sent to a server or synced to a cloud. Restoring a new iPhone from a device backup (iCloud Backup or Finder) brings them along; Pro also offers a JSON backup file you can move yourself. Deleting the app without either backup erases the records.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">기기 변경 또는 재설치 후 설정(Settings) 화면의 &ldquo;구매 복원(Restore Purchases)&rdquo; 버튼을 누르면 평생 이용권이 복원됩니다. 복원할 구매 내역이 없거나 복원에 실패하면 같은 화면에 이유가 표시됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">의료 안내 · Medical Notice</h2>
            <p className="text-gray-400">예측은 기록을 바탕으로 한 참고용이며 피임이나 진단에 사용할 수 없습니다. 건강 문제는 의료진과 상담하세요. / Predictions are estimates, not contraception or medical advice.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/lunediary/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
