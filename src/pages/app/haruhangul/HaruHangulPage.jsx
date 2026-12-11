import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  Flame,
  Globe,
  Grid2X2,
  PenTool,
  ShieldCheck,
  Sparkles,
  Volume2,
} from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'
import haruhangulIcon from '../../../assets/haruhangul-icon.png'

const APP_STORE_URL = 'https://apps.apple.com/app/id6844860173'

const INITIALS = [
  { glyph: 'ㄱ', idx: 0, rom: 'g' },
  { glyph: 'ㄴ', idx: 2, rom: 'n' },
  { glyph: 'ㅁ', idx: 6, rom: 'm' },
  { glyph: 'ㅂ', idx: 7, rom: 'b' },
  { glyph: 'ㅅ', idx: 9, rom: 's' },
  { glyph: 'ㅇ', idx: 11, rom: '' },
  { glyph: 'ㅋ', idx: 15, rom: 'k' },
  { glyph: 'ㅎ', idx: 18, rom: 'h' },
]

const VOWELS = [
  { glyph: 'ㅏ', idx: 0, rom: 'a' },
  { glyph: 'ㅓ', idx: 4, rom: 'eo' },
  { glyph: 'ㅗ', idx: 8, rom: 'o' },
  { glyph: 'ㅜ', idx: 13, rom: 'u' },
  { glyph: 'ㅡ', idx: 18, rom: 'eu' },
  { glyph: 'ㅣ', idx: 20, rom: 'i' },
]

const FINALS = [
  { glyph: '—', idx: 0, rom: '', label: 'None' },
  { glyph: 'ㄱ', idx: 1, rom: 'k', label: 'ㄱ [k]' },
  { glyph: 'ㄴ', idx: 4, rom: 'n', label: 'ㄴ [n]' },
  { glyph: 'ㄹ', idx: 8, rom: 'l', label: 'ㄹ [l]' },
  { glyph: 'ㅁ', idx: 16, rom: 'm', label: 'ㅁ [m]' },
  { glyph: 'ㅇ', idx: 21, rom: 'ng', label: 'ㅇ [ng]' },
]

const PRESETS = [
  { label: '한 (han)', initial: 7, vowel: 0, final: 2 },
  { label: '국 (guk)', initial: 0, vowel: 3, final: 1 },
  { label: '물 (mul)', initial: 2, vowel: 3, final: 3 },
  { label: '김 (gim)', initial: 0, vowel: 5, final: 4 },
]

const FEATURES = [
  {
    icon: Flame,
    title: 'Daily 90-Second Hangul',
    copy: 'Short, focused reading and listening sprints with automatic Romanization fade-out so you read Korean directly.',
  },
  {
    icon: Globe,
    title: 'Global Daily Challenge & Widgets',
    copy: 'Same 10 Korean questions worldwide every day (#N) with Wordle-style share cards, plus Home & Lock Screen streak widgets.',
  },
  {
    icon: Grid2X2,
    title: '2D Syllable Block Lab',
    copy: 'Snap consonants, vowels, and batchim finals into live Hangul blocks (ㅎ + ㅏ + ㄴ → 한) with instant native audio.',
  },
  {
    icon: PenTool,
    title: '40-Letter Stroke Studio',
    copy: 'Trace every modern Korean consonant and vowel on an on-device canvas with live directional arrows and stroke order validation.',
  },
  {
    icon: Volume2,
    title: 'Sound Chart & 40-Letter Map',
    copy: 'Tap any letter to hear Korean audio and mnemonics, track automaticity, and review weaker sounds via 20-item spaced repetition.',
  },
  {
    icon: Sparkles,
    title: 'Free Daily Pro Preview',
    copy: 'Try one rotating Pro drill free every day — Seoul subway & cafe signs, 7 batchim endings, minimal pairs (ㄱ/ㅋ/ㄲ), and sound rules.',
  },
]

function speakKorean(text) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'ko-KR'
    utter.rate = 0.88
    window.speechSynthesis.speak(utter)
  } catch {
    // Ignore speech synthesis errors on unsupported browsers.
  }
}

