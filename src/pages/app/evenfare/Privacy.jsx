import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function EvenfarePrivacy() {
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
            Evenfare (정산티켓) — 오프라인 다통화 여행 가계부·더치페이 정산
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">여행, 멤버 이름, 지출, 환율, 정산·송금 기록은 이 기기 안에만 저장됩니다. 계정·가입이 없고 광고·추적 SDK가 없으며, 여행 데이터를 서버로 보내지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">여행 기록 (기기에만 저장)</h2>
            <p className="text-gray-400">기록은 이 기기의 앱 저장 공간(Application Support)에만 보관되며 개발자는 열람할 수 없습니다. 서버 전송이나 클라우드 동기화는 없습니다. 다만 사용자가 켜 둔 iPhone 기기 백업(iCloud 백업 또는 Finder 백업)에는 다른 앱 데이터처럼 포함될 수 있으며, 이 백업은 Apple 계정·기기 암호로 보호되고 개발자는 접근할 수 없습니다. 앱을 삭제하면 이 기기의 기록은 삭제됩니다.</p>
            <p className="text-gray-400 mt-3">정산 영수증 이미지(PNG), CSV, 여행 백업 파일(JSON)은 사용자가 공유 버튼을 눌러 보낼 곳을 직접 고를 때만 기기 밖으로 나갑니다. 공유 시트에서 &ldquo;이미지 저장&rdquo;을 고를 때만 사진 보관함에 저장하며, 사진을 읽지는 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">참고 환율 받기</h2>
            <p className="text-gray-400">앱에는 날짜가 표시된 기본 참고 환율표가 들어 있습니다. 사용자가 &ldquo;최신 환율 받기&rdquo;를 누를 때만 공개 환율 서비스 ExchangeRate-API(<code className="text-gray-200">open.er-api.com</code>)에 환율표를 요청하며, 이 요청에는 여행·지출 데이터가 전혀 포함되지 않습니다. 해당 서비스는 일반적인 웹 요청처럼 접속 IP 주소를 처리할 수 있습니다. 받은 환율표는 기기에 저장되어 이후 오프라인에서 쓰입니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">익명 사용 통계 (동의 시에만)</h2>
            <p className="text-gray-400">첫 화면 안내에서 &ldquo;보내기&rdquo;를 누르거나 설정의 &ldquo;익명 사용 통계 보내기&rdquo;를 켠 경우에만 CMORE 자체 통계 서버(<code className="text-gray-200">telemetry.cmore.dev</code>)로 다음 익명 이벤트만 보냅니다: 첫 실행·앱 실행, 결제 화면 열기(어느 화면에서 열었는지), 익명 구매·복원 결과(영수증·거래 ID·Apple ID 제외), 여행 만들기, 지출 저장(분배 방식: N분의 1·비율·금액 지정), 영수증 이미지·CSV·여행 백업 내보내기, 여행 백업 가져오기. 각 이벤트에는 기기에서 무작위로 만든 통계 ID(광고 식별자 아님), 앱·OS 버전, 기기 모델, 로캘만 붙습니다. 외부 분석 SDK는 없고 접속 IP 주소는 저장하지 않습니다. 설정에서 끄면 즉시 전송을 멈추고 통계 ID를 지웁니다.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">절대 보내지 않는 것</strong> — 여행 이름, 멤버 이름, 금액, 통화, 메모, 정산 결과는 어떤 경우에도 전송되지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 받지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">Evenfare is an offline group travel expense ledger. Trips, member names, expenses, exchange rates and settle-up records are stored only on your device; there are no accounts, ads or third-party tracking SDKs, and trip data is never sent to a server or synced to a cloud service. Records can be included in the device backups you enable (iCloud Backup or a Finder backup), which Apple protects and the developer cannot access. Receipt images, CSV files and trip backup files leave the device only when you choose a destination in the share sheet; the photo library is written to only when you pick Save Image.</p>
            <p className="text-gray-400 mt-3">The app ships with a dated reference rate table. Only when you tap Download latest does it request a public rate table from ExchangeRate-API (open.er-api.com); the request contains no trip data, and that service may process your IP address like any web request. The table is cached for offline use.</p>
            <p className="text-gray-400 mt-3">Optional anonymous usage statistics are sent to CMORE&apos;s own server (telemetry.cmore.dev) only after you opt in, and only these anonymous events: first launch and app launch, paywall opened (and from which screen), anonymous purchase/restore outcome, trip created, expense saved (with its split mode: equal, shares or exact), receipt image / CSV / trip backup exported, and trip backup imported. Each carries only a random statistics ID (not an advertising identifier), app/OS version, device model and locale. Trip names, members, amounts, currencies and notes are never sent. Purchases are processed by Apple.</p>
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
