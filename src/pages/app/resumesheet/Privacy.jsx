import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function ResumesheetPrivacy() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">인적 사항, 사진, 학력, 경력, 자격증 등 이력서에 적는 모든 내용은 이 기기 안에만 저장됩니다. 계정·가입이 없고 광고·추적 SDK가 없으며, 이력서 내용을 서버로 보내지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">이력서 내용 (기기에만 저장)</h2>
            <p className="text-gray-400">이름·연락처·주소 같은 인적 사항과 학력, 경력, 자격증, 선택한 템플릿은 이 기기의 앱 저장 공간에만 보관되며 개발자는 열람할 수 없습니다. 서버 전송이나 클라우드 동기화는 없습니다. 다만 사용자가 켜 둔 iPhone 기기 백업(iCloud 백업 또는 Finder 백업)에는 다른 앱 데이터처럼 포함될 수 있으며, 이 백업은 Apple 계정·기기 암호로 보호되고 개발자는 접근할 수 없습니다. 앱을 삭제하면 이 기기의 내용은 삭제됩니다.</p>
            <p className="text-gray-400 mt-3">A4 PDF 내보내기 파일은 사용자가 공유 버튼을 눌러 보낼 곳을 직접 고를 때만 기기 밖으로 나갑니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">사진</h2>
            <p className="text-gray-400">이력서 사진은 사용자가 사진 보관함에서 직접 고른 한 장만 앱 안으로 복사해 이 기기에만 저장합니다. 사진 보관함 전체에 접근하지 않으며, 사진을 서버로 올리거나 분석을 위해 외부로 보내지 않습니다. 사진은 앱에서 바꾸거나 지울 수 있고, 앱을 삭제하면 함께 삭제됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">익명 사용 통계 (동의 시에만)</h2>
            <p className="text-gray-400">첫 화면 안내에서 &ldquo;보내기&rdquo;를 누르거나 설정의 익명 사용 통계를 켠 경우에만 CMORE 자체 통계 서버(<code className="text-gray-200">telemetry.cmore.dev</code>)로 다음 익명 이벤트만 보냅니다: 첫 실행·앱 실행, 결제 화면 열기(어느 화면에서 열었는지), 익명 구매·복원 결과(영수증·거래 ID·Apple ID 제외). 각 이벤트에는 기기에서 무작위로 만든 통계 ID(광고 식별자 아님), 앱·OS 버전, 기기 모델, 로캘만 붙습니다. 외부 분석 SDK는 없고 접속 IP 주소는 저장하지 않습니다. 설정에서 끄면 즉시 전송을 멈추고 이 기기의 통계 ID도 지웁니다.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">절대 보내지 않는 것:</strong> 이력서 내용, 사진, 이름, 연락처는 어떤 경우에도 전송되지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제</h2>
            <p className="text-gray-400">Pro 기능은 Apple App Store의 일회성 구매로 열리며, 결제는 Apple을 통해서만 처리됩니다. 개발자는 결제 수단이나 개인 식별 정보를 받지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">Resume Maker is an on-device Korean resume builder. Your personal details, photo, education, career history, certificates and template choice are stored only on your device; there are no accounts, ads or third-party tracking SDKs, and your resume is never sent to a server or synced to a cloud service. It can be included in the device backups you enable (iCloud Backup or a Finder backup), which Apple protects and the developer cannot access. The photo is a single image you pick from your photo library, copied into the app and kept on the device only. A4 PDF exports leave the device only when you choose a destination in the share sheet.</p>
            <p className="text-gray-400 mt-3">Optional anonymous usage statistics are sent to CMORE&apos;s own server (telemetry.cmore.dev) only after you opt in, and only these anonymous events: first launch and app launch, paywall opened (and from which screen), and anonymous purchase/restore outcome. Each carries only a random statistics ID (not an advertising identifier), app/OS version, device model and locale. Resume contents, your photo, names and contact details are never sent. Turning statistics off stops sending and deletes the statistics ID. The one-time Pro unlock is processed by Apple.</p>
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
