import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function TodaklogPrivacy() {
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
            TodakLog (토닥로그) — 수유·수면·기저귀 원탭 기록
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">수유·수면·기저귀 기록과 아기 프로필은 이 기기 안에만 저장됩니다. 계정·가입이 없고 광고·추적 SDK가 없으며, 기록을 서버로 보내지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">육아 기록 (기기에만 저장)</h2>
            <p className="text-gray-400">기록은 이 기기의 앱 저장 공간(Application Support)에만 보관되며 개발자는 열람할 수 없습니다. 서버 전송이나 클라우드 동기화는 없습니다. 다만 사용자가 켜 둔 iPhone 기기 백업(iCloud 백업 또는 Finder 백업)에는 다른 앱 데이터처럼 포함될 수 있으며, 이 백업은 Apple 계정·기기 암호로 보호되고 개발자는 접근할 수 없습니다. 앱을 삭제하면 이 기기의 기록은 삭제됩니다.</p>
            <p className="text-gray-400 mt-3">소아과 제출용 7일 요약 PDF·CSV와 JSON 백업 파일은 사용자가 공유 버튼을 눌러 보낼 곳을 직접 고를 때만 기기 밖으로 나갑니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">익명 사용 통계 (동의 시에만)</h2>
            <p className="text-gray-400">첫 화면 안내에서 &ldquo;보내기&rdquo;를 누르거나 설정의 &ldquo;익명 사용 통계 보내기&rdquo;를 켠 경우에만 CMORE 자체 통계 서버(<code className="text-gray-200">telemetry.cmore.dev</code>)로 다음 익명 이벤트만 보냅니다: 첫 실행·앱 실행, 결제 화면 열기(어느 화면에서 열었는지), 익명 구매·복원 결과(영수증·거래 ID·Apple ID 제외), PDF·CSV·JSON 내보내기(파일 형식만). 각 이벤트에는 기기에서 무작위로 만든 통계 ID(광고 식별자 아님), 앱·OS 버전, 기기 모델, 로캘만 붙습니다. 외부 분석 SDK는 없고 접속 IP 주소는 저장하지 않습니다. 설정에서 끄면 즉시 전송을 멈추고 통계 ID를 지웁니다.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">절대 보내지 않는 것</strong> — 수유·수면·기저귀 기록과 아기 프로필은 어떤 경우에도 전송되지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 받지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">TodakLog is an offline newborn feeding, sleep and diaper log. Records and the baby profile are stored only on your device; there are no accounts, ads or third-party tracking SDKs, and records are never sent to a server or synced to a cloud service. They can be included in the device backups you enable (iCloud Backup or a Finder backup), which Apple protects and the developer cannot access. The 7-day PDF/CSV summary and JSON backup leave the device only when you choose a destination in the share sheet.</p>
            <p className="text-gray-400 mt-3">Optional anonymous usage statistics are sent to CMORE&apos;s own server (telemetry.cmore.dev) only after you opt in, and only these anonymous events: first launch and app launch, paywall opened (and from which screen), anonymous purchase/restore outcome, and PDF/CSV/JSON export (file format only). Each carries only a random statistics ID (not an advertising identifier), app/OS version, device model and locale. Care records and the baby profile are never sent. Purchases are processed by Apple.</p>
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
