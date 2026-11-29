import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function BakescaleSupport() {
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/70 border-b border-white/10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center"><img src={logoWhite} alt="CMORE" className="h-6" /></Link>
          <Link to="/" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"><ArrowLeft className="w-4 h-4" />CMORE</Link>
        </div>
      </nav>
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        <div className="mb-4"><span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">BakeScale · 베이커스 퍼센트·팬 환산</span></div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 / Support</h1>
        <p className="text-gray-500 text-sm mb-12">BakeScale — Baker&apos;s Percentage &amp; Pan Size Converter</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">앱 소개</h2>
            <p className="text-gray-400">BakeScale은 밀가루 총량(100%)을 기준으로 모든 재료의 베이커스 퍼센트와 실제 수분율(Hydration %)을 자동 계산하고, 원형·사각·식빵틀 팬 크기가 바뀔 때 배합 배율을 즉시 환산해 주는 오프라인 제빵 계산기입니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">자주 묻는 질문</h2>
            <p className="text-gray-400"><strong className="text-white">Q. 르방(천연발효종) 수분도 전체 수분율에 반영되나요?</strong><br/>네. 재료의 수분 함량 비율을 함께 반영해 사워도우·치아바타의 실제 최종 수분율(%)을 정확하게 계산합니다.</p>
            <p className="text-gray-400 mt-4"><strong className="text-white">Q. 무료 버전과 Pro의 차이는 무엇인가요?</strong><br/>실시간 베이커스 퍼센트 배율 조절, 수분율 계산, g/oz 단위 전환, 레시피 3개 저장은 광고 없이 무료입니다. BakeScale Pro 1회 평생 결제(구독 없음 · 가족 공유 지원)로 무제한 레시피 저장·복제, 다중 팬 형상 환산기, A4 주방 출력용 배합표 PDF 카드 내보내기를 열 수 있습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 / Contact</h2>
            <p className="text-gray-400">문의 사항은 <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a> 으로 보내주세요. 영업일 기준 2일 이내에 답변드립니다.</p>
          </section>
        </div>
      </main>
    </div>
  )
}
