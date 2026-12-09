import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function LeafluxPrivacy() {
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
            잎빛 · LeafLux — 오프라인 광학 조도계 &amp; 흙체크 식물 관리
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약 · Summary</h2>
            <p className="text-gray-400">잎빛(LeafLux)은 카메라 광학 노출값(EV100→Lux/FC) 조도 측정, 식물 흙체크·물주기 기록, 방별 채광 구역, 사진 및 성장 카드 생성을 100% 사용자의 기기 내부에서만 처리합니다. 카메라 영상, 식물 사진, 관리 일지는 외부 서버로 절대 전송되지 않습니다. / LeafLux computes camera optical Lux/Foot-Candles and stores all plant care logs, soil-check cycles, room light zones, and portraits strictly on-device with zero accounts and zero cloud uploads.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">카메라 및 사진 권한 · Camera &amp; Photos Access</h2>
            <p className="text-gray-400">카메라 권한은 실시간 실내 광량(Lux/FC) 측정을 위해 노출 메타데이터만 읽는 용도로만 사용되며 영상은 녹화·저장·전송되지 않습니다. 사진 보관함 권한은 식물 프로필 사진을 고르거나 성장 카드를 저장할 때만 선택적으로 사용됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">선택적 익명 사용 통계 · Optional Opt-In Telemetry</h2>
            <p className="text-gray-400">사용자가 설정에서 명시적으로 동의한 경우에만 개인 식별이 불가능한 기능 사용 횟수를 CMORE 자체 1차 수집 서버(telemetry.cmore.dev)로 전송할 수 있습니다. 식물 목록, 사진, 메모는 절대 포함되지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">데이터 보관 및 삭제 · Retention &amp; Deletion</h2>
            <p className="text-gray-400">모든 식물 기록과 사진은 기기 내부에만 저장되며 앱 삭제 시 즉시 제거됩니다.</p>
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
