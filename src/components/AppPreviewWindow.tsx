import { useState } from 'react'
import {
  CheckCircle2,
  Folder,
  Gauge,
  Hammer,
  HardDrive,
  PieChart,
  Sparkles,
  SquareStack,
  Trash2,
} from 'lucide-react'
import type { Lang } from '../i18n/translations'

type PreviewTab = 'dashboard' | 'dev' | 'spacelens' | 'apps'

interface AppPreviewWindowProps {
  lang: Lang
}

export function AppPreviewWindow({ lang }: AppPreviewWindowProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('dashboard')

  const sidebarItems: { id: PreviewTab; label: string; sub?: string; icon: typeof Gauge }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: Gauge },
    { id: 'dev', label: 'Dev & Tools', sub: '70.01 GB', icon: Hammer },
    { id: 'spacelens', label: 'Space Lens', icon: PieChart },
    { id: 'apps', label: 'App Manager', sub: '27 apps', icon: SquareStack },
  ]

  return (
    <div className="relative mx-auto max-w-5xl">
      {/* Subtle aura synced with AppIcon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -top-8 -bottom-6 -z-10 rounded-[36px] opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(60% 55% at 25% 30%, rgba(91,92,230,0.55), transparent 70%), radial-gradient(55% 55% at 78% 65%, rgba(34,211,238,0.45), transparent 70%)',
        }}
      />

      {/* macOS Window Frame */}
      <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#161922] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)]">
        {/* Title Bar */}
        <div className="flex items-center justify-between border-b border-white/8 bg-[#1B1F2B] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
            <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
            <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
          </div>
          <span className="text-xs font-medium text-zinc-400">Maclean</span>
          <div className="w-12" />
        </div>

        {/* Window Split Body */}
        <div className="grid min-h-[400px] grid-cols-1 md:grid-cols-[215px_1fr]">
          {/* Sidebar */}
          <aside className="flex flex-col justify-between border-b border-white/8 bg-[#131620] p-3 md:border-r md:border-b-0">
            <div>
              <div className="mb-3 flex items-center gap-2.5 px-2 py-1">
                <img
                  src="/app-icon.png"
                  alt="Maclean Icon"
                  className="h-9 w-9 rounded-lg object-contain"
                />
                <div>
                  <div className="text-sm font-semibold text-white">Maclean</div>
                  <div className="text-[11px] text-zinc-400">Smart macOS Cleaner</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1 md:grid-cols-1">
                {sidebarItems.map((item) => {
                  const Icon = item.icon
                  const isActive = activeTab === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'text-zinc-300 hover:bg-white/6 hover:text-white'
                      }`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-cyan-400'}`} />
                      <div className="min-w-0">
                        <div className="truncate font-medium">{item.label}</div>
                        {item.sub && (
                          <div className={`text-[10px] ${isActive ? 'text-blue-100' : 'text-zinc-500'}`}>
                            {item.sub}
                          </div>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Disk footer */}
            <div className="mt-4 hidden border-t border-white/8 pt-3 md:block">
              <div className="mb-1.5 flex items-center justify-between text-[11px]">
                <span className="text-zinc-400">{lang === 'vi' ? 'Ổ đĩa chính' : 'Macintosh HD'}</span>
                <span className="font-mono font-semibold text-zinc-200">120.99 GB</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[75%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
              </div>
            </div>
          </aside>

          {/* Main Content Pane */}
          <div className="bg-[#181C26] p-5 text-left">
            {activeTab === 'dashboard' && <DashboardMock lang={lang} />}
            {activeTab === 'dev' && <DevMock lang={lang} />}
            {activeTab === 'spacelens' && <SpaceLensMock lang={lang} />}
            {activeTab === 'apps' && <AppManagerMock lang={lang} />}
          </div>
        </div>
      </div>
    </div>
  )
}

function DashboardMock({ lang }: { lang: Lang }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-white">
            {lang === 'vi' ? 'Tổng quan hệ thống' : 'System Overview'}
          </h3>
          <p className="text-xs text-zinc-400">
            {lang === 'vi'
              ? 'Quét nhanh toàn bộ cache hệ thống, thư mục ẩn và rác lập trình viên.'
              : 'Quick scan for system caches, hidden folders, and developer artifacts.'}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white">
          <Sparkles className="h-3.5 w-3.5" />
          Smart Scan
        </span>
      </div>

      {/* Disk Bar Card */}
      <div className="rounded-xl border border-white/8 bg-[#12151E] p-4">
        <div className="mb-2.5 flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-200">
            <HardDrive className="h-3.5 w-3.5 text-zinc-400" />
            Macintosh HD
          </span>
          <span className="font-mono text-zinc-400">373.40 GB / 494.38 GB</span>
        </div>

        <div className="mb-3 flex h-3.5 overflow-hidden rounded-md bg-white/10">
          <div className="w-[55%] bg-gradient-to-r from-blue-600 to-sky-400" />
          <div className="w-[20%] bg-gradient-to-r from-emerald-500 to-green-400" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px]">
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              <span className="text-zinc-400">{lang === 'vi' ? 'Đã sử dụng' : 'Used'}:</span>
              <span className="font-mono font-semibold text-zinc-200">373.40 GB</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-zinc-400">{lang === 'vi' ? 'Có thể giải phóng' : 'Reclaimable'}:</span>
              <span className="font-mono font-semibold text-emerald-300">100.57 GB</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-500" />
              <span className="text-zinc-400">{lang === 'vi' ? 'Khả dụng' : 'Available'}:</span>
              <span className="font-mono font-semibold text-zinc-200">120.99 GB</span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white">
            <Trash2 className="h-3 w-3" />
            {lang === 'vi' ? 'Dọn nhanh 54.89 GB' : 'Clean 54.89 GB'}
          </span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-white/8 bg-[#12151E] p-3.5">
          <div className="text-[11px] text-zinc-400">System Junk</div>
          <div className="mt-1 font-mono text-lg font-bold text-white">30.56 GB</div>
          <div className="text-[11px] text-zinc-500">68 {lang === 'vi' ? 'mục phát hiện' : 'items found'}</div>
        </div>
        <div className="rounded-xl border border-white/8 bg-[#12151E] p-3.5">
          <div className="text-[11px] text-zinc-400">Dev & Tools</div>
          <div className="mt-1 font-mono text-lg font-bold text-white">70.01 GB</div>
          <div className="text-[11px] text-zinc-500">47 {lang === 'vi' ? 'mục phát hiện' : 'items found'}</div>
        </div>
        <div className="rounded-xl border border-white/8 bg-[#12151E] p-3.5">
          <div className="text-[11px] text-zinc-400">{lang === 'vi' ? 'Tổng đã giải phóng' : 'Total Freed'}</div>
          <div className="mt-1 font-mono text-lg font-bold text-emerald-400">142.8 GB</div>
          <div className="text-[11px] text-zinc-500">6 {lang === 'vi' ? 'lần dọn dẹp' : 'cleanups'}</div>
        </div>
      </div>
    </div>
  )
}

function DevMock({ lang }: { lang: Lang }) {
  const rows = [
    {
      name: 'Xcode DerivedData',
      path: '~/Library/Developer/Xcode/DerivedData',
      size: '28.40 GB',
      risk: 'Safe',
      checked: true,
    },
    {
      name: '~/.gradle',
      path: '/Users/dev/.gradle',
      size: '14.22 GB',
      risk: 'Safe',
      checked: true,
    },
    {
      name: 'legacy-dashboard/node_modules',
      path: '~/Development/legacy-dashboard/node_modules',
      size: '3.85 GB',
      risk: 'Safe',
      checked: true,
    },
    {
      name: '~/.ollama',
      path: '/Users/dev/.ollama',
      size: '19.60 GB',
      risk: 'Review',
      checked: false,
    },
    {
      name: 'Docker Build Cache & Images',
      path: 'docker://prune',
      size: '3.94 GB',
      risk: 'Review',
      checked: false,
    },
  ]

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-white">Dev & Tool Cleaner</h3>
          <p className="text-xs text-zinc-400">
            {lang === 'vi'
              ? 'Tự động quét ~/.cache, thư mục ẩn ~/.*, build artifacts, Xcode & Docker'
              : 'Auto-discovers ~/.cache, hidden ~/.*, build artifacts, Xcode & Docker'}
          </p>
        </div>
        <span className="font-mono text-xs font-semibold text-cyan-300">70.01 GB</span>
      </div>

      <div className="divide-y divide-white/6 overflow-hidden rounded-xl border border-white/8 bg-[#12151E]">
        {rows.map((row) => (
          <div key={row.name} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <CheckCircle2
                className={`h-4 w-4 shrink-0 ${row.checked ? 'text-blue-500' : 'text-zinc-600'}`}
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate text-xs font-semibold text-zinc-100">{row.name}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      row.risk === 'Safe'
                        ? 'bg-emerald-500/15 text-emerald-400'
                        : 'bg-amber-500/15 text-amber-400'
                    }`}
                  >
                    {row.risk}
                  </span>
                </div>
                <div className="truncate font-mono text-[10px] text-zinc-500">{row.path}</div>
              </div>
            </div>
            <span className="shrink-0 font-mono text-xs font-semibold text-zinc-200">{row.size}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SpaceLensMock({ lang }: { lang: Lang }) {
  const folders = [
    { name: 'Library', size: '148.2 GB', pct: 46, hidden: false },
    { name: 'Development', size: '84.6 GB', pct: 26, hidden: false },
    { name: '.android', size: '31.4 GB', pct: 10, hidden: true },
    { name: 'Downloads', size: '24.8 GB', pct: 8, hidden: false },
    { name: '.ollama', size: '19.6 GB', pct: 6, hidden: true },
  ]

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-white">Space Lens</h3>
            <span className="rounded-full bg-white/8 px-2 py-0.5 text-[10px] text-zinc-400">
              Cache: 09:31
            </span>
          </div>
          <p className="font-mono text-[11px] text-zinc-400">/Users/truong</p>
        </div>
        <div className="text-right">
          <span className="inline-block rounded-md bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white">
            {lang === 'vi' ? 'Quét lại' : 'Rescan'}
          </span>
          <div className="mt-0.5 text-[10px] text-amber-400">
            {lang === 'vi' ? 'Có 2 nhánh vừa thay đổi' : '2 changed branches'}
          </div>
        </div>
      </div>

      <div className="space-y-2.5 rounded-xl border border-white/8 bg-[#12151E] p-3.5">
        {folders.map((f) => (
          <div key={f.name} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Folder className={`h-3.5 w-3.5 ${f.hidden ? 'text-purple-400' : 'text-sky-400'}`} />
                <span className="font-medium text-zinc-100">{f.name}</span>
                {f.hidden && (
                  <span className="rounded-full bg-purple-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-purple-300">
                    Hidden
                  </span>
                )}
              </div>
              <span className="font-mono text-xs font-semibold text-zinc-200">{f.size}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
              <div
                className={`h-full rounded-full ${
                  f.hidden
                    ? 'bg-gradient-to-r from-purple-500 to-fuchsia-400'
                    : 'bg-gradient-to-r from-blue-500 to-cyan-400'
                }`}
                style={{ width: `${Math.min(100, f.pct * 2)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function AppManagerMock({ lang }: { lang: Lang }) {
  const apps = [
    { name: 'Android Studio', version: '2025.1', total: '8.42 GB', extra: '+5.1 GB data', unused: null },
    { name: 'Docker Desktop', version: '4.38', total: '6.90 GB', extra: '+4.8 GB data', unused: null },
    { name: 'Blender', version: '4.2', total: '2.18 GB', extra: '+620 MB data', unused: '112d' },
    { name: 'Figma', version: '124.5', total: '1.64 GB', extra: '+1.1 GB data', unused: null },
  ]

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-white">App Manager & Deep Uninstaller</h3>
          <p className="text-xs text-zinc-400">
            {lang === 'vi'
              ? 'Dung lượng thực = .app + toàn bộ file liên kết ~/Library'
              : 'True size = .app bundle + all associated ~/Library files'}
          </p>
        </div>
        <span className="font-mono text-xs text-zinc-400">27 apps • 42.14 GB</span>
      </div>

      <div className="divide-y divide-white/6 overflow-hidden rounded-xl border border-white/8 bg-[#12151E]">
        {apps.map((app) => (
          <div key={app.name} className="flex items-center justify-between px-3.5 py-2.5">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-zinc-100">{app.name}</span>
                <span className="text-[10px] text-zinc-500">v{app.version}</span>
                {app.unused && (
                  <span className="rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-amber-400">
                    {lang === 'vi' ? `Chưa mở ${app.unused}` : `Unused ${app.unused}`}
                  </span>
                )}
              </div>
              <div className="text-[10px] text-zinc-500">{app.extra}</div>
            </div>
            <span className="font-mono text-xs font-semibold text-zinc-200">{app.total}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
