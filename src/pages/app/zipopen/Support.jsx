import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function ZipopenSupport() {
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
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20 break-keep">
        <div className="mb-4">
          <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">
            압축 해제 (Unzip) — 광고 없는 zip·rar·7z
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">zip·7z·RAR 열기와 풀기, 암호 파일, zip 만들기, 앱 내 구입에 관한 문의는 아래 메일로 보내주세요. 열리지 않는 파일이 있으면 파일 형식과 크기, 어디서 받았는지 적어 주시면 원인을 찾는 데 도움이 됩니다. / For questions about opening or extracting zip, 7z and RAR files, password-protected archives, creating zips, or purchases, please email us. If a file will not open, tell us its format, size and where it came from.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">파일 여는 법 · Opening Files</h2>
            <p className="text-gray-400">파일 앱이나 메일·메신저에서 압축 파일을 길게 누르고 공유 › &ldquo;압축 해제&rdquo;를 고르면 바로 열립니다. 앱 안의 &ldquo;파일 열기&rdquo;로 골라도 됩니다. 푼 파일은 파일 앱의 &ldquo;나의 iPhone › 압축 해제&rdquo; 폴더에 저장됩니다. / Share an archive from Files, Mail or a messenger and choose Unzip, or tap Open File in the app. Extracted files are saved in Files › On My iPhone › Unzip.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료와 평생 이용권 · Free and Lifetime Unlock</h2>
            <p className="text-gray-400">일반 zip 풀기와 zip 만들기는 무료입니다(파일 하나 200MB까지). 평생 이용권은 한 번 결제하면 암호 zip, 7z, RAR 풀기, 200MB가 넘는 파일, 여러 파일 한 번에 풀기와 폴더째 압축을 열어 줍니다. 구독이 아닙니다. / Plain zip extraction and zip creation are free (up to 200 MB per file). The one-time lifetime unlock adds password zips, 7z, RAR, files over 200 MB, batch extraction and whole-folder zips. It is not a subscription.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">위험한 경로 건너뛰기 · Unsafe Paths</h2>
            <p className="text-gray-400">압축 파일 안에 &ldquo;../&rdquo;처럼 지정한 폴더 밖에 파일을 쓰려는 항목이나 링크 파일이 있으면 풀지 않고 건너뛰며, 건너뛴 항목은 결과 화면에 표시합니다. / Entries that try to write outside the chosen folder (such as &ldquo;../&rdquo;) and link entries are skipped and listed on the result screen.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">기기 변경 또는 재설치 후 설정(Settings)이나 결제 화면의 &ldquo;구매 복원(Restore Purchases)&rdquo;을 누르면 평생 이용권이 복원됩니다. / After reinstalling or switching devices, tap Restore Purchases in Settings or on the purchase screen to restore the lifetime unlock.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/zipopen/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
