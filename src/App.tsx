import { useState } from 'react'
import {
  Check,
  Copy,
  Download,
  FileClock,
  Github,
  HardDrive,
  Layers,
  Lock,
  PieChart,
  ShieldCheck,
  Sparkles,
  SquareStack,
  Terminal,
  Trash2,
} from 'lucide-react'
import { AppPreviewWindow } from './components/AppPreviewWindow'
import { RELEASE_CONFIG } from './config/release'
import { translations, type Lang } from './i18n/translations'

export function App() {
  const [lang, setLang] = useState<Lang>('vi')
  const [copiedCmd, setCopiedCmd] = useState(false)
  const [copiedSha, setCopiedSha] = useState(false)

  const t = translations[lang]

  const copyText = async (value: string, setter: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(value)
      setter(true)
      setTimeout(() => setter(false), 1800)
    } catch {
      // Fallback ignored
    }
  }

  return (
    <div className="min-h-screen bg-[#0B0D12] text-zinc-100">
      {/* 1. Sticky Glass Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/8 bg-[#0B0D12]/78 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <img src="/app-icon.png" alt="Maclean" className="h-8 w-8 rounded-lg object-contain" />
            <span className="text-base font-bold tracking-tight text-white">Maclean</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
            <a href="#features" className="transition hover:text-white">
              {t.nav.features}
            </a>
            <a href="#safety" className="transition hover:text-white">
              {t.nav.safety}
            </a>
            <a href="#install" className="transition hover:text-white">
              {t.nav.install}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            {/* VI / EN Switch */}
            <div
              role="group"
              aria-label="Language switch"
              className="flex items-center rounded-lg border border-white/10 bg-white/[0.04] p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={`rounded-md px-2.5 py-1 transition ${
                  lang === 'vi' ? 'bg-white/15 text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-md px-2.5 py-1 transition ${
                  lang === 'en' ? 'bg-white/15 text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={RELEASE_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-white/20 hover:bg-white/[0.08] sm:inline-flex"
            >
              <Github className="h-3.5 w-3.5" />
              {t.nav.github}
            </a>

            <a
              href={RELEASE_CONFIG.dmgDownloadUrl}
              className="brand-gradient-bg inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              <Download className="h-3.5 w-3.5" />
              {t.nav.download}
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 2. Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[420px] w-[780px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(91,92,230,0.65) 0%, rgba(34,211,238,0.35) 45%, transparent 72%)',
            }}
          />

          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {t.hero.badge}
            </div>

            <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
              {t.hero.titleStart}{' '}
              <span className="brand-gradient-text block sm:inline">{t.hero.titleAccent}</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {t.hero.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href={RELEASE_CONFIG.dmgDownloadUrl}
                className="brand-gradient-bg inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-cyan-500/25 transition hover:scale-[1.01] hover:brightness-110 sm:w-auto"
              >
                <Download className="h-4 w-4" />
                {t.hero.primaryCta}
              </a>

              <a
                href={RELEASE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08] sm:w-auto"
              >
                <Github className="h-4 w-4" />
                {t.hero.secondaryCta}
              </a>
            </div>

            <p className="mt-4 font-mono text-xs text-zinc-500">{t.hero.metaLine}</p>

            {/* Interactive macOS Window Preview */}
            <div className="mt-14">
              <p className="mb-4 text-xs font-medium text-zinc-500">{t.hero.previewHint}</p>
              <AppPreviewWindow lang={lang} />
            </div>
          </div>
        </section>

        {/* 3. Key Metrics Strip */}
        <section className="border-y border-white/8 bg-white/[0.015]">
          <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-white/8 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {t.metrics.map((m) => (
              <div key={m.value} className="px-4 py-8 text-center">
                <div className="font-mono text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {m.value}
                </div>
                <div className="mt-1.5 text-xs text-zinc-400 sm:text-sm">{m.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Core Features Bento Grid */}
        <section id="features" className="py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                {t.features.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {t.features.title}
              </h2>
              <p className="mt-3 text-base text-zinc-400">{t.features.subtitle}</p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6">
              {/* Large Card 1: Dev & Tool Cleaner */}
              <div className="glass-card flex flex-col justify-between rounded-2xl p-6 md:col-span-3">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                      <Layers className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300">
                      {t.features.items.dev.tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{t.features.items.dev.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {t.features.items.dev.desc}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] text-zinc-300">
                  {['~/.cache/*', '~/.*', 'node_modules', 'DerivedData', 'target/', '.venv', 'Docker'].map(
                    (chip) => (
                      <span
                        key={chip}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1"
                      >
                        {chip}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Large Card 2: App Manager */}
              <div className="glass-card flex flex-col justify-between rounded-2xl p-6 md:col-span-3">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
                      <SquareStack className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
                      {t.features.items.appManager.tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{t.features.items.appManager.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {t.features.items.appManager.desc}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] text-zinc-300">
                  {['Application Support', 'Containers', 'Caches', 'Preferences', 'LaunchAgents', 'Spotlight'].map(
                    (chip) => (
                      <span
                        key={chip}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1"
                      >
                        {chip}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* 4 Compact Cards */}
              <div className="glass-card rounded-2xl p-6 md:col-span-3 lg:col-span-3">
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
                  <PieChart className="h-4.5 w-4.5" />
                </span>
                <h3 className="text-lg font-bold text-white">{t.features.items.spaceLens.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {t.features.items.spaceLens.desc}
                </p>
              </div>

              <div className="glass-card rounded-2xl p-6 md:col-span-3 lg:col-span-3">
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                  <Sparkles className="h-4.5 w-4.5" />
                </span>
                <h3 className="text-lg font-bold text-white">{t.features.items.systemJunk.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {t.features.items.systemJunk.desc}
                </p>
              </div>

              <div className="glass-card rounded-2xl p-6 md:col-span-3 lg:col-span-3">
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                  <FileClock className="h-4.5 w-4.5" />
                </span>
                <h3 className="text-lg font-bold text-white">{t.features.items.largeUnused.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {t.features.items.largeUnused.desc}
                </p>
              </div>

              <div className="glass-card rounded-2xl p-6 md:col-span-3 lg:col-span-3">
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                  <HardDrive className="h-4.5 w-4.5" />
                </span>
                <h3 className="text-lg font-bold text-white">{t.features.items.apfsSync.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {t.features.items.apfsSync.desc}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Safety-First & Comparison */}
        <section id="safety" className="border-t border-white/8 bg-white/[0.015] py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                {t.safety.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {t.safety.title}
              </h2>
              <p className="mt-3 text-base text-zinc-400">{t.safety.subtitle}</p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {[Trash2, Lock, ShieldCheck].map((Icon, idx) => {
                const pillar = t.safety.pillars[idx]
                return (
                  <div key={pillar.title} className="glass-card rounded-2xl p-6">
                    <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{pillar.desc}</p>
                  </div>
                )
              })}
            </div>

            {/* Clean Comparison Table */}
            <div className="glass-card mt-10 overflow-hidden rounded-2xl">
              <div className="border-b border-white/8 px-6 py-4">
                <h3 className="text-sm font-semibold text-white">{t.safety.compareTitle}</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/8 text-xs text-zinc-400">
                      <th className="px-6 py-3 font-medium" />
                      <th className="px-6 py-3 font-semibold text-cyan-300">Maclean</th>
                      <th className="px-6 py-3 font-medium text-zinc-400">
                        {lang === 'vi' ? 'App dọn Mac trả phí' : 'Paid Mac Cleaners'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/6">
                    {t.safety.compareRows.map((row) => (
                      <tr key={row.label}>
                        <td className="px-6 py-3.5 font-medium text-zinc-300">{row.label}</td>
                        <td className="px-6 py-3.5 font-semibold text-emerald-300">{row.maclean}</td>
                        <td className="px-6 py-3.5 text-zinc-500">{row.others}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Quick Install & Gatekeeper Guide */}
        <section id="install" className="border-t border-white/8 py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                {t.install.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {t.install.title}
              </h2>
              <p className="mt-3 text-base text-zinc-400">{t.install.subtitle}</p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {t.install.steps.map((step, idx) => (
                <div key={step.num} className="glass-card flex flex-col justify-between rounded-2xl p-6">
                  <div>
                    <span className="font-mono text-xs font-bold text-cyan-400">STEP {step.num}</span>
                    <h3 className="mt-2 text-lg font-bold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.desc}</p>
                  </div>

                  {idx === 2 && (
                    <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0A0C11] px-3.5 py-2.5">
                      <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-emerald-300">
                        <Terminal className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                        <code className="truncate">{RELEASE_CONFIG.gatekeeperCommand}</code>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(RELEASE_CONFIG.gatekeeperCommand, setCopiedCmd)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition hover:bg-white/10"
                      >
                        {copiedCmd ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                        {copiedCmd ? t.install.copied : t.install.copy}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* SHA-256 Verification Bar */}
            <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-white/8 bg-[#12151E] px-5 py-3.5 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <span className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  {t.install.checksumLabel} (Maclean-{RELEASE_CONFIG.version}.dmg)
                </span>
                <div className="mt-0.5 truncate font-mono text-xs text-zinc-300">
                  {RELEASE_CONFIG.sha256}
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(RELEASE_CONFIG.sha256, setCopiedSha)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
              >
                {copiedSha ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedSha ? t.install.copied : t.install.copy}
              </button>
            </div>
          </div>
        </section>

        {/* 7. Final CTA */}
        <section className="pb-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="glass-card relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-64 w-96 -translate-x-1/2 rounded-full opacity-35 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(91,92,230,0.7) 0%, rgba(52,211,153,0.4) 60%, transparent 100%)',
                }}
              />
              <img
                src="/app-icon.png"
                alt="Maclean"
                className="mx-auto mb-5 h-20 w-20 rounded-2xl object-contain"
              />
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {t.finalCta.title}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
                {t.finalCta.subtitle}
              </p>
              <div className="mt-8 flex justify-center">
                <a
                  href={RELEASE_CONFIG.dmgDownloadUrl}
                  className="brand-gradient-bg inline-flex items-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-cyan-500/25 transition hover:scale-[1.01] hover:brightness-110"
                >
                  <Download className="h-4 w-4" />
                  {t.finalCta.button}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/8 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2.5">
            <img src="/app-icon.png" alt="Maclean" className="h-5 w-5 rounded object-contain" />
            <span>{t.footer.tagline}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <span>{t.footer.req}</span>
            <a
              href={RELEASE_CONFIG.releasesUrl}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-zinc-200"
            >
              {t.footer.releases}
            </a>
            <a
              href={RELEASE_CONFIG.issuesUrl}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-zinc-200"
            >
              {t.footer.issues}
            </a>
            <span className="text-emerald-400/90">{t.footer.privacy}</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
