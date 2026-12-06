import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function BadasseugiSupport() {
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
            받아쓰기 시험 (Korean Dictation Test) · 부모가 읽어 주고 채점하는 받아쓰기
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">시험 문장 만들기, 읽어 주기(음성·속도), 채점, 틀린 낱말 목록 또는 앱 내 구입에 관한 문의는 아래 메일로 보내주세요. 이 앱은 부모가 조작하도록 만들어졌습니다. / For questions about creating tests, read-aloud voice and speed, grading, wrong-word lists, or purchases, please email us. This app is meant to be operated by a parent.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">자주 묻는 질문 · FAQ</h2>
            <p className="text-gray-400"><strong className="text-white">아이 목소리를 녹음하나요?</strong> 아니요. 앱은 기기 안의 음성 합성으로 문장을 읽어 주기만 하고, 마이크를 쓰지 않습니다. 아이는 종이에 받아쓰고 부모가 채점합니다. / No. The app only reads sentences aloud with on-device text-to-speech and never uses the microphone. The child writes on paper and the parent grades.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">시험과 채점 기록은 어디에 저장되나요?</strong> 이 기기 안에만 저장됩니다. 서버로 보내지 않고 개발자도 볼 수 없습니다. / Tests, grades and wrong-word lists stay on this device only. They're never sent to a server.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">앱을 삭제하면 어떻게 되나요?</strong> 이 기기에 저장된 시험 문장, 채점 결과, 아이 이름이 함께 삭제됩니다. iPhone 기기 백업에서 복원하면 돌아오지만, 백업이 없으면 복구할 수 없습니다. / Deleting the app deletes the tests, grades and child names on this device. They come back with an iPhone device backup; without one they can't be recovered.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">기기 변경 또는 재설치 후 설정(Settings)이나 결제 화면의 &ldquo;구매 복원(Restore Purchases)&rdquo;을 누르면 구매가 복원됩니다. 같은 Apple 계정으로 로그인되어 있어야 합니다. / After reinstalling or switching devices, tap Restore Purchases in Settings or on the purchase screen. You need to be signed in with the same Apple account.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/badasseugi/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
