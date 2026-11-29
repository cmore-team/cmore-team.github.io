import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function DecibellabSupport() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 / Support</h1>
        <p className="text-gray-500 text-sm mb-12">DecibelLab — Precision dB(A) Sound Level Meter &amp; Noise Log</p>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">앱 소개</h2>
            <p className="text-gray-400">DecibelLab은 iPhone 내장 마이크에 IEC 61672 A-가중 필터를 적용해 실시간 소음도(dB(A)), 1분 등가소음도(Leq), 최고소음도(Lmax), 최저소음도(Lmin)를 측정하고 기록하는 오프라인 소음 측정기입니다. 공동주택 층간소음 기준(주간·야간) 및 WHO 기준과 비교해 시간별 초과 기록과 A4 리포트를 정리할 수 있습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">자주 묻는 질문</h2>
            <p className="text-gray-400"><strong className="text-white">Q. 음성이나 대화가 녹음되어 저장되나요?</strong><br/>아니요. DecibelLab은 마이크 입력에서 실시간 음압 수치(dB)만 메모리에서 계산하고 오디오 파일은 저장하거나 외부로 전송하지 않습니다.</p>
            <p className="text-gray-400 mt-4"><strong className="text-white">Q. 스마트폰 측정값이 공인 소음계와 같나요?</strong><br/>스마트폰 마이크 특성상 ±2~3dB 오차가 있을 수 있으며, 설정의 보정(-10dB ~ +10dB) 기능으로 기준 소음계에 맞춰 조정할 수 있습니다. 본 앱의 측정 기록과 PDF 리포트는 일상 확인 및 상담 참고용이며, 법적 효력이 필요한 공인 측정은 국가공인 소음측정기를 이용해 주세요.</p>
            <p className="text-gray-400 mt-4"><strong className="text-white">Q. 무료 버전과 Pro의 차이는 무엇인가요?</strong><br/>실시간 A-가중 게이지, Fast/Slow 응답, 60초 파형 그래프, 마이크 보정, 층간소음·WHO 기준표, 측정 기록 3건 저장은 광고 없이 무료입니다. DecibelLab Pro 1회 평생 결제(구독 없음 · 가족 공유 지원)로 무제한 기록 저장, A4 인쇄용 소음 리포트 PDF, CSV 시계열 데이터 내보내기를 열 수 있습니다. 구매 복원은 설정에서 가능합니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 / Contact</h2>
            <p className="text-gray-400">오류 제보나 기능 제안은 <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a> 으로 보내주세요. 영업일 기준 2일 이내에 답변드립니다.</p>
          </section>
        </div>
      </main>
    </div>
  )
}
