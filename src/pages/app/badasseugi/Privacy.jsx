import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function BadasseugiPrivacy() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">시험 문장, 채점 결과, 틀린 낱말 목록, 아이 이름은 이 기기 안에만 저장됩니다. 계정·가입이 없고 광고·추적 SDK가 없으며, 녹음도 마이크 사용도 없습니다. 이 앱은 부모가 조작하도록 만들어졌습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">사용 방식</h2>
            <p className="text-gray-400">부모가 앱에 시험 문장을 넣으면 기기 안의 음성 합성(텍스트 읽어 주기)으로 문장을 읽어 줍니다. 아이는 종이에 받아쓰고, 부모가 앱에서 채점합니다. 아이의 목소리나 글씨를 녹음·촬영하지 않고 마이크 권한도 요청하지 않습니다. 음성 합성은 기기 안에서 처리되며 문장을 서버로 보내지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">시험 내용과 채점 기록 (기기에만 저장)</h2>
            <p className="text-gray-400">시험 문장, 채점 결과, 틀린 낱말 목록, 부모가 적은 아이 이름은 이 기기의 앱 저장 공간에만 보관되며 개발자는 열람할 수 없습니다. 서버 전송이나 클라우드 동기화는 없습니다. 다만 사용자가 켜 둔 iPhone 기기 백업(iCloud 백업 또는 Finder 백업)에는 다른 앱 데이터처럼 포함될 수 있으며, 이 백업은 Apple 계정·기기 암호로 보호되고 개발자는 접근할 수 없습니다. 앱을 삭제하면 이 기기의 내용은 삭제됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">익명 사용 통계 (동의 시에만)</h2>
            <p className="text-gray-400">첫 화면 안내에서 &ldquo;보내기&rdquo;를 누르거나 설정의 익명 사용 통계를 켠 경우에만 CMORE 자체 통계 서버(<code className="text-gray-200">telemetry.cmore.dev</code>)로 다음 익명 이벤트만 보냅니다: 첫 실행·앱 실행, 결제 화면 열기(어느 화면에서 열었는지), 익명 구매·복원 결과(영수증·거래 ID·Apple ID 제외). 각 이벤트에는 기기에서 무작위로 만든 통계 ID(광고 식별자 아님), 앱·OS 버전, 기기 모델, 로캘만 붙습니다. 외부 분석 SDK는 없고 접속 IP 주소는 저장하지 않습니다. 설정에서 끄면 즉시 전송을 멈추고 이 기기의 통계 ID도 지웁니다.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">절대 보내지 않는 것:</strong> 시험 문장, 채점 결과, 틀린 낱말, 아이 이름은 어떤 경우에도 전송되지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 받지 않습니다. 구매는 부모가 진행하도록 안내합니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">Korean Dictation Test is an app for parents. A parent enters test sentences, the app reads them aloud with on-device text-to-speech, the child writes on paper, and the parent grades the answers in the app. Nothing is recorded: the app doesn't use the microphone or camera. Test sentences, grades, wrong-word lists and child names are stored only on your device; there are no accounts, ads or third-party tracking SDKs, and none of it is sent to a server or synced to a cloud service. It can be included in the device backups you enable (iCloud Backup or a Finder backup), which Apple protects and the developer cannot access.</p>
            <p className="text-gray-400 mt-3">Optional anonymous usage statistics are sent to CMORE&apos;s own server (telemetry.cmore.dev) only after you opt in, and only these anonymous events: first launch and app launch, paywall opened (and from which screen), and anonymous purchase/restore outcome. Each carries only a random statistics ID (not an advertising identifier), app/OS version, device model and locale. Sentences, grades and child names are never sent. Turning statistics off stops sending and deletes the statistics ID. Purchases are processed by Apple and are meant to be made by a parent.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 · Contact</h2>
            <p className="text-gray-400"><a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
        </div>
      </main>
    </div>
  )
}
