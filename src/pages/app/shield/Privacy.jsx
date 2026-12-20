import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

const APP_STORE_URL = 'https://apps.apple.com/app/id6845894674'

export default function ShieldPrivacy() {
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/70 border-b border-white/10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img src={logoWhite} alt="CMORE" className="h-6" />
          </Link>
          <div className="flex items-center gap-4">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[#4CE3AB] hover:text-white transition-colors"
            >
              App Store
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <Link to="/app/shield" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Shield
            </Link>
          </div>
        </div>
      </nav>
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        <div className="mb-4">
          <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">
            Shield — 딥 포커스 앱 차단
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">선택한 차단 앱 목록과 스크린 타임 토큰, 집중 타이머 기록은 모두 기기 내부에만 저장됩니다. 별도 회원가입이 없으며 광고 SDK나 서드파티 추적 SDK를 일절 포함하지 않습니다. 선택적 익명 사용 통계는 기본값 OFF이며 사용자가 설정에서 직접 켜지 않는 한 어떤 데이터도 전송되지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Apple FamilyControls 및 기기 내 처리</h2>
            <p className="text-gray-400">본 앱은 Apple 공식 FamilyControls(개인 모드), ManagedSettings 및 DeviceActivity 프레임워크를 사용하여 사용자가 직접 선택한 앱·카테고리만 기기 내에서 차단합니다. 선택된 앱 토큰(ApplicationToken, ActivityCategoryToken)은 기기 밖으로 전송되지 않으며 개발자나 제3자에게 공유되지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">선택적 익명 사용 통계 (기본 OFF · 자체 1차 수집)</h2>
            <p className="text-gray-400">사용자가 온보딩 또는 설정 화면에서 명시적으로 동의(기본값 OFF)한 경우에만 CMORE 자체 1차 수집 서버(telemetry.cmore.dev)로 개인 식별이 불가능한 익명 퍼널 이벤트(제품 상호작용, 구매 이력 상태, 익명 무작위 기기 ID · ProductInteraction, PurchaseHistory, DeviceID)를 전송할 수 있습니다. 개인정보(이메일·이름·IP 주소·거래 ID·IDFA/IDFV)와 선택한 차단 앱 토큰은 절대 수집하지 않으며, 추적(Tracking)이나 사용자 신원 연결에 사용하지 않습니다. 설정에서 통계를 끄는 즉시 로컬 무작위 ID가 삭제되고 진행 중인 요청이 취소됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">선택적 Mac 연동 (Pen 2 E2EE 릴레이) 및 카메라 권한</h2>
            <p className="text-gray-400">사용자가 원할 경우 카메라로 본인 Mac의 페어링 QR 코드를 스캔하여 Mac 앱과 집중 세션을 동기화할 수 있습니다. 카메라 영상은 QR 인식 목적으로만 기기 내에서 처리되며 저장·전송되지 않습니다. 릴레이 통신은 종단간 암호화(ChaCha20-Poly1305)되어 중계 서버는 내용을 열람할 수 없습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제 및 개인정보 미수집</h2>
            <p className="text-gray-400">결제는 Apple App Store(StoreKit 2)를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 수집하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">Shield — Deep Focus Blocker does not sell or track personal data and includes zero third-party advertising or analytics SDKs. All Apple FamilyControls / Screen Time selections (ApplicationToken and ActivityCategoryToken), focus timers, and daily block statistics stay strictly on your iPhone. Optional first-party anonymous usage telemetry (telemetry.cmore.dev) is OFF by default; only if you explicitly opt in within Onboarding or Settings will Shield send non-linked, non-tracking analytics events (ProductInteraction, PurchaseHistory, random DeviceID) with zero PII, zero IP logging, zero transaction IDs, and zero blocked-app tokens. Turning analytics off immediately deletes the random client ID and cancels in-flight requests. Optional Mac companion syncing uses end-to-end encryption (ChaCha20-Poly1305) so the relay cannot read session data. Camera access is used solely on-device to scan your own Mac pairing QR code and is never stored or uploaded.</p>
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