export default function HaruHangulPage() {
  const [initPos, setInitPos] = useState(7) // ㅎ
  const [vowelPos, setVowelPos] = useState(0) // ㅏ
  const [finalPos, setFinalPos] = useState(2) // ㄴ

  const initial = INITIALS[initPos]
  const vowel = VOWELS[vowelPos]
  const final = FINALS[finalPos]
  const syllable = String.fromCharCode(0xac00 + (initial.idx * 21 + vowel.idx) * 28 + final.idx)
  const romanization = `${initial.rom}${vowel.rom}${final.rom}`

  const selectAndSpeak = (nextI, nextV, nextF) => {
    setInitPos(nextI)
    setVowelPos(nextV)
    setFinalPos(nextF)
    const ch = String.fromCharCode(
      0xac00 + (INITIALS[nextI].idx * 21 + VOWELS[nextV].idx) * 28 + FINALS[nextF].idx,
    )
    speakKorean(ch)
  }

  return (
    <div className="min-h-screen bg-[#0A0D16] text-white [overflow-wrap:anywhere] [&_p]:[text-wrap:pretty]">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0A0D16]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex min-h-11 items-center" aria-label="CMORE home">
            <img src={logoWhite} alt="CMORE" className="h-6" />
          </Link>
          <div className="flex items-center gap-4">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#E44A2E] px-4 py-1.5 text-sm font-bold text-white transition-colors hover:bg-[#C63822]"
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
              <p className="mt-1 text-[15px] text-white/60">iPhone, iPad, Mac · 8 Languages · 0 Ads</p>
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

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#E44A2E] px-7 py-3.5 text-[17px] font-bold text-white shadow-lg shadow-[#E44A2E]/30 transition-colors hover:bg-[#C63822]"
            >
              Download on the App Store
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              to="/app/haruhangul/support"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-[17px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Support
            </Link>
            <Link
              to="/app/haruhangul/privacy"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-[17px] font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              Privacy Policy
            </Link>
          </div>
        </div>

        {/* Interactive 3-Second 2D Hangul Syllable Block Mini-Demo */}
        <section className="mt-12 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#2DD4BF]">
                Try Live in Your Browser
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-white">
                2D Syllable Block Lab Preview
              </h2>
              <p className="mt-1 text-[15px] text-white/65">
                Korean letters snap into square syllable blocks. Tap any tiles below to assemble and hear a real syllable.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => selectAndSpeak(p.initial, p.vowel, p.final)}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-semibold text-white/85 transition-colors hover:border-[#2DD4BF]/50 hover:bg-[#2DD4BF]/15 hover:text-white"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-[240px_1fr] md:items-center">
            <button
              type="button"
              onClick={() => speakKorean(syllable)}
              className="group flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-[#111626] p-6 text-center transition-colors hover:border-[#2DD4BF]/60"
              aria-label={`Hear pronunciation of ${syllable}`}
            >
              <span className="text-8xl font-black leading-none text-white">{syllable}</span>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#2DD4BF]/15 px-3.5 py-1 text-sm font-bold text-[#2DD4BF]">
                <Volume2 className="h-4 w-4" />
                [{romanization}]
              </span>
              <span className="mt-2 text-xs text-white/50">
                {initial.glyph} + {vowel.glyph}
                {final.idx > 0 ? ` + ${final.glyph}` : ''} · Tap to hear
              </span>
            </button>

            <div className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-white/55">
                  1. Initial Consonant (초성)
                </p>
                <div className="flex flex-wrap gap-2">
                  {INITIALS.map((item, i) => (
                    <button
                      key={item.glyph}
                      type="button"
                      onClick={() => selectAndSpeak(i, vowelPos, finalPos)}
                      className={`min-w-12 rounded-xl border px-3 py-2 text-center transition-colors ${
                        i === initPos
                          ? 'border-[#F06449] bg-[#F06449]/25 text-white'
                          : 'border-white/10 bg-white/[0.04] text-white/80 hover:border-white/30'
                      }`}
                    >
                      <div className="text-lg font-extrabold">{item.glyph}</div>
                      <div className="text-[11px] text-white/60">{item.rom || 'silent'}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-white/55">
                  2. Vowel (중성)
                </p>
                <div className="flex flex-wrap gap-2">
                  {VOWELS.map((item, i) => (
                    <button
                      key={item.glyph}
                      type="button"
                      onClick={() => selectAndSpeak(initPos, i, finalPos)}
                      className={`min-w-12 rounded-xl border px-3 py-2 text-center transition-colors ${
                        i === vowelPos
                          ? 'border-[#2DD4BF] bg-[#2DD4BF]/25 text-white'
                          : 'border-white/10 bg-white/[0.04] text-white/80 hover:border-white/30'
                      }`}
                    >
                      <div className="text-lg font-extrabold">{item.glyph}</div>
                      <div className="text-[11px] text-white/60">{item.rom}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-white/55">
                  3. Batchim Final (종성 · optional)
                </p>
                <div className="flex flex-wrap gap-2">
                  {FINALS.map((item, i) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => selectAndSpeak(initPos, vowelPos, i)}
                      className={`rounded-xl border px-3 py-2 text-sm font-bold transition-colors ${
                        i === finalPos
                          ? 'border-[#F06449] bg-[#F06449]/25 text-white'
                          : 'border-white/10 bg-white/[0.04] text-white/75 hover:border-white/30'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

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
              Your streaks, 40-letter mastery map, and practice logs stay strictly on your device with zero tracking SDKs.
              Available in English, Korean, Japanese, Simplified Chinese, Spanish, French, German, and Portuguese.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 text-[15px] text-white/50">
          <span>&copy; {new Date().getFullYear()} CMORE. All rights reserved.</span>
          <div className="flex gap-6">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center transition-colors hover:text-white"
            >
              App Store
            </a>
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
