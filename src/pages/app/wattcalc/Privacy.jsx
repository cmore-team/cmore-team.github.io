import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function WattcalcPrivacy() {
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
          <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">전기 계산기</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 (동의형 익명 사용 통계 자사 서버 전환 안내 반영)</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">입력한 값과 저장한 프리셋은 기기를 떠나지 않습니다. 계산은 전부 기기 안에서 처리되며 계정이 없습니다. 사용자가 동의한 경우에만 익명 사용 통계를 CMORE 자체 서버로 보냅니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">입력값과 프리셋은 전송되지 않습니다</h2>
            <p className="text-gray-400">계산에 입력한 값과 저장한 프리셋은 기기 안에서만 처리·저장됩니다. 개발자의 서버나 제3자 서버로 업로드되지 않습니다. 이 앱은 광고 SDK와 크래시 리포팅 SDK를 포함하지 않으며 비행기 모드에서도 모든 계산 기능이 동작합니다(결제와 구매 복원은 인터넷 연결이 필요합니다).</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">기기에 저장되는 정보</h2>
            <p className="text-gray-400">저장한 현장 프리셋, 구매 여부, 앱 설정(햅틱 사용 여부, 익명 사용 통계 동의 상태, 동의한 경우의 익명 통계 ID, 별점 요청 표시 기록)이 기기에 저장됩니다. 앱을 삭제하면 함께 삭제됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제</h2>
            <p className="text-gray-400">구매는 Apple의 App Store 결제를 통해 처리됩니다. 개발자는 결제 수단 정보를 수집하거나 보관하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">아동의 개인정보</h2>
            <p className="text-gray-400">이 앱은 이름·연락처처럼 개인을 식별하는 정보를 수집하지 않으며, 사용자가 동의한 경우에만 아래의 익명 사용 통계를 받습니다. 아동의 개인정보를 별도로 수집하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">익명 사용 통계 (동의 시에만)</h2>
            <p className="text-gray-400">앱 품질을 개선하기 위한 익명 사용 통계를 선택할 수 있습니다. 첫 화면 안내에서 &ldquo;보내기&rdquo;를 누르거나 설정의 &ldquo;익명 사용 통계 보내기&rdquo;를 켠 경우에만 전송하며, 동의하지 않으면 아무것도 보내지 않습니다.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">자체 익명 통계 적용 버전 (1.1.1 이상)</strong> — 외부 분석 SDK를 포함하지 않으며 CMORE 자체 익명 통계 서버(<code className="text-gray-200">telemetry.cmore.dev</code>)로만 전송합니다. 보내는 항목은 앱 실행, 결제 화면 열기(어느 계산기·화면에서 열었는지), 익명 구매·복원 결과(영수증·거래 ID·Apple ID 제외), 기기에서 무작위로 만든 익명 통계 ID(Apple 식별자나 광고 식별자 아님), 앱을 실행할 때마다 새로 만드는 세션 ID, 앱 버전·빌드 번호·OS 버전·기기 모델·로캘, 이벤트 발생 시각입니다. 쿠키·캐시를 남기지 않으며 접속 IP 주소는 저장하지 않습니다.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">이전 버전 (1.1.0 이하)</strong> — 통계 서비스 <a className="text-white underline" href="https://posthog.com/privacy" target="_blank" rel="noopener noreferrer">PostHog</a>(미국 지역 서버)로 앱 실행, 계산기 선택·계산 완료 여부, 구매 화면 열기 이벤트와 무작위 익명 통계 ID, 앱 버전·OS 버전·기기 모델·화면 크기·언어·시간대·네트워크 종류를 전송합니다. 동의하지 않으면 SDK를 시작하지 않으며, PostHog의 자동 수집·화면 녹화·설문·IP 기반 위치 확인(GeoIP)은 모두 꺼 두었고 접속 IP는 저장하지 않습니다.</p>
            <p className="text-gray-400 mt-3"><strong className="text-white">절대 보내지 않는 것</strong> — 입력한 전류·전압·거리·배선 계산 값, 계산 결과, 현장 프리셋과 메모는 어떤 경우에도 기기 밖으로 전송되지 않습니다.</p>
            <p className="text-gray-400 mt-3">설정에서 &ldquo;익명 사용 통계 보내기&rdquo;를 끄면 즉시 전송을 중단하고 이 기기에 저장된 통계 ID를 지웁니다. 다시 켜면 이전과 이어지지 않는 새 ID가 생성됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의</h2>
            <p className="text-gray-400">개인정보 처리에 대한 문의는 <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a> 으로 보내주세요.</p>
          </section>
        </div>
      </main>
    </div>
  )
}
