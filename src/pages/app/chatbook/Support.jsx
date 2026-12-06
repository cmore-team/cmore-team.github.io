import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function ChatbookSupport() {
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 지원 · Support</h1>
        <p className="text-gray-500 text-sm mb-12">CMORE iOS Apps</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">문의 안내 · Contact</h2>
            <p className="text-gray-400">대화 가져오기, 날짜·참여자·키워드 필터, PDF 내보내기 또는 앱 내 구입에 관한 문의는 아래 메일로 보내주세요. / For questions about importing chats, filters, PDF export, or purchases, please email us.</p>
            <p className="text-gray-400 mt-3">이메일: <a className="text-white underline" href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a></p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">대화 가져오기 · Importing a Chat</h2>
            <p className="text-gray-400">1) 메신저 대화방 메뉴에서 &ldquo;대화 내보내기&rdquo;를 고릅니다. 2) 텍스트만 보내기를 고릅니다. 사진·파일을 포함하면 .zip 안의 텍스트를 읽습니다. 3) 공유 시트에서 대화 정리를 고르거나, 파일 앱에 저장한 뒤 대화 정리에서 +를 누릅니다. 휴대폰·컴퓨터에서 내보낸 한국어·영어 형식을 .txt 또는 .zip으로 지원합니다. / In your messenger, choose &ldquo;Export chat&rdquo; (text only works best), then pick ChatBook in the share sheet or save the file to Files and tap +. Korean and English exports from phones and computers are supported as .txt or .zip.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">파일이 열리지 않을 때 · If a File Does Not Open</h2>
            <p className="text-gray-400">메신저에서 내보낸 원본 파일을 그대로 열어 주세요. 편집기로 고친 파일은 날짜 줄 형식이 달라져 인식하지 못할 수 있습니다. 계속 안 되면 어떤 메신저·기기에서 내보냈는지 적어 메일로 보내 주세요(대화 내용은 보내지 않아도 됩니다). / Open the original export file. If it still fails, email us which messenger and device you exported from; you do not need to send the chat itself.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">무료와 Pro · Free and Pro</h2>
            <p className="text-gray-400">무료로 대화 1개를 가져와 열람·검색·필터하고 워터마크 PDF를 미리 볼 수 있습니다. Pro는 한 번 결제하는 평생 이용권으로, 대화를 무제한 보관하고 워터마크 없는 PDF를 내보냅니다. 구독이 아니며 자동 갱신되지 않습니다. / Free covers one conversation and a watermarked PDF preview. Pro is a one-time lifetime unlock for unlimited conversations and watermark-free PDF export. It never renews.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">구매 복원 · Restore Purchases</h2>
            <p className="text-gray-400">기기 변경 또는 재설치 후 설정(Settings)이나 결제 화면의 &ldquo;구매 복원(Restore Purchases)&rdquo;을 누르면 평생 이용권이 복원됩니다. 대화 자체는 서버에 없으므로 새 기기로 옮기려면 iPhone 기기 백업으로 복원하거나 원본 파일을 다시 가져오세요. / Tap Restore Purchases in Settings or on the purchase screen. Conversations are not stored on a server, so move them with a device backup or import the original files again.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">안내 · Note</h2>
            <p className="text-gray-400">대화 정리는 특정 메신저 회사와 관련이 없는 독립 앱입니다. / ChatBook is an independent app and is not affiliated with any messenger company.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">개인정보 처리방침 · Privacy Policy</h2>
            <p className="text-gray-400"><Link className="text-white underline" to="/app/chatbook/privacy">개인정보 처리방침 보기 · View Privacy Policy</Link></p>
          </section>
        </div>
      </main>
    </div>
  )
}
