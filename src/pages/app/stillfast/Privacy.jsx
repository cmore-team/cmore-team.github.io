import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function StillfastPrivacy() {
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
            비움 · StillFast — 간헐적 단식 타이머 &amp; 체중 기록
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약 · Summary</h2>
            <p className="text-gray-400">비움(StillFast)은 회원가입, 광고, 클라우드 서버 없이 모든 단식 기록, 수분 섭취, 체중 추이, 위젯·실시간 현황 데이터 및 PDF/CSV 내보내기를 100% 사용자의 기기 내부에서만 처리합니다. 건강·단식·체중 기록은 어떤 경우에도 외부 서버로 전송되지 않습니다. / StillFast stores and processes all fasting sessions, hydration logs, custom protocols, weight trends, Live Activity/widget snapshots, and PDF/CSV exports strictly on-device with zero accounts, zero ads, and zero cloud uploads.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Apple 건강(HealthKit) 연동 · Apple Health Integration</h2>
            <p className="text-gray-400">사용자가 Apple 건강 체중 양방향 연동을 직접 허용한 경우에만 체중(Body Mass) 항목을 기기 내부에서 읽고 기록합니다. HealthKit 데이터는 외부 서버로 절대 전송되지 않으며, 제3자 공유, 광고, 마케팅, 데이터 마이닝 목적으로 사용되지 않습니다. / When you explicitly grant permission, StillFast reads and writes Body Mass entries locally with Apple Health. HealthKit data never leaves your device and is never shared with third parties or used for advertising or data mining.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">선택적 익명 사용 통계 · Optional Opt-In Telemetry</h2>
            <p className="text-gray-400">기본적으로 꺼져 있으며, 사용자가 설정에서 &lsquo;익명 사용 통계 보내기&rsquo;에 명시적으로 동의한 경우에만 CMORE 자체 1차 수집 서버(telemetry.cmore.dev)로 익명 분석 이벤트를 전송합니다. 수집 항목은 제품 상호작용(기능 실행), 구입 내역(Pro 잠금 해제 여부), 앱이 무작위로 생성한 기기 ID이며, 오직 앱 품질 분석 목적으로만 사용되고 사용자 신원에 연결되거나 추적에 사용되지 않습니다. 단식 시간, 체중, 수분, Apple 건강 데이터, 메모는 절대 전송되지 않습니다. 설정에서 동의를 끄면 즉시 전송이 중단되고 임의 기기 ID가 초기화됩니다. / Disabled by default. Only when explicitly enabled in Settings does StillFast send anonymous analytics events (Product Interaction, Purchase History, and an app-generated random Device ID — not linked to identity, not used for tracking) to CMORE&apos;s first-party server (telemetry.cmore.dev). Fasting logs, weight entries, HealthKit readings, and personal notes are never transmitted.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제 및 데이터 보관 · Purchases &amp; Retention</h2>
            <p className="text-gray-400">비움 Pro 일회성 평생 잠금 해제는 Apple App Store 인앱 결제를 통해 처리되며 개발자는 결제 수단 정보를 수집하지 않습니다. 모든 단식·수분·체중 기록은 기기 내부(App Group 포함)에만 저장되며 앱을 삭제하면 즉시 함께 제거됩니다. / One-time Pro purchases are handled exclusively by Apple&apos;s App Store. All local logs are removed when you delete the app.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">비의료 안내 · Non-Medical Disclaimer</h2>
            <p className="text-gray-400">비움(StillFast)은 개인의 식사 시간 간격과 체중 변화를 기록하는 생활 습관 도구이며, 의학적 조언·진단·치료를 제공하지 않습니다. / StillFast is a personal meal-timing and weight journaling utility and does not provide medical advice, diagnosis, or treatment.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 · Contact</h2>
            <p className="text-gray-400">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
        </div>
      </main>
    </div>
  )
}
