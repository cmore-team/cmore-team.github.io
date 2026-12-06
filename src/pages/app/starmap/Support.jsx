import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function StarmapSupport() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">나침반 보정 · Compass Calibration</h2>
            <p className="text-gray-400">하늘 화면이 실제 방향과 어긋나면 폰을 공중에서 8자 모양으로 몇 번 돌려 주세요. 자석·금속 근처, 차 안에서는 방향이 틀어질 수 있습니다. / If the sky view is misaligned, wave the phone in a figure-8 a few times and move away from magnets, metal, or cars.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">인터넷 없이 쓰기 · Offline</h2>
            <p className="text-gray-400">별·별자리·행성·달 위치는 인터넷 없이 계산됩니다. ISS 위치는 마지막으로 받은 궤도 값으로 계산하며, 갱신 시각을 화면에 함께 보여 줍니다. 7일이 지나면 위치가 부정확할 수 있으니 인터넷이 될 때 갱신해 주세요. / Everything works offline. The ISS uses the last downloaded orbit and shows when it was updated; refresh it after 7 days.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">평생 이용권 · Lifetime Pro</h2>
            <p className="text-gray-400">Pro는 한 번 결제하면 계속 쓰는 평생 이용권이며 자동으로 갱신되지 않습니다. 새 iPhone에서는 Pro 화면의 구매 복원을 눌러 주세요. / Pro is a one-time purchase that never renews. Use Restore Purchases on a new iPhone.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">데이터 출처 · Data Credits</h2>
            <p className="text-gray-400">별 데이터: Yale Bright Star Catalogue 5판 (NASA HEASARC 공개 데이터). 별자리 선: d3-celestial (Olaf Frohn, BSD-3-Clause). / Stars: Yale Bright Star Catalogue, 5th ed. (NASA HEASARC). Constellation lines: d3-celestial (BSD-3-Clause).</p>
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
