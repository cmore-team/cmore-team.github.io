import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function JasocountSupport() {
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
            JasoCount (글자수 세기) — 자소서·공백 제외 글자수
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">글자수 세기(공백 포함·제외·바이트·단어), 문항별 한도, 버전 저장·비교, PDF·텍스트 내보내기 또는 앱 내 구입에 관한 문의는 아래 메일로 보내주세요. / For questions about counting rules, question limits, saved versions and comparison, PDF/text export, or purchases, please email us.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">바이트 세는 방식 · Byte Counting</h2>
            <p className="text-gray-400">채용 사이트 방식 바이트는 한글·한자·기호 2바이트, 영문·숫자·띄어쓰기 1바이트, 줄바꿈 2바이트, 이모지 4바이트로 셉니다. UTF-8 저장 크기(한글 3바이트)는 따로 보여 줍니다. 사이트마다 기준이 다를 수 있으니 최종 제출 전 해당 사이트의 글자수 표시도 확인해 주세요. / Job-site bytes count Hangul as 2 bytes and ASCII as 1; UTF-8 size is shown separately. Always confirm the count on the submission site.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">내용 옮기기 · Moving to a New iPhone</h2>
            <p className="text-gray-400">쓴 글은 서버로 보내지 않습니다. iPhone 기기 백업에서 새 기기를 복원하면 지원서도 함께 옮겨집니다. 백업 없이 앱을 삭제하면 내용은 복구할 수 없습니다. / Your applications move with an iPhone device backup; deleting the app without a backup erases them.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">기기 변경 또는 재설치 후 설정(Settings)이나 결제 화면의 &ldquo;구매 복원(Restore Purchases)&rdquo;을 누르면 평생 이용권이 복원됩니다. / After reinstalling or switching devices, tap Restore Purchases in Settings or on the purchase screen to restore the lifetime unlock.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/jasocount/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
