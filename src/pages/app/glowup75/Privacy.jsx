import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function Glowup75Privacy() {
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
            Glow Up 75 (글로업 75) — 남자 자기관리 루틴
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">매일 체크 기록과 지난 회차 기록은 이 기기 안에만 저장됩니다. 카메라·사진·얼굴 데이터를 쓰지 않고, 계정·가입이 없으며 광고·추적 SDK가 없습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">체크 기록 (기기에만 저장)</h2>
            <p className="text-gray-400">8개 영역의 매일 체크, 연속 기록, 고른 영역, 지난 75일 회차 기록은 이 기기의 앱 저장 공간(Application Support)에 있는 파일 하나에만 보관되며 개발자는 열람할 수 없습니다. 서버 전송이나 클라우드 동기화는 없습니다. 다만 사용자가 켜 둔 iPhone 기기 백업(iCloud 백업 또는 Finder 백업)에는 다른 앱 데이터처럼 포함될 수 있으며, 이 백업은 Apple 계정·기기 암호로 보호되고 개발자는 접근할 수 없습니다. 앱을 삭제하면 이 기기의 기록은 삭제됩니다.</p>
            <p className="text-gray-400 mt-3">앱은 카메라나 사진 접근 권한을 요청하지 않으며 얼굴이나 외모를 평가하지 않습니다. 점수는 체크한 습관의 실천률입니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">익명 사용 통계 (동의 시에만)</h2>
            <p className="text-gray-400">첫 화면 안내에서 &ldquo;보내기&rdquo;를 누르거나 설정의 익명 사용 통계를 켠 경우에만 CMORE 자체 통계 서버(<code className="text-gray-200">telemetry.cmore.dev</code>)로 다음 익명 이벤트만 보냅니다: 첫 실행·앱 실행, 결제 화면 열기(어느 화면에서 열었는지), 익명 구매·복원 결과(영수증·거래 ID·Apple ID 제외). 각 이벤트에는 기기에서 무작위로 만든 통계 ID(광고 식별자 아님), 앱·OS 버전, 기기 모델, 로캘만 붙습니다. 외부 분석 SDK는 없고 접속 IP 주소는 저장하지 않습니다. 설정에서 끄면 즉시 전송을 멈추고 이 기기의 통계 ID도 지웁니다.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">절대 보내지 않는 것</strong> — 체크 기록, 고른 영역, 회차 기록은 어떤 경우에도 전송되지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 받지 않습니다. 구독 관리와 해지는 iPhone 설정 &gt; 내 이름 &gt; 구독에서 할 수 있습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">Glow Up 75 is an on-device 75-day self-care checklist. Your daily checks, streak, chosen areas and past runs are stored only in one file in the app&apos;s storage on your device; there are no accounts, ads or third-party tracking SDKs, and nothing you check is sent to a server or synced to a cloud service. It can be included in the device backups you enable (iCloud Backup or a Finder backup), which Apple protects and the developer cannot access. The app never asks for the camera or your photos and never rates your appearance.</p>
            <p className="text-gray-400 mt-3">Optional anonymous usage statistics are sent to CMORE&apos;s own server (telemetry.cmore.dev) only after you opt in, and only these anonymous events: first launch and app launch, paywall opened (and from which screen), and anonymous purchase/restore outcome. Each carries only a random statistics ID (not an advertising identifier), app/OS version, device model and locale. Your checklist, areas and run history are never sent. Turning statistics off stops sending and deletes the statistics ID. Purchases and subscriptions are processed by Apple; manage or cancel them in Settings &gt; your name &gt; Subscriptions.</p>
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
