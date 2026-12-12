import { Link } from 'react-router-dom'

const privacySections = [
  ['명함과 사진', '카메라 또는 직접 고른 사진에서 기기 내 문자 인식을 사용합니다. 명함과 인식한 글자, 장소, 메모는 앱 내부에 저장합니다. 원본 사진의 보관 여부는 저장할 때 선택합니다. 개발자 서버로 명함, 사진, 인식 결과를 전송하지 않습니다.'],
  ['Cards and images', 'Recognition runs on the device. The app stores card details, recognized text, groups and notes locally. Keeping the source image is optional. CMORE does not receive card images, text or contact information.'],
  ['연락처와 파일', '사용자가 연락처 추가를 선택하면 시스템 연락처 편집기가 열립니다. 앱은 주소록을 일괄로 읽지 않습니다. CSV에는 모임과 메모가 포함되며 vCard에는 연락처 필드만 포함됩니다. 연락처 동기화, 파일 저장 위치 및 기기 백업은 사용자의 기기 설정과 선택한 서비스에 따라 달라집니다.'],
  ['Contacts and files', 'The system contact editor opens at your request. CardGrove does not import your address book. CSV includes event and note fields. vCard contains contact fields only. Device backups, contact syncing and exported files follow your selected services and settings.'],
  ['선택적 사용 통계', '사용 통계는 기본적으로 꺼져 있습니다. 동의하면 앱 실행, 저장과 내보내기 같은 기능 사용, 구매와 복원 상태, 무작위 기기·세션 식별자, 앱 및 OS 버전, 기기 모델, 언어와 국가를 telemetry.cmore.dev에서 분석합니다. 광고 추적은 하지 않습니다. 설정에서 끄면 전송이 중지되고 기기에 저장된 통계 식별자가 삭제됩니다.'],
  ['Optional analytics', 'Off by default. With consent, CMORE processes app interactions, purchase and restore events, random device and session identifiers, app and OS versions, device model, locale and country at telemetry.cmore.dev to improve the app. No ad tracking. Turning this off in Settings stops new events and clears the local analytics identifier.'],
  ['삭제와 결제 / Deletion and purchases', '앱에서 명함을 삭제할 수 있습니다. 앱 밖에 저장한 파일이나 연락처는 해당 위치에서 따로 삭제하세요. 결제와 복원은 Apple이 처리합니다. Delete cards in the app and separately remove exported files or saved contacts. Apple processes purchases and restores.']
]
const supportSections = [
  ['첫 명함 저장하기', '하단 명함 스캔 버튼으로 촬영하거나 사진 버튼으로 한 장을 가져오세요. 원본과 인식한 내용을 비교하고 만난 장소와 메모를 적은 뒤 저장하세요. 카메라가 없어도 연필 버튼으로 직접 입력할 수 있습니다.'],
  ['Save your first card', 'Scan one card per page or import a photo. Check the suggested fields against the original and add a meeting place and a note. Use the pencil button for manual entry.'],
  ['검색 및 내보내기', '이름, 회사, 모임 또는 메모로 검색하세요. 한 장을 열면 연락처에 추가하거나 파일로 저장할 수 있습니다. 여러 장은 선택 버튼을 눌러 고르고 내보내세요. CSV에는 메모와 모임이 포함되므로 공유 전 확인하세요. 앱을 삭제하기 전 필요한 내용을 내보내세요.'],
  ['Find and export', 'Search by name, company, event or note. Open a card to add it to Contacts or export it for free. Tap Select for a multi-card export. CSV includes notes and events. Check the file before sharing. Export your data before removing the app.'],
  ['구매 복원 / Restore purchases', '여러 명함 내보내기는 구독이 아닌 일회성 구매입니다. 구입 시 사용한 Apple 계정으로 로그인하고 설정에서 구매 복원을 선택하세요. Batch Export is a one-time purchase. With the original Apple Account, open Settings and select Restore Purchases.'],
  ['도움 요청 / Get help', '문의 시 기기 모델, iOS 버전, 문제 발생 단계를 알려주세요. 명함 사진과 개인정보는 보내지 마세요. Include your device model, iOS version and steps to reproduce. Do not send personal data or business card photos.']
]

export default function CardGrove({ privacy = false }) {
  return <main className="min-h-screen bg-[#f6f5ed] text-[#152e29] px-6 py-12">
    <article className="max-w-2xl mx-auto">
      <Link to="/" className="text-sm font-semibold text-[#00574f]">CMORE</Link>
      <h1 className="font-bold text-3xl mt-10 mb-3">명함갈피 · CardGrove</h1>
      <p className="text-lg mb-8">{privacy ? '개인정보 처리방침 · Privacy Policy' : '고객 지원 · Support'}</p>
      {privacy && <p>시행일 / Effective 2026-12-13</p>}
      {(privacy ? privacySections : supportSections).map(([title, body]) =>
        <section className="my-8" key={title}><h2 className="font-bold text-xl mb-2">{title}</h2><p className="leading-7">{body}</p></section>)}
      <footer className="border-t pt-6 flex flex-wrap gap-6 underline">
        <a href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a>
        <Link to={privacy ? '/app/cardgrove/support/' : '/app/cardgrove/privacy/'}>{privacy ? '고객 지원 · Support' : '개인정보 처리방침 · Privacy Policy'}</Link>
      </footer>
    </article>
  </main>
}
