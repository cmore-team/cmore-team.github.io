import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function SpanmarkPrivacy() {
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
            눈금 · SpanMark — AR 레이저 줄자 · 규격 판정 · 1:1 물리 캘리퍼스
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약 · Summary</h2>
            <p className="text-gray-400">눈금(SpanMark)은 회원가입, 광고, 외부 클라우드 업로드 없이 모든 ARKit/LiDAR 공간 계측, 2축 수평계, 1:1 화면 캘리퍼스, 사진 후측정, 공간별 실측 보관함 및 PNG·A4 PDF·CSV 내보내기를 100% 사용자의 기기 내부에서만 처리합니다. 카메라 영상, 실내 사진, 치수, 메모, 공간 폴더명은 절대 외부 서버로 전송되지 않습니다. / SpanMark processes all ARKit/LiDAR measurements, 2-axis level readings, 1:1 caliper data, photo scaling, room vault storage, and PNG/PDF/CSV exports 100% on-device with zero accounts, zero ads, and zero uploads.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">카메라·모션·사진 보관함 권한 · Camera, Motion &amp; Photos</h2>
            <p className="text-gray-400">카메라 권한은 ARKit/LiDAR 실시간 거리·면적·높이·3D 계측에만 사용됩니다. 모션 센서 권한은 2축 레이저 수평계와 90° 직각 스냅 계산에만 기기 내에서 사용됩니다. 사진 보관함에서 불러온 이미지는 시스템 사진 선택기(PhotosPicker)로 선택한 1장만 기기 내에서 처리하며, 증빙 이미지를 저장할 때만 사진 저장 권한을 요청합니다. / Camera access is used exclusively for on-device ARKit/LiDAR measurement. Motion sensors power the on-device 2-axis level and ortho snap. Imported photos use Apple&apos;s private PhotosPicker, and save permission is requested only when exporting proof images.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">선택적 익명 사용 통계 · Optional Opt-In Telemetry</h2>
            <p className="text-gray-400">기본적으로 꺼져 있으며, 사용자가 도구·설정에서 &lsquo;익명 사용 통계 공유&rsquo;에 명시적으로 동의한 경우에만 CMORE 자체 1차 수집 서버(telemetry.cmore.dev)로 익명 분석 이벤트를 전송합니다. 수집 항목은 제품 상호작용(기능 실행), 구입 내역(Pro 잠금해제 여부), 앱이 무작위로 생성한 기기 ID이며, 오직 앱 품질 분석 목적으로만 사용되고 사용자 신원에 연결되거나 추적에 사용되지 않습니다. 접속 IP 주소, 카메라 프레임, 실내 사진, 치수, 메모, 공간 이름은 절대 수집하지 않습니다. 동의를 끄면 즉시 전송이 중단되고 임의 기기 ID가 삭제됩니다. / Disabled by default. Only when explicitly enabled in Settings does SpanMark send anonymous analytics events (Product Interaction, Purchase History, and an app-generated random Device ID — not linked to identity, not used for tracking) to CMORE&apos;s first-party server (telemetry.cmore.dev). Client IP addresses, camera frames, room photos, measurements, and notes are never collected. Turning it off immediately stops transmission and deletes the random ID.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제 및 데이터 보관 · Purchases &amp; Retention</h2>
            <p className="text-gray-400">눈금 Pro 일회성 평생 잠금해제는 Apple App Store 인앱 결제를 통해 처리되며 개발자는 결제 수단 정보를 수집하지 않습니다. 모든 실측 기록과 사진은 기기 내부에만 저장되며 앱을 삭제하면 즉시 함께 제거됩니다. / One-time Pro purchases are processed solely by Apple&apos;s App Store. All local logs and proof images are removed when you delete the app.</p>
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
