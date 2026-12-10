import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function BlurshieldPrivacy() {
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
            가림 · BlurShield — 100% 오프라인 자동 모자이크 · GPS 삭제
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약 · Summary</h2>
            <p className="text-gray-400">가림(BlurShield)은 Apple Vision 얼굴·번호판·연락처 감지, 모자이크·블러 처리 및 EXIF GPS 메타데이터 삭제를 100% 사용자의 iPhone·iPad 내부에서만 처리합니다. 사진과 인식된 영역 정보는 외부 서버로 절대 전송되지 않습니다. / BlurShield performs all face, license plate, and sensitive-text detection, redaction masking, and EXIF GPS stripping strictly on-device with zero ads and zero cloud uploads.</p>
          </section>
          <section id="face-data">
            <h2 className="text-xl font-semibold text-white mb-3">얼굴 데이터 처리 안내 · Face Data Collection, Use, Sharing &amp; Retention</h2>
            <p className="text-gray-400">가림(BlurShield)은 얼굴 데이터를 수집, 저장, 공유하지 않습니다. 얼굴 감지는 사용자가 선택한 사진에서 얼굴 영역을 자동으로 가리기(모자이크·블러·블랙 바) 위해서만 Apple Vision 프레임워크(VNDetectFaceRectanglesRequest)를 통해 기기 내 메모리(RAM)에서만 일시적으로 실행됩니다. 얼굴 특징점(랜드마크), 생체 템플릿, 신원 식별 정보는 일절 추출하거나 저장하지 않습니다. 감지된 사각형 좌표는 편집 화면이 열려 있는 동안에만 기기 메모리에 일시 존재하며, 편집을 마치거나 앱을 닫는 즉시 메모리에서 완전히 폐기됩니다. 얼굴 데이터 및 원본 사진은 개발자 서버나 제3자에게 절대 전송·공유·공개되지 않으며, 사용자가 명시적으로 저장을 요청한 가림 처리 완료 이미지에만 적용되어 사용자의 기기 사진 보관함에 저장됩니다.</p>
            <p className="text-gray-400 mt-3">BlurShield does not collect, store, or share face data. When a user selects a photo for privacy redaction, the app uses Apple&apos;s on-device Vision framework (VNDetectFaceRectanglesRequest) solely to detect temporary rectangular bounding boxes around faces so the user can apply blur, pixelation, or censor bars. BlurShield does not extract facial landmarks, biometric identifiers, or identity data. Detected bounding-box coordinates exist only ephemerally in device memory (RAM) during the active editing session and are discarded immediately when the user clears the editor or closes the app (zero retention). Face data and user photos are never stored on disk, never uploaded to any server, and never shared with or disclosed to any third party. Only the final redacted image explicitly exported by the user is saved locally to the user&apos;s device.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">선택적 익명 사용 통계 · Optional Opt-In Telemetry</h2>
            <p className="text-gray-400">사용자가 설정에서 명시적으로 동의한 경우에만 개인 식별이 불가능한 기능 사용 횟수를 CMORE 자체 1차 수집 서버(telemetry.cmore.dev)로 전송할 수 있습니다. 사진, 얼굴 데이터, 인식 텍스트는 절대 포함되지 않습니다. / Only if explicitly enabled by the user in Settings, anonymous feature counts may be sent to CMORE&apos;s first-party endpoint (telemetry.cmore.dev). Photos, face data, and detected text are never included.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">데이터 보관 및 삭제 · Retention &amp; Deletion</h2>
            <p className="text-gray-400">임시 생성된 모자이크 파일은 기기 내에서만 보관되며 앱 삭제 시 즉시 제거됩니다.</p>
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
