import { Link } from 'react-router-dom'
import { ArrowLeft, Flame, Grid2X2, PenTool, ShieldCheck, Volume2 } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'
import haruhangulIcon from '../../../assets/haruhangul-icon.png'

const FEATURES = [
  {
    icon: Flame,
    title: 'Daily 90-Second Hangul',
    copy: 'Short, focused reading and listening sprints with automatic Romanization fade-out so you read Korean directly.',
  },
  {
    icon: Grid2X2,
    title: '2D Syllable Block Lab',
    copy: 'Snap consonants, vowels, and batchim finals into live Hangul blocks (ㅎ + ㅏ + ㄴ → 한) with instant audio.',
  },
  {
    icon: PenTool,
    title: '40-Letter Stroke Studio',
    copy: 'Trace every modern Korean consonant and vowel on an on-device canvas that checks proper stroke order and direction.',
  },
  {
    icon: Volume2,
    title: 'Sound Chart & Mastery Map',
    copy: 'Tap any of the 40 letters to hear Korean audio and mnemonics, then review weaker sounds via 20-item spaced repetition.',
  },
]

export default function HaruHangulPage() {
  return (
    <div className="min-h-screen bg-[#0A0D16] text-white [overflow-wrap:anywhere] [&_p]:[text-wrap:pretty]">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0A0D16]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex min-h-11 items-center" aria-label="CMORE home">
            <img src={logoWhite} alt="CMORE" className="h-6" />
          </Link>
          <Link
            to="/"
            className="flex min-h-11 items-center gap-2 text-[15px] text-white/60 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 pt-32 pb-24">
        <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#FF5636]/20 via-[#121626] to-[#2DD4BF]/15 p-8 md:p-14">
          <div className="mb-8 flex items-center gap-4">
            <img
              src={haruhangulIcon}
              alt="HaruHangul app icon"
              className="h-16 w-16 rounded-[24%] shadow-xl shadow-black/40"
            />
            <div>
              <p className="text-[15px] font-semibold text-[#2DD4BF]">
                Daily Korean Hangul Training
              </p>
              <p className="mt-1 text-[15px] text-white/60">iPhone, iPad, Mac · 8 Languages</p>
            </div>
          </div>

          <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl">
            HaruHangul
          </h1>
          <p className="mt-5 max-w-2xl text-xl font-semibold text-white/90 sm:text-2xl">
            Read, build, hear, and trace Korean Hangul in 90 seconds a day — until Romanization disappears.
          </p>
          <p className="mt-4 max-w-xl text-[17px] leading-7 text-white/65">
            Study records stay on your device. Zero ads. No account walls. Master consonants, vowels, 2D syllable blocks,
            7 batchim endings, sound-change rules, and real Seoul street signs.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/app/haruhangul/support"
              className="rounded-full bg-[#C63822] px-6 py-3 text-[17px] font-semibold text-white transition-colors hover:bg-[#AF2E1A]"
            >
              Support
            </Link>
            <Link
              to="/app/haruhangul/privacy"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-[17px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Privacy Policy
            </Link>
          </div>
        </div>

        <section className="mt-14 grid gap-5 sm:grid-cols-2">
          {FEATURES.map(({ icon: Icon, title, copy }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm"
            >
              <Icon className="mb-4 h-6 w-6 text-[#2DD4BF]" />
              <h2 className="text-lg font-bold text-white">{title}</h2>
              <p className="mt-2 text-[17px] leading-relaxed text-white/65">{copy}</p>
            </div>
          ))}
        </section>

        <section className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 flex items-start gap-4">
          <ShieldCheck className="h-6 w-6 text-[#2DD4BF] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-bold text-white">Private by Default</h2>
            <p className="mt-1 max-w-[64ch] text-[17px] text-white/65">
              Your streaks, 40-letter mastery map, and practice logs stay strictly on your device.
              Available in English, Korean, Japanese, Simplified Chinese, Spanish, French, German, and Portuguese.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 text-[15px] text-white/50">
          <span>&copy; {new Date().getFullYear()} CMORE. All rights reserved.</span>
          <div className="flex gap-6">
            <Link to="/app/haruhangul/support" className="inline-flex min-h-11 items-center transition-colors hover:text-white">
              Support
            </Link>
            <Link to="/app/haruhangul/privacy" className="inline-flex min-h-11 items-center transition-colors hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
