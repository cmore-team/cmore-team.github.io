import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function ZipopenPrivacy() {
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
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20 break-keep">
        <div className="mb-4">
          <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">
            압축 해제 (Unzip) — 광고 없는 zip·rar·7z
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">압축 파일을 여는 일과 푸는 일, zip을 만드는 일은 모두 이 기기 안에서 끝납니다. 계정·가입이 없고 광고·추적 SDK가 없으며, 압축 파일과 그 안의 파일을 서버로 보내지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">압축 파일과 푼 파일 (기기에만 저장)</h2>
            <p className="text-gray-400">사용자가 연 압축 파일, 푼 파일, 만든 zip은 이 기기의 앱 폴더(파일 앱의 &ldquo;나의 iPhone › 압축 해제&rdquo;) 또는 사용자가 직접 고른 폴더에만 저장됩니다. 최근에 연 파일 목록도 기기 안에만 보관됩니다. 개발자는 이 파일들을 볼 수 없고, 서버 전송이나 클라우드 동기화는 없습니다. 사용자가 고른 폴더가 iCloud Drive 안에 있으면 그 폴더는 Apple의 iCloud 동기화를 따릅니다.</p>
            <p className="text-gray-400 mt-3">압축 파일에 입력한 암호는 그 파일을 푸는 동안에만 쓰고 저장하지 않습니다. 파일은 사용자가 공유 버튼을 눌러 보낼 곳을 직접 고를 때만 기기 밖으로 나갑니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">익명 사용 통계 (동의 시에만)</h2>
            <p className="text-gray-400">첫 화면 안내에서 &ldquo;보내기&rdquo;를 누르거나 설정의 익명 사용 통계를 켠 경우에만 CMORE 자체 통계 서버(<code className="text-gray-200">telemetry.cmore.dev</code>)로 다음 익명 이벤트만 보냅니다: 첫 실행·앱 실행, 결제 화면 열기(어느 화면에서 열었는지), 익명 구매·복원 결과(영수증·거래 ID·Apple ID 제외). 각 이벤트에는 기기에서 무작위로 만든 통계 ID(광고 식별자 아님), 앱·OS 버전, 기기 모델, 로캘만 붙습니다. 외부 분석 SDK는 없고 접속 IP 주소는 저장하지 않습니다. 설정에서 끄면 즉시 전송을 멈추고 이 기기의 통계 ID도 지웁니다.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">절대 보내지 않는 것</strong> — 압축 파일 이름, 안에 든 파일 목록과 내용, 입력한 암호는 어떤 경우에도 전송되지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 받지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">Unzip opens, extracts and creates archives entirely on your device. There are no accounts, ads or third-party tracking SDKs, and archives and their contents are never sent to a server or synced to a cloud service by the app. Archives you open, extracted files, zips you create and the recent-files list stay in the app&apos;s folder (Files › On My iPhone › Unzip) or in a folder you pick; a folder you pick inside iCloud Drive follows Apple&apos;s iCloud sync. Passwords you type are used only while extracting that archive and are not stored. Files leave the device only when you choose a destination in the share sheet.</p>
            <p className="text-gray-400 mt-3">Optional anonymous usage statistics are sent to CMORE&apos;s own server (telemetry.cmore.dev) only after you opt in, and only these anonymous events: first launch and app launch, paywall opened (and from which screen), and anonymous purchase/restore outcome. Each carries only a random statistics ID (not an advertising identifier), app/OS version, device model and locale. Archive names, file lists, file contents and passwords are never sent. Turning statistics off stops sending and deletes the statistics ID. Purchases are processed by Apple.</p>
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
