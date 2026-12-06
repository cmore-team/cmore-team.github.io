import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function StarmapPrivacy() {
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
            별자리 지도 (Star Map) — 오프라인 별·행성 찾기
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">계정·가입이 없고 광고·추적·분석 SDK가 없습니다. 별과 행성 위치는 모두 이 기기 안에서 계산합니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">위치 (기기에서만 사용)</h2>
            <p className="text-gray-400">위치 권한을 허용하면 현재 위도·경도를 하늘 계산에만 쓰며 기기 밖으로 보내지 않습니다. 허용하지 않아도 도시를 직접 골라 쓸 수 있습니다. 나침반·움직임 센서 값도 화면 방향 계산에만 쓰고 저장하거나 전송하지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">ISS 궤도 갱신 (누를 때만)</h2>
            <p className="text-gray-400">국제우주정거장(ISS) 궤도를 새로 받으려고 갱신 버튼을 누를 때만 공개 궤도 데이터 서버(CelesTrak, celestrak.org)에 요청을 보냅니다. 이 요청에는 위치나 개인 정보가 들어가지 않으며, 일반 인터넷 요청처럼 그 서버에 접속 IP 주소가 보일 수 있습니다. 받은 궤도 값과 받은 시각은 기기에만 저장됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제</h2>
            <p className="text-gray-400">결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 받지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">Star Map has no accounts, ads, analytics or tracking SDKs. Star and planet positions are computed on your device. If you allow location, your coordinates are used only for these on-device calculations and never leave the device; you can pick a city instead. Compass and motion data are used only to orient the view and are not stored or sent. Only when you tap refresh for the ISS orbit does the app request public orbital data from CelesTrak (celestrak.org); the request contains no location or personal data, though that server can see your IP address like any web request. Purchases are processed by Apple.</p>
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
