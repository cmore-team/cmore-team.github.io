import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function BalanceliftPrivacy() {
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
            BalanceLift: Posture Check
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Privacy Policy · 隐私政策 · 隱私權政策 · गोपनीयता नीति</h1>
        <p className="text-gray-500 text-sm mb-12">Effective: December 2026</p>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Summary</h2>
            <p className="text-gray-400 mt-3">BalanceLift has no accounts, no ads, and no tracking SDKs. Your movement test results, workouts, plans, and progress or posture photos are stored on your device. Posture analysis runs on your device; photos are never uploaded to us.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Data stored on your device and in your iCloud</h2>
            <p className="text-gray-400 mt-3">Test results, workout history, and photos you add are saved on your device. If iCloud is on, BalanceLift backs them up to your own private iCloud (CloudKit private database). That backup belongs to your Apple Account; we cannot see or access it. You can turn iCloud backup off in iOS Settings, and deleting the app removes the local copy.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Camera and photos</h2>
            <p className="text-gray-400 mt-3">The camera and photo picker are used only when you choose to take or pick a photo for a posture scan or progress log. Body landmarks are detected on-device with Apple frameworks. Photos are not sent to any server operated by us.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Optional anonymous usage statistics</h2>
            <p className="text-gray-400 mt-3">If you opt in, the app sends anonymous usage events (for example: app opened, paywall shown, purchase or restore completed) with a random install identifier to our own server (telemetry.cmore.dev) to improve the app. These events contain no name, email, photos, or test results, are not linked to your identity, and are not used for tracking or advertising. Nothing is sent before you agree, and you can turn it off at any time in Settings.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Purchases</h2>
            <p className="text-gray-400 mt-3">Subscriptions are processed by Apple through the App Store. We do not receive your payment details.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Health disclaimer</h2>
            <p className="text-gray-400 mt-3">BalanceLift is a fitness tool, not a medical device. It does not diagnose or treat any condition.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Children</h2>
            <p className="text-gray-400 mt-3">BalanceLift is not directed to children and does not knowingly collect personal information from children.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">简体中文</h2>
            <p className="text-gray-400 mt-3">BalanceLift 没有账号、广告或跟踪 SDK。测试结果、训练记录和照片保存在您的设备上；若开启 iCloud，则备份到您自己的私人 iCloud，我们无法查看。体态分析在设备上完成，照片不会上传给我们。只有在您同意后，应用才会发送匿名使用统计（不含姓名、照片或测试结果），可随时在设置中关闭。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">繁體中文</h2>
            <p className="text-gray-400 mt-3">BalanceLift 沒有帳號、廣告或追蹤 SDK。測試結果、訓練紀錄與照片儲存在您的裝置上；若開啟 iCloud，則備份到您自己的私人 iCloud，我們無法查看。體態分析在裝置上完成，照片不會上傳給我們。只有在您同意後，App 才會傳送匿名使用統計（不含姓名、照片或測試結果），可隨時在設定中關閉。</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">हिन्दी</h2>
            <p className="text-gray-400 mt-3">BalanceLift में कोई अकाउंट, विज्ञापन या ट्रैकिंग SDK नहीं है। आपके टेस्ट नतीजे, वर्कआउट और फ़ोटो आपके डिवाइस पर रहते हैं; iCloud चालू होने पर वे आपके अपने निजी iCloud में बैकअप होते हैं, जिसे हम नहीं देख सकते। पोस्चर विश्लेषण डिवाइस पर ही होता है और फ़ोटो हमें अपलोड नहीं होतीं। आपकी सहमति के बाद ही गुमनाम उपयोग आँकड़े भेजे जाते हैं, जिन्हें आप सेटिंग्स में कभी भी बंद कर सकते हैं।</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Contact</h2>
            <p className="text-gray-400 mt-3"><a className="text-white underline" href="mailto:ckanywhere723@gmail.com">ckanywhere723@gmail.com</a></p>
          </section>
        </div>
      </main>
    </div>
  )
}
