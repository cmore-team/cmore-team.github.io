import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function HairprintPrivacy() {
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
            Hairprint (모발 타입 테스트) — 얼굴형 헤어컷 추천
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">퀴즈 답과 리포트는 이 기기 안에만 저장됩니다. 선택해서 넣은 정면 사진은 iPhone 안에서만 분석하고 저장하거나 올리지 않습니다. 계정·가입이 없고 광고·추적 SDK가 없습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">퀴즈 답과 리포트 (기기에만 저장)</h2>
            <p className="text-gray-400">곱슬 정도, 다공성 테스트, 두피 상태, 목표 같은 답과 그 결과 리포트는 이 기기의 앱 설정 저장 공간(UserDefaults)에만 보관되며 개발자는 열람할 수 없습니다. 서버 전송이나 클라우드 동기화는 없습니다. 사용자가 켜 둔 iPhone 기기 백업(iCloud 백업 또는 Finder 백업)에는 다른 앱 데이터처럼 포함될 수 있으며, 이 백업은 Apple 계정·기기 암호로 보호되고 개발자는 접근할 수 없습니다. 앱을 삭제하면 이 기기의 내용은 삭제됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">정면 사진 (선택, 기기 안에서만 분석)</h2>
            <p className="text-gray-400">사진은 넣지 않아도 됩니다. 넣을 때는 iOS 사진 선택기(PhotosPicker)로 사용자가 고른 사진 한 장만 앱에 전달되며, 사진 보관함 전체 접근 권한은 요청하지 않습니다. 사진은 Apple Vision으로 이 iPhone 안에서만 분석하며(얼굴 윤곽점, 사람 영역 분리, 픽셀 색 샘플링), 서버로 보내거나 파일로 저장하거나 광고에 쓰지 않습니다. 분석이 끝나면 사진은 버리고 얼굴형, 피부 톤 범위, 수염 정도, 모발 숱 같은 결과 라벨만 리포트에 남깁니다.</p>
            <p className="text-gray-400 mt-3">30일 루틴 카드 이미지는 사용자가 공유 버튼을 눌러 보낼 곳을 직접 고를 때만 기기 밖으로 나갑니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">익명 사용 통계 (동의 시에만)</h2>
            <p className="text-gray-400">첫 화면 안내에서 &ldquo;보내기&rdquo;를 누르거나 설정의 익명 사용 통계를 켠 경우에만 CMORE 자체 통계 서버(<code className="text-gray-200">telemetry.cmore.dev</code>)로 다음 익명 이벤트만 보냅니다: 첫 실행·앱 실행, 결제 화면 열기(어느 화면에서 열었는지), 익명 구매·복원 결과(영수증·거래 ID·Apple ID 제외). 각 이벤트에는 기기에서 무작위로 만든 통계 ID(광고 식별자 아님), 앱·OS 버전, 기기 모델, 로캘만 붙습니다. 외부 분석 SDK는 없고 접속 IP 주소는 저장하지 않습니다. 설정에서 끄면 즉시 전송을 멈추고 이 기기의 통계 ID도 지웁니다.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">절대 보내지 않는 것</strong> — 사진, 사진 분석 결과, 퀴즈 답과 리포트 내용은 어떤 경우에도 전송되지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 받지 않습니다. 구독 관리와 해지는 iPhone 설정 &gt; 내 이름 &gt; 구독에서 할 수 있습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">Hairprint is an on-device hair type quiz and grooming report. Your quiz answers and report are stored only in the app&apos;s settings storage on your device; there are no accounts, ads or third-party tracking SDKs, and nothing is sent to a server or synced to a cloud service. It can be included in the device backups you enable (iCloud Backup or a Finder backup), which Apple protects and the developer cannot access.</p>
            <p className="text-gray-400 mt-3">The front photo is optional. You pick one photo with the iOS photo picker, so the app never gets access to your whole library. It is analyzed only on your iPhone with Apple Vision (face landmarks, person segmentation and pixel sampling), and it is never uploaded, written to disk or used for advertising. When the analysis ends the photo is discarded and only the resulting labels (face shape, skin tone band, facial hair, hair density) stay in your report. The 30-day routine card leaves the device only when you choose a destination in the share sheet.</p>
            <p className="text-gray-400 mt-3">Optional anonymous usage statistics are sent to CMORE&apos;s own server (telemetry.cmore.dev) only after you opt in, and only these anonymous events: first launch and app launch, paywall opened (and from which screen), and anonymous purchase/restore outcome. Each carries only a random statistics ID (not an advertising identifier), app/OS version, device model and locale. Photos, analysis results, answers and report contents are never sent. Turning statistics off stops sending and deletes the statistics ID. Purchases and subscriptions are processed by Apple; manage or cancel them in Settings &gt; your name &gt; Subscriptions.</p>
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
