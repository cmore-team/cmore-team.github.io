import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  Lock,
  MonitorSmartphone,
  QrCode,
  Share2,
  ShieldCheck,
  Sliders,
  Smartphone,
} from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'
import shieldIcon from '../../../assets/shield-icon.png'

const APP_STORE_URL = 'https://apps.apple.com/app/id6845894674'

const FEATURES = [
  {
    icon: Sliders,
    title: '120Hz OLED Liquid Focus Pillar',
    copy: 'Pure #000000 OLED monochrome designed to disappear into your iPhone bezel. Drag the ProMotion vertical focus bar from 5 to 120 minutes and slide once to arm.',
  },
  {
    icon: ShieldCheck,
    title: 'Native Apple FamilyControls Blocking',
    copy: 'Powered by Apple’s official Individual-mode FamilyControls, ManagedSettings, and DeviceActivity frameworks. Pick distracting apps and categories; your tokens never leave your iPhone.',
  },
  {
    icon: Lock,
    title: 'Strict Timer & Mac-Only Lock',
    copy: 'Prevent impulse unlocks mid-session. Strict Timer holds until your countdown finishes, while Mac-Only Lock requires unlocking directly from SpringClean Suite on your Mac.',
  },
  {
    icon: Smartphone,
    title: 'Dynamic Island, Lock Screen & Widget',
    copy: 'See your active focus timer and protected state at a glance on Dynamic Island, the Always-On Lock Screen Live Activity, and the Home Screen widget.',
  },
  {
    icon: QrCode,
    title: 'Pen 2 E2EE Mac QR Relay',
    copy: 'Scan your Mac’s pairing QR code strictly on-device to arm or unlock your iPhone from Mac over Wi-Fi, 5G, or LTE using Ed25519 + ChaCha20-Poly1305 end-to-end encryption.',
  },
  {
    icon: Share2,
    title: 'OLED Focus Proof Card',
    copy: 'Generate a true-black Focus Proof share card summarizing protected minutes and blocked attempts today — formatted cleanly for Instagram Stories, Threads, or X.',
  },
]

const TRUST_PILLARS = [
  { label: 'Accounts Required', value: 'Zero' },
  { label: 'Ad & Tracking SDKs', value: 'None' },
  { label: 'FamilyControls Data', value: '100% On-Device' },
  { label: 'Mac Relay Crypto', value: 'ChaCha20-Poly1305' },
]

export default function ShieldPage() {
  return (
    <div className="min-h-screen bg-black text-white [overflow-wrap:anywhere] [&_p]:[text-wrap:pretty]">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex min-h-11 items-center" aria-label="CMORE home">
            <img src={logoWhite} alt="CMORE" className="h-6" />
          </Link>
          <div className="flex items-center gap-4">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#4CE3AB] px-4 py-1.5 text-sm font-bold text-black transition-colors hover:bg-[#38CC96]"
            >
              App Store
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link
              to="/"
              className="flex min-h-11 items-center gap-2 text-[15px] text-white/60 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </Link>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 pt-32 pb-24">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0D12] p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#4CE3AB]/15 blur-3xl"
          />

          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4">
                <img
                  src={shieldIcon}
                  alt="Shield app icon"
                  className="h-16 w-16 rounded-2xl ring-1 ring-white/15"
                />
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#4CE3AB]/30 bg-[#4CE3AB]/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#4CE3AB]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4CE3AB]" />
                    iOS 17+ · Free on App Store
                  </span>
                  <p className="mt-1.5 text-sm text-white/55">Shield — 딥 포커스 앱 차단</p>
                </div>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl">
                Drag to tune focus.
                <br />
                <span className="text-[#4CE3AB]">Slide once to lock.</span>
              </h1>

              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/70">
                A true OLED 120Hz deep-focus app blocker for iPhone built on Apple FamilyControls.
                Lock distracting apps with Strict Timer or Mac-Only Lock, follow countdowns on
                Dynamic Island, sync over Pen 2 E2EE Mac QR relay, and share your OLED Focus Proof card.
              </p>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/50">
                120Hz OLED 액체 포커스 바, Apple 공식 FamilyControls 앱 차단, Strict·Mac-Only 잠금,
                Dynamic Island 라이브 액티비티, Pen 2 E2EE Mac QR 릴레이 및 Focus Proof 카드.
                회원가입·추적 없이 100% 기기 내에서 동작합니다.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#4CE3AB] px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-[#38CC96]"
                >
                  Download on the App Store
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/app/shield/support"
                  className="inline-flex min-h-12 items-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                >
                  Support &amp; FAQ
                </Link>
                <Link
                  to="/app/shield/privacy"
                  className="inline-flex min-h-12 items-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>

            <div className="mx-auto flex shrink-0 flex-col items-center rounded-3xl border border-white/10 bg-black px-7 py-6 md:mx-0">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4CE3AB]">
                <span className="h-2 w-2 rounded-full bg-[#4CE3AB]" />
                Deep Focus · 45m
              </div>
              <div className="mt-5 flex h-48 w-20 flex-col justify-end overflow-hidden rounded-[22px] border border-white/15 bg-[#12151B] p-1.5">
                <div className="h-[68%] w-full rounded-[16px] bg-gradient-to-t from-[#2EC990] to-[#4CE3AB]" />
              </div>
              <p className="mt-4 text-xs font-medium text-white/55">120Hz OLED Pillar</p>
            </div>
          </div>

          <div className="relative mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
            {TRUST_PILLARS.map((item) => (
              <div key={item.label}>
                <p className="font-display text-lg font-bold text-white">{item.value}</p>
                <p className="mt-1 text-xs text-white/50">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-5 sm:grid-cols-2">
          {FEATURES.map(({ icon: Icon, title, copy }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-[#0D1016] p-6"
            >
              <Icon className="mb-4 h-6 w-6 text-[#4CE3AB]" />
              <h2 className="text-lg font-bold text-white">{title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">{copy}</p>
            </div>
          ))}
        </section>

        <section className="mt-12 flex items-start gap-4 rounded-2xl border border-white/10 bg-[#0D1016] p-6">
          <MonitorSmartphone className="mt-0.5 h-6 w-6 shrink-0 text-[#4CE3AB]" />
          <div>
            <h2 className="font-bold text-white">Optional Mac Companion (Pen 2 E2EE)</h2>
            <p className="mt-1 max-w-[68ch] text-[15px] leading-relaxed text-white/65">
              Shield works completely standalone on iPhone. If you also use SpringClean Suite on Mac,
              scan its QR code once to sync focus policies over local Wi-Fi or the ChaCha20-Poly1305
              end-to-end encrypted Pen 2 WebSocket relay — the relay never sees your session content,
              and camera frames are processed strictly on-device for QR scanning only.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 text-[15px] text-white/50">
          <span>&copy; {new Date().getFullYear()} CMORE. All rights reserved.</span>
          <div className="flex flex-wrap gap-6">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center transition-colors hover:text-white"
            >
              App Store
            </a>
            <Link
              to="/app/shield/support"
              className="inline-flex min-h-11 items-center transition-colors hover:text-white"
            >
              Support
            </Link>
            <Link
              to="/app/shield/privacy"
              className="inline-flex min-h-11 items-center transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
