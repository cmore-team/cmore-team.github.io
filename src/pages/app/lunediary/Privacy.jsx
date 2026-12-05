import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function LunediaryPrivacy() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">생리 시작·종료일, 증상, 기분, 기초체온(BBT), 메모, 주기 예측 등 모든 건강 기록은 이 기기 안에만 저장됩니다. 계정·가입이 없고 광고·추적 SDK가 없으며, 건강 기록을 서버로 보내지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">건강 기록 (기기에만 저장)</h2>
            <p className="text-gray-400">기록과 잠금 PIN(솔트를 더한 SHA-256 해시)은 이 기기의 앱 저장 공간에만 보관되며 개발자는 열람할 수 없습니다. 서버로 보내지 않고 클라우드 동기화(HealthKit·iCloud Drive·iCloud 동기화)도 없습니다. 다만 사용자가 켜 둔 iPhone 기기 백업(iCloud 백업 또는 Finder/iTunes 백업)에는 다른 앱 데이터처럼 포함될 수 있으며, 이 백업은 Apple 계정·기기 암호로 보호되고 개발자는 접근할 수 없습니다. 기기 백업에서 복원하면 기록도 함께 옮겨지고, 앱을 삭제하면 이 기기의 기록은 삭제됩니다.</p>
            <p className="text-gray-400 mt-3">A4 진료용 PDF, CSV, JSON 백업, 파트너 공유 카드(PNG)는 사용자가 공유 버튼을 눌러 직접 보낼 곳을 고를 때만 기기 밖으로 나갑니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Face ID·암호 잠금, 알림</h2>
            <p className="text-gray-400">Face ID/암호 잠금은 iOS의 LocalAuthentication으로 기기 안에서만 확인하며 생체 정보는 앱이 받지 않습니다. 생리 예정일 등 알림은 기기에서 예약하는 로컬 알림이며 서버를 거치지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">익명 사용 통계 (동의 시에만)</h2>
            <p className="text-gray-400">첫 화면 안내에서 &ldquo;보내기&rdquo;를 누르거나 설정의 &ldquo;익명 사용 통계 보내기&rdquo;를 켠 경우에만 CMORE 자체 통계 서버(<code className="text-gray-200">telemetry.cmore.dev</code>)로 전송하며, 동의하지 않으면 아무것도 보내지 않습니다. 외부 분석 SDK는 없습니다.</p>
            <p className="text-gray-400 mt-3">보내는 항목은 앱 실행, 결제 화면 열기, 익명 구매·복원 결과(영수증·거래 ID·Apple ID 제외), 기기에서 무작위로 만든 통계 ID(광고 식별자 아님), 앱·OS 버전, 기기 모델, 로캘뿐입니다. 접속 IP 주소는 저장하지 않습니다.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">절대 보내지 않는 것</strong> — 생리 날짜, 증상, 체온, 메모, 예측 결과 등 건강 기록은 어떤 경우에도 전송되지 않습니다. 설정에서 끄면 즉시 전송을 멈추고 통계 ID를 지웁니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 받지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">LuneDiary is an offline period and ovulation diary. Period dates, symptoms, moods, basal body temperature, notes and predictions are stored only on your device; there are no accounts, ads, or third-party tracking SDKs, and no HealthKit or iCloud sync. Records and the salted, hashed lock PIN are never sent to a server and are not synced to any cloud service, but they can be included in the device backups you enable (iCloud Backup or a Finder/iTunes backup), which Apple protects with your account and device passcode and which the developer cannot access. Restoring such a backup restores your records; deleting the app deletes them from this device. PDF, CSV, JSON backup and partner-card exports leave the device only when you share them. Face ID / passcode lock and reminders run locally.</p>
            <p className="text-gray-400 mt-3">Optional anonymous usage statistics are sent to CMORE&apos;s own server (telemetry.cmore.dev) only after you opt in: app launch, paywall open, anonymous purchase/restore outcome, a random statistics ID (not an advertising identifier), app/OS version, device model and locale. Health records are never sent. Turning the setting off stops sending and deletes the ID. Purchases are processed by Apple.</p>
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
