import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import logoWhite from '../../../assets/CMORE_logo_white.svg'

export default function AnzanPrivacy() {
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/70 border-b border-white/10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img src={logoWhite} alt="CMORE" className="h-6" />
          </Link>
          <Link
            to="/app/anzan"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Anzan
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        <div className="mb-4">
          <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-gray-400 border border-white/20 rounded-full">
            Anzan
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">Effective Date: December 19, 2026</p>

        <div className="space-y-10 text-gray-400 leading-relaxed">
          <p>
            CMORE (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting your privacy.
            This Privacy Policy explains how we handle information when you use{' '}
            <strong className="text-white">Harumath / Anzan</strong>, our mental arithmetic practice app.
            The usage analytics, optional iCloud sync, and StoreKit practices below describe the iOS app.
            Android advertising uses separate Google services, described under Third-Party Services.
          </p>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Information We Collect</h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h3 className="text-white font-medium mb-2">Practice Progress &amp; Optional iCloud Sync</h3>
                <p className="text-sm">
                  Full daily progress, session records, weekly league XP history, async friend duel
                  summaries, missed-problem review records, current level, and reminder settings are
                  stored locally on your device. Starting in iOS 2.0.0, you can optionally sync these
                  training records privately across your own Apple devices using your Apple iCloud
                  Key-Value Storage (<code className="text-gray-200">NSUbiquitousKeyValueStore</code>,
                  toggleable in Settings; analytics identifiers and purchase receipts are never synced)
                  or export and import a local JSON backup. CMORE does not operate a developer cloud
                  database of your full practice records. Selected usage and result summaries are sent
                  for analytics only if you opt in as described below. If you are signed in to Game
                  Center, scores from eligible completed runs and milestone achievements are submitted to
                  Apple Game Center leaderboards, which other Game Center players can see, as described
                  under Third-Party Services.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h3 className="text-white font-medium mb-2">Local Notifications</h3>
                <p className="text-sm">
                  If you enable daily reminders, Anzan schedules notifications on your device at the
                  time you choose. The full notification schedule stays on your device. If you opt in
                  to analytics, events can report enabling or disabling reminders, the selected hour
                  and cadence, cadence changes, and opening a reminder.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h3 className="text-white font-medium mb-2">Purchases</h3>
                <p className="text-sm">
                  If you choose an in-app purchase, the purchase is handled by Apple StoreKit. CMORE
                  does not receive or store your payment card information through the app. Separately,
                  only if you have turned on analytics (see Your Choices), we send purchase-start,
                  pending, cancellation, failure, and purchase-success events with the selected product
                  identifier, plus restore-start, restore-success, restore-not-found, and restore-failure
                  events, to understand the purchase flow. Failure events carry a short reason code
                  (for example, network or cancelled), never raw error text. These events do not contain
                  payment card details or StoreKit transaction identifiers.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h3 className="text-white font-medium mb-2">iOS Usage Analytics (Strictly Opt-In)</h3>
                <p className="text-sm">
                  Nothing is sent before you opt in on the one-time Home card (shown after a finished
                  training) or turn on anonymous usage statistics in Settings.
                </p>
                <p className="text-sm mt-3">
                  <strong className="text-white">iOS 2.0.1 and later (First-Party, Zero Third-Party Analytics SDKs)</strong>{' '}
                  &mdash; The app includes no third-party analytics SDK. After you opt in, our own
                  ephemeral HTTPS client (<code className="text-gray-200">URLSessionConfiguration.ephemeral</code>,
                  no cookies, no URL cache, no disk cache) sends anonymous events directly to
                  CMORE&apos;s first-party server at{' '}
                  <code className="text-gray-200">telemetry.cmore.dev</code>. Events include app
                  launches and first launch, paywall views (with entry placement and feature), purchase
                  and restore outcomes, first solved problem and each mode&apos;s first completion,
                  training starts/completions/exits, progress and level-report views, mental-math-age
                  test actions, daily puzzle completions, Today card taps, reminder interactions and
                  invitations, notification actions, widget or App Shortcut launches, Game Center opens,
                  and review-prompt requests. Depending on the event, summaries include allow-listed
                  short fields only: mode, timed status, scores, attempts, mistakes, best combo, session
                  count, level, streak, difficulty preset, test stage and retake status, paywall entry
                  placement and feature, action/shortcut/trigger, a coarse days-since-install bucket,
                  and the calculated mental-math-age game score (not your actual age or a medical
                  assessment). Answers, typed inputs, notes, names, emails, and transaction IDs are
                  never sent.
                </p>
                <p className="text-sm mt-3">
                  <strong className="text-white">Earlier iOS versions (2.0.0 and earlier)</strong> &mdash;
                  Earlier versions sent the same opt-in usage and purchase-funnel events to TelemetryDeck
                  and PostHog (US servers, with automatic capture, session recording, and IP-based
                  geolocation disabled). Both third-party services were removed in iOS 2.0.1.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h3 className="text-white font-medium mb-2">Analytics Identifiers, Context &amp; No IP Storage</h3>
                <p className="text-sm">
                  When opted in, events carry a SHA-256 hash of a random per-installation UUID and a
                  random per-session UUID so events from the same installation or session can be
                  counted together without identifying you. They also carry app version/build, OS
                  version, broad device family, and language/region locale preference (not measured
                  location). In iOS 2.0.1+, <code className="text-gray-200">telemetry.cmore.dev</code>{' '}
                  never reads or stores client IP addresses; it records only Cloudflare&apos;s 2-letter
                  country code. We do not send a name, email, advertising identifier (IDFA), or IDFV,
                  and we do not link analytics to your identity or combine them with other companies&apos;
                  data for targeted advertising.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">What We Do NOT Collect</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                We do not require an account, name, email address, or phone number to use Anzan.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                The iOS app (2.0.1+) has no ads, no advertising SDK, no third-party analytics SDK, and
                no IDFA or IDFV collection. Opt-in analytics uses our own first-party HTTPS client only.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                We do not operate a developer-hosted cloud database of your full practice records.
                Optional sync runs privately through your own Apple iCloud account.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                We do not sell iOS analytics data or share it for cross-company advertising tracking.
                Opt-in transmission to our first-party server is still off-device data collection and
                is disclosed in our App Store privacy label (Product Interaction, Purchase History, and
                Device ID for Analytics, not linked to you and not used for tracking).
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Services Used</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                <p className="text-sm">
                  <strong className="text-white">Apple StoreKit</strong> (In-App Purchases and restore) &mdash;{' '}
                  <a
                    href="https://www.apple.com/legal/privacy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
                  >
                    Apple Privacy Policy
                  </a>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                <p className="text-sm">
                  <strong className="text-white">Apple iCloud Key-Value Storage</strong> (optional
                  private sync of training progress across your own Apple devices, toggleable in Settings) &mdash;{' '}
                  <a
                    href="https://www.apple.com/legal/privacy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
                  >
                    Apple Privacy Policy
                  </a>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                <p className="text-sm">
                  <strong className="text-white">Apple Game Center</strong> (leaderboards and
                  achievements on iPhone, iPad, and Mac) &mdash; if you are signed in to Game Center
                  on your device, eligible scores and milestone achievements are submitted with your
                  Game Center player profile, where other Game Center players can see them. If you are
                  not signed in, no score is submitted, and Game Center&apos;s own sign-in screen
                  appears only if you open Game Center in Records. Game Center is operated by Apple;
                  you can sign out in your device&apos;s Settings. See the{' '}
                  <a
                    href="https://www.apple.com/legal/privacy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
                  >
                    Apple Privacy Policy
                  </a>
                  .
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                <p className="text-sm">
                  <strong className="text-white">CMORE First-Party Telemetry</strong> (
                  <code className="text-gray-200">telemetry.cmore.dev</code>, iOS 2.0.1+, only after
                  opt-in) &mdash; operated by CMORE on Cloudflare Workers and D1 to measure anonymous
                  feature usage and purchase-funnel health without third-party SDKs. Incoming client IP
                  addresses are not stored; only Cloudflare&apos;s 2-letter country code and the
                  allow-listed event fields described above are recorded.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                <p className="text-sm">
                  <strong className="text-white">TelemetryDeck &amp; PostHog</strong> (legacy iOS
                  versions 2.0.0 and earlier only; removed in 2.0.1) &mdash;{' '}
                  <a
                    href="https://telemetrydeck.com/docs/guides/privacy-faq/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
                  >
                    TelemetryDeck Privacy FAQ
                  </a>
                  {' '}&middot;{' '}
                  <a
                    href="https://posthog.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
                  >
                    PostHog Privacy Policy
                  </a>
                  . Previously transmitted aggregate data on older builds remains subject to each
                  provider&apos;s retention practices.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                <p className="text-sm">
                  <strong className="text-white">Google Mobile Ads and User Messaging Platform (Android only)</strong>{' '}
                  &mdash; Android uses Google services for ads and consent choices. Depending on
                  consent and region, Google may process advertising identifiers, app and ad interactions,
                  diagnostics, and approximate location inferred from IP for advertising, analytics,
                  fraud prevention, and personalization. Google privacy options are available in the
                  Android app when required. This is separate from the ad-free iOS app. See{' '}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
                  >
                    Google Privacy Policy
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Your Choices</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                You can disable reminders in the app or notification permission in iOS Settings.
                This does not disable analytics. iOS analytics is sent only after you choose to share it
                on the Home card or in Settings, and turning it off in Settings stops sending
                immediately, cancels in-flight requests, and deletes the local analytics identifier.
                Turning it back on later creates a new, unlinked identifier.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                You can toggle iCloud Sync on or off in Settings and export or import a local JSON
                backup at any time. Deleting the app removes its local app data on that device.
                Deleting the app does not delete aggregate analytics already transmitted, Game Center
                scores already submitted, or data held by Apple or Google.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                You can manage or cancel App Store subscriptions in your Apple Account settings.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Children&rsquo;s Privacy</h2>
            <p className="text-sm">
              The app does not ask for an account or date of birth. The calculated mental-math-age
              result is a game score, not a child&apos;s actual age. The opt-in iOS analytics described
              above applies only when enabled by the user. Parents or guardians with privacy questions
              can contact us below.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Changes to This Policy</h2>
            <p className="text-sm">
              We may update this Privacy Policy from time to time. Changes will be posted on this page
              with an updated effective date.
            </p>
          </section>

          <section className="pt-6 border-t border-white/10">
            <h2 className="text-xl font-semibold text-white mb-4">Contact Us</h2>
            <p className="text-sm">
              If you have questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:hunny3790@gmail.com" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">
                hunny3790@gmail.com
              </a>
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-white/10 py-8 px-6">
        <div className="max-w-3xl mx-auto text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} CMORE. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
