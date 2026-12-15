import { Link } from 'react-router-dom'
import guides from './guides.json'

export default function ProductGuide({ slug, page }) {
  const info = guides[slug]
  const privacy = page === 'privacy'
  const help = [
    ['사용 방법', info.krSupport],
    ['Getting started', info.enSupport],
    ['구매 복원 · Restore', '구입한 Apple 계정으로 로그인한 뒤 앱 설정에서 구매 복원을 선택하세요. 구독은 기기의 Apple 계정에서 관리하세요. To restore, sign in with the original Apple Account and use Restore Purchases in Settings. Manage any subscription in your Apple Account.'],
    ['문의 · Contact', '기기와 OS 버전, 문제를 재현할 수 있는 단계만 보내세요. 개인 일지나 명단은 첨부하지 마세요. Please send only the device, OS version and steps to reproduce. Omit personal information.']
  ]
  const policy = [
    ['기기 내 정보', '입력한 내용과 기록은 기기에서 처리합니다. 앱은 이 내용을 CMORE에 전송하지 않습니다. 사용자가 직접 파일을 내보내거나 공유한 사본과 기기 백업은 선택한 서비스에서 관리됩니다.'],
    ['Your data', 'Input and history are processed on device. The app does not send your content to CMORE. Copies you export or share and device backups follow the settings of your selected services.'],
    ['익명 사용 통계', '기본값은 꺼짐입니다. 설정에서 허용하면 기능 사용, 결제 및 복원 상태, 무작위 기기·세션 식별자, 앱·OS 버전, 기기 모델, 국가와 언어를 telemetry.cmore.dev에서 분석 목적으로 처리합니다. 광고 추적이나 개인 식별에 사용하지 않습니다. 끄면 새 이벤트 전송이 중지되고 기기의 통계 ID를 지웁니다.'],
    ['Optional analytics', 'Off by default. When enabled, feature usage, purchase and restore status, random device and session IDs, app and OS versions, device model, country and locale are processed at telemetry.cmore.dev for analytics. No ad tracking. Disable in Settings to stop collection and clear the local analytics identifier.'],
    ['삭제와 결제 · Deletion and purchases', '앱을 삭제하면 기기 내 앱 자료가 사라집니다. 별도 사본은 저장한 곳에서 삭제하세요. 결제와 복원은 Apple에서 처리합니다. Delete the app to remove local data. Remove exported copies separately. Apple processes purchases and restores.']
  ]
  if (slug === 'pawrota') policy.push(['알림 · Reminders', '알림은 허용한 기기에서만 예약됩니다. Reminders are scheduled locally with permission.'])
  if (slug === 'entryloom') policy.push(['잠금 · Lock', '인증은 기기에서 처리됩니다. 내보낸 텍스트 파일은 잠기지 않습니다. Device authentication is handled by the system. Exported text is not locked.'])
  if (slug === 'solguard') policy.push(['위치 권한 없음 및 알림 · No GPS & Reminders', '선가드는 GPS 위치 권한을 요청하지 않습니다. 선택한 도시, 직접 좌표, 가족 피부 프로필과 선크림 기록은 기기 내부에만 저장되며, 덧바르기 알림은 허용한 기기에서만 로컬로 예약됩니다. SolGuard never requests GPS or CoreLocation access. Selected cities, custom coordinates, skin profiles and sunscreen logs stay on device, and reapply reminders are scheduled locally only when permitted.'])
  return <main className="min-h-screen bg-slate-950 text-slate-100 px-6 py-14">
    <article className="max-w-2xl mx-auto">
      <Link className="tracking-widest text-cyan-300" to="/">CMORE</Link>
      <h1 className="font-bold text-3xl mt-8">{info.ko} · {info.name}</h1>
      <p className="mt-2 text-slate-300">{privacy ? '개인정보 처리방침 · Privacy Policy' : '지원 · Support'}</p>
      {(privacy ? policy : help).map(([heading, text]) =>
        <section key={heading} className="my-8"><h2 className="text-xl font-bold mb-2">{heading}</h2><p className="leading-7 text-slate-200">{text}</p></section>)}
      <footer className="border-t border-slate-700 pt-6 flex flex-wrap gap-6 underline">
        <a href="mailto:hunny3790@gmail.com">hunny3790@gmail.com</a>
        <Link to={'/app/' + slug + (privacy ? '/support/' : '/privacy/')}>{privacy ? '지원 · Support' : '개인정보 · Privacy'}</Link>
      </footer>
    </article>
  </main>
}
