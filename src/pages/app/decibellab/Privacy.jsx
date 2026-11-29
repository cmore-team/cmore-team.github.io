import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function DecibellabPrivacy() {
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/70 border-b border-white/10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img src={logoWhite} alt="CMORE" className="h-6" />
          </Link>
          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            CMORE
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        <div className="mb-4">
          <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">DecibelLab · 정밀 데시벨 측정·층간소음 기록</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 / Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 11월</p>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">DecibelLab은 어떠한 개인정보나 음성 녹음 파일도 수집하지 않습니다. 계정과 외부 서버가 없으며, 모든 데시벨 계산·기록 저장·PDF/CSV 생성은 사용자의 iPhone 안에서만 오프라인으로 처리됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">마이크 권한 사용 목적</h2>
            <p className="text-gray-400">마이크 입력은 실시간 A-가중 음압 레벨(dB(A))을 메모리에서 수치로 산출하는 용도로만 사용됩니다. 음성 오디오 데이터는 파일로 녹음·보관·전송되지 않고 계산 직후 즉시 폐기됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">수집하지 않는 정보</h2>
            <p className="text-gray-400">개발자는 사용자의 이름, 이메일, 연락처, 위치, 기기 식별자, 광고 식별자, 측정 기록에 접근하지 않습니다. 서드파티 분석 SDK, 광고 SDK, 추적 도구를 포함하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">기기 내 저장 및 파일 내보내기</h2>
            <p className="text-gray-400">사용자가 저장한 데시벨 수치 기록과 메모는 기기 내부에만 보관되며 앱 삭제 시 함께 삭제됩니다. PDF 또는 CSV 내보내기는 사용자가 직접 공유 시트를 실행했을 때만 선택한 앱으로 전달됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">인앱 결제 및 문의</h2>
            <p className="text-gray-400">DecibelLab Pro 평생 잠금 해제는 Apple App Store(StoreKit)를 통해 처리됩니다. 개인정보 관련 문의는 <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a> 으로 연락해 주세요.</p>
          </section>
        </div>
      </main>
    </div>
  )
}
