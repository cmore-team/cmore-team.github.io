import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function ResumesheetSupport() {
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
            이력서 만들기 (Resume Maker) · 기기 안에서 끝내는 이력서 PDF
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">인적 사항·사진·학력·경력·자격증 입력, 템플릿 선택, A4 PDF 내보내기 또는 앱 내 구입에 관한 문의는 아래 메일로 보내주세요. / For questions about entering your details, photo, education, career and certificates, choosing a template, A4 PDF export, or purchases, please email us.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">자주 묻는 질문 · FAQ</h2>
            <p className="text-gray-400"><strong className="text-white">이력서는 어디에 저장되나요?</strong> 이 기기 안에만 저장됩니다. 서버로 보내지 않고 개발자도 볼 수 없습니다. PDF는 공유 버튼을 눌러 보낼 곳을 고를 때만 기기 밖으로 나갑니다. / Your resume stays on this device only. It's never sent to a server; the PDF leaves the device only when you pick a destination in the share sheet.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">앱을 삭제하면 어떻게 되나요?</strong> 이 기기에 저장된 이력서와 사진이 함께 삭제됩니다. iPhone 기기 백업에서 복원하면 다른 앱 데이터처럼 돌아오지만, 백업이 없으면 복구할 수 없습니다. / Deleting the app deletes your resumes and photo on this device. They come back with an iPhone device backup; without one they can't be recovered.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">사진은 어떻게 쓰이나요?</strong> 사진 보관함에서 고른 한 장만 앱 안으로 복사해 이력서에 넣습니다. 외부로 올리지 않으며 앱에서 바꾸거나 지울 수 있습니다. / Only the one photo you pick is copied into the app for the resume. It's never uploaded, and you can replace or remove it in the app.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">기기 변경 또는 재설치 후 설정(Settings)이나 결제 화면의 &ldquo;구매 복원(Restore Purchases)&rdquo;을 누르면 Pro 이용권이 복원됩니다. 같은 Apple 계정으로 로그인되어 있어야 합니다. / After reinstalling or switching devices, tap Restore Purchases in Settings or on the purchase screen to restore the Pro unlock. You need to be signed in with the same Apple account.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/resumesheet/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
