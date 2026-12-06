import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function ChatbookPrivacy() {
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
            ChatBook (대화 정리) — 대화 내보내기·PDF
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">개인정보 처리방침 · Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">시행일: 2026년 12월 · Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">한 줄 요약</h2>
            <p className="text-gray-400">대화 정리는 어떤 개인정보도 수집하지 않습니다. 가져온 대화와 만든 PDF는 이 기기 안에서만 처리되고, 계정·서버·분석 도구·광고가 없습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">가져온 대화 (기기에만 저장)</h2>
            <p className="text-gray-400">메신저의 &ldquo;대화 내보내기&rdquo;로 저장한 .txt 또는 .zip 파일은 사용자가 공유 시트나 파일 앱에서 직접 고를 때만 앱으로 들어옵니다. 파일은 이 iPhone 안에서만 읽고 날짜별로 정리하며, 정리한 대화는 이 기기의 앱 저장 공간(Application Support)에 대화마다 파일 하나로 보관됩니다. 서버 전송이나 클라우드 동기화는 없고 개발자는 열람할 수 없습니다. 다른 앱에서 &ldquo;열기&rdquo;로 넘어올 때 iOS가 만든 임시 사본은 가져온 뒤 지우며, 원래 내보내기 파일은 건드리지 않습니다.</p>
            <p className="text-gray-400 mt-3">사용자가 켜 둔 iPhone 기기 백업(iCloud 백업 또는 Finder 백업)에는 다른 앱 데이터처럼 포함될 수 있으며, 이 백업은 Apple 계정·기기 암호로 보호되고 개발자는 접근할 수 없습니다. 앱에서 대화를 지우거나 설정의 &ldquo;모든 대화 삭제&rdquo;를 누르면 이 기기에서 삭제되고, 앱을 삭제해도 함께 삭제됩니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">PDF 내보내기</h2>
            <p className="text-gray-400">PDF는 기기 안에서 만들어지며, 사용자가 공유 버튼을 눌러 보낼 곳을 직접 고를 때만 기기 밖으로 나갑니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">수집하지 않는 것</h2>
            <p className="text-gray-400">대화 정리는 사용 통계, 광고 식별자, 위치, 연락처를 포함해 어떤 데이터도 수집하거나 전송하지 않습니다. 앱은 메시지를 주고받지 않고, 사용자가 이미 내보낸 파일만 정리합니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">결제</h2>
            <p className="text-gray-400">평생 이용권 결제는 Apple App Store를 통해서만 처리되며 개발자는 결제 수단이나 개인 식별 정보를 받지 않습니다.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Privacy Policy (English)</h2>
            <p className="text-gray-400">ChatBook collects no personal data. A chat export (.txt or .zip) enters the app only when you choose it from the share sheet or the Files app. It is read and organized on your iPhone, and each conversation is stored as one file in the app&apos;s storage on your device. Nothing is sent to a server or synced to a cloud service, and the developer cannot see it. The temporary copy iOS makes when another app hands over a file is removed after import; your original export file is not changed.</p>
            <p className="text-gray-400 mt-3">Your conversations can be included in the device backups you enable (iCloud Backup or a Finder backup), which Apple protects and the developer cannot access. Deleting a conversation, using &ldquo;Delete all conversations&rdquo; in Settings, or deleting the app removes them from the device. PDFs are created on the device and leave it only when you choose a destination in the share sheet. ChatBook has no account, no analytics, no ads and no tracking, and it does not send or receive messages. Purchases are processed by Apple.</p>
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
