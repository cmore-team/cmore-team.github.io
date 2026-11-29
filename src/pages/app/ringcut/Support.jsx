import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function RingcutSupport() {
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/70 border-b border-white/10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center"><img src={logoWhite} alt="CMORE" className="h-6" /></Link>
          <Link to="/" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"><ArrowLeft className="w-4 h-4" />CMORE</Link>
        </div>
      </nav>
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        <div className="mb-4"><span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">RingCut · 아이폰 벨소리·오디오 편집</span></div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 / Support</h1>
        <p className="text-gray-500 text-sm mb-12">RingCut — iPhone Ringtone Maker &amp; Waveform Trimmer</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">앱 소개</h2>
            <p className="text-gray-400">RingCut은 파일 앱의 오디오나 사진 앱 동영상에서 음원을 추출해 0.1초 단위로 정밀하게 자르고, 페이드 인·아웃을 적용해 아이폰 벨소리(M4R/M4A)로 내보내는 오프라인 오디오 편집기입니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">자주 묻는 질문</h2>
            <p className="text-gray-400"><strong className="text-white">Q. 아이폰 벨소리로 설정하는 방법이 궁금해요.</strong><br/>RingCut에서 30초 이내로 자른 클립을 내보낸 뒤 Apple GarageBand 앱에서 불러와 ‘공유 → 벨소리’로 등록하면 바로 아이폰 벨소리로 지정할 수 있습니다. 앱 내부에도 단계별 안내가 포함되어 있습니다.</p>
            <p className="text-gray-400 mt-4"><strong className="text-white">Q. 무료 버전과 Pro의 차이는 무엇인가요?</strong><br/>오디오 파형 컷 편집, 구간 미리듣기, 30초 벨소리 내보내기, 샘플 클립 3개 보관은 광고 없이 무료입니다. RingCut Pro 1회 평생 결제(구독 없음 · 가족 공유 지원)로 동영상 음원 추출, 페이드 인·아웃·볼륨 부스트, 30초 초과 무제한 클립 내보내기 및 무제한 보관을 열 수 있습니다.</p>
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
