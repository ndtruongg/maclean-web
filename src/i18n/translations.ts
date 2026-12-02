export type Lang = 'vi' | 'en'

export const translations = {
  vi: {
    nav: {
      features: 'Tính năng',
      safety: 'An toàn',
      install: 'Cài đặt',
      download: 'Tải .dmg',
      github: 'GitHub',
    },
    hero: {
      badge: 'v1.0.0 • Native SwiftUI • Universal (Apple Silicon & Intel)',
      titleStart: 'Giải phóng hàng chục GB trên MacBook.',
      titleAccent: 'Nhẹ, chuẩn native và miễn phí.',
      subtitle:
        'Dọn sạch cache hệ thống, ứng dụng lâu chưa mở và rác lập trình viên chỉ với một cú chạm — chạy 100% offline trên máy, không tài khoản, không theo dõi người dùng.',
      primaryCta: 'Tải cho macOS (.dmg)',
      secondaryCta: 'Xem mã nguồn trên GitHub',
      metaLine: 'Miễn phí trọn đời • macOS 14.0+ • 3.8 MB • Universal Binary',
      previewHint: 'Chọn tab bên dưới để xem giao diện thật của Maclean',
    },
    metrics: [
      { value: '3.8 MB', label: 'Bộ cài native SwiftUI siêu gọn' },
      { value: 'Universal', label: 'Chạy mượt trên cả M1–M4 & Intel' },
      { value: '100% Offline', label: 'Không tài khoản, không telemetry' },
      { value: '$0', label: 'Miễn phí trọn đời, không thuê bao' },
    ],
    features: {
      eyebrow: 'Đầy đủ cho người dùng phổ thông & lập trình viên',
      title: 'Mọi công cụ tối ưu ổ đĩa macOS trong một cửa sổ duy nhất',
      subtitle:
        'Không cần cài 3–4 app rời rạc. Maclean kết hợp quét cache tổng quát, phân tích thư mục ẩn, gỡ app sạch và bản đồ dung lượng toàn ổ đĩa.',
      items: {
        dev: {
          tag: '3 Tầng Toàn Diện',
          title: 'Dev & Tool Cleaner tự động phát hiện mọi công cụ',
          desc: 'Không phụ thuộc danh sách cứng: quét toàn bộ ~/.cache/*, mọi thư mục ẩn ~/.* (Android, Gradle, Ollama, Cargo, npm...), tự nhận diện node_modules / target / .venv / build cũ trong dự án, kèm xử lý riêng cho Xcode DerivedData & Docker.',
        },
        appManager: {
          tag: 'Deep Uninstaller',
          title: 'App Manager tính dung lượng thực tế & gỡ sạch 100%',
          desc: 'Cộng cả file .app lẫn toàn bộ dữ liệu rải rác trong ~/Library (Application Support, Caches, Containers, Preferences...). Đọc ngày mở gần nhất từ Spotlight để lọc các app bỏ quên lâu ngày.',
        },
        spaceLens: {
          title: 'Space Lens siêu tốc + Cache tức thì',
          desc: 'Đo dung lượng bằng lõi C fts_open siêu nhanh, lưu cache cây thư mục để mở lại trong 0ms, đi sâu không giới hạn tầng và tự nhận biết thư mục vừa thay đổi qua FSEvents.',
        },
        systemJunk: {
          title: 'System Junk',
          desc: 'Dọn User App Caches, Logs & Crash Reports, Browser Caches, Thùng rác và các file cài đặt .dmg / .pkg bỏ quên trong Downloads.',
        },
        largeUnused: {
          title: 'Large & Unused Files',
          desc: 'Lọc file nặng (>50MB – >1GB) lâu chưa đụng tới theo loại file, lưu sẵn kết quả quét gần nhất và xem trước tức thì bằng Quick Look chuẩn macOS.',
        },
        apfsSync: {
          title: 'Chuẩn APFS & Mở tức thì mọi tab',
          desc: 'Dung lượng khớp 100% macOS System Settings (gồm cả Purgeable). Toàn bộ 5 tab đều lưu cache thông minh và tự động cập nhật ngay khi bạn dọn dẹp.',
        },
      },
    },
    safety: {
      eyebrow: 'An toàn làm gốc',
      title: 'Dọn hàng chục GB mà không lo xoá nhầm hệ thống',
      subtitle:
        'Maclean được thiết kế với 3 lớp bảo vệ cứng để bạn luôn kiểm soát 100% những gì được dọn.',
      pillars: [
        {
          title: 'Mặc định chuyển vào Trash',
          desc: 'Mọi file xoá đều đi qua Thùng rác macOS — bạn luôn có thể Put Back khôi phục lại bất cứ lúc nào.',
        },
        {
          title: 'SafetyGuard vùng cấm cứng',
          desc: 'Khoá cứng không bao giờ đụng tới /System, ~/.ssh, ~/.aws, ~/.gnupg, Keychains, Apple Photos Library và vùng bạn tự loại trừ.',
        },
        {
          title: 'Phân loại 3 mức rủi ro',
          desc: 'Gắn nhãn rõ ràng Safe / Review / Caution. File cá nhân, Xcode Archives và iOS Backups không bao giờ tự động tick sẵn.',
        },
      ],
      compareTitle: 'So sánh nhanh',
      compareRows: [
        { label: 'Chi phí', maclean: 'Miễn phí ($0)', others: '~$39 – $89 / năm' },
        { label: 'Kích thước bộ cài', maclean: '3.8 MB Native SwiftUI', others: '100 – 250 MB' },
        { label: 'Dev Cleaner 3 tầng (~/.*, artifacts)', maclean: 'Có sẵn đầy đủ', others: 'Hạn chế / Không có' },
        { label: 'Quyền riêng tư', maclean: '100% Offline, không telemetry', others: 'Cần tài khoản / gửi analytics' },
      ],
    },
    install: {
      eyebrow: 'Cài đặt trong 30 giây',
      title: 'Tải về, kéo thả và chạy ngay',
      subtitle:
        'Vì Maclean được phát hành miễn phí (chưa ký chứng chỉ Apple Developer trả phí), lần mở đầu tiên chỉ cần thêm 1 bước xác nhận macOS Gatekeeper.',
      steps: [
        {
          num: '01',
          title: 'Tải file Maclean-1.0.0.dmg',
          desc: 'Bản Universal chạy mượt trên cả Mac Apple Silicon (M1–M4) và Intel, yêu cầu macOS 14.0 Sonoma trở lên.',
        },
        {
          num: '02',
          title: 'Kéo thả vào Applications',
          desc: 'Mở file .dmg vừa tải, kéo biểu tượng Maclean.app thả sang thư mục Applications.',
        },
        {
          num: '03',
          title: 'Mở lần đầu (macOS Gatekeeper)',
          desc: 'Vào System Settings → Privacy & Security → Open Anyway, hoặc copy chạy nhanh lệnh dưới đây trong Terminal:',
        },
      ],
      copy: 'Copy',
      copied: 'Đã copy!',
      checksumLabel: 'SHA-256 Checksum',
    },
    finalCta: {
      title: 'Sẵn sàng làm nhẹ chiếc MacBook của bạn?',
      subtitle: 'Tải ngay bản Universal 3.8 MB — miễn phí trọn đời, an toàn và không cần đăng ký.',
      button: 'Tải Maclean v1.0.0 (.dmg)',
    },
    footer: {
      tagline: 'Smart macOS Cleaner • Xây dựng bằng Swift & SwiftUI',
      req: 'Yêu cầu macOS 14.0 Sonoma trở lên',
      releases: 'Releases',
      issues: 'Báo lỗi',
      privacy: '100% Offline & Không thu thập dữ liệu',
    },
  },
  en: {
    nav: {
      features: 'Features',
      safety: 'Safety',
      install: 'Install',
      download: 'Download .dmg',
      github: 'GitHub',
    },
    hero: {
      badge: 'v1.0.0 • Native SwiftUI • Universal (Apple Silicon & Intel)',
      titleStart: 'Reclaim tens of GB on your Mac.',
      titleAccent: 'Native, fast, and completely free.',
      subtitle:
        'Clean system caches, unused apps, and hidden developer bloat in one click — 100% offline, no account required, zero telemetry.',
      primaryCta: 'Download for macOS (.dmg)',
      secondaryCta: 'View Source on GitHub',
      metaLine: 'Free forever • macOS 14.0+ • 3.8 MB • Universal Binary',
      previewHint: 'Click any tab below to explore real Maclean screens',
    },
    metrics: [
      { value: '3.8 MB', label: 'Ultra-light native SwiftUI binary' },
      { value: 'Universal', label: 'Apple Silicon (M1–M4) & Intel' },
      { value: '100% Offline', label: 'No account, zero telemetry' },
      { value: '$0', label: 'Free forever, no subscriptions' },
    ],
    features: {
      eyebrow: 'Built for everyday Mac users & developers',
      title: 'Every macOS storage tool you need in one native window',
      subtitle:
        'Stop juggling multiple utilities. Maclean combines smart system cleanup, 3-tier universal dev scanning, deep app uninstall, and a full disk Space Lens.',
      items: {
        dev: {
          tag: '3-Tier Universal',
          title: 'Dev & Tool Cleaner that discovers every tool automatically',
          desc: 'Not limited to a hardcoded list: scans all of ~/.cache/*, heavy hidden ~/.* folders (Android, Gradle, Ollama, Cargo, npm...), old project artifacts (node_modules, target, .venv, build), plus smart handlers for Xcode DerivedData & Docker.',
        },
        appManager: {
          tag: 'Deep Uninstaller',
          title: 'App Manager with true size & clean ~/Library removal',
          desc: 'Calculates real footprint (.app bundle + scattered files in Application Support, Caches, Containers, Preferences...). Uses Spotlight last-used metadata to surface forgotten apps.',
        },
        spaceLens: {
          title: 'Turbo Space Lens + Instant Cache',
          desc: 'Powered by POSIX fts_open for blazing speed, persists your folder tree for 0ms reopen & unlimited-depth drill-down, and tracks modified folders via macOS FSEvents.',
        },
        systemJunk: {
          title: 'System Junk',
          desc: 'Clears User App Caches, Logs & Crash Reports, Browser Caches, Trash, and forgotten .dmg / .pkg installers in Downloads.',
        },
        largeUnused: {
          title: 'Large & Unused Files',
          desc: 'Filter heavy personal files (>50MB – >1GB) by age since last opened and file type, cached for instant access with built-in macOS Quick Look preview.',
        },
        apfsSync: {
          title: 'True APFS Metrics & Instant Reopen',
          desc: 'Matches macOS System Settings used & available numbers accurately (including Purgeable space). Every tab caches your last scan and stays in sync as you clean.',
        },
      },
    },
    safety: {
      eyebrow: 'Safety-First Architecture',
      title: 'Free tens of gigabytes without risking your system',
      subtitle:
        'Engineered with three strict protection layers so you always stay in full control.',
      pillars: [
        {
          title: 'Soft Delete to Trash by Default',
          desc: 'Every removed item goes safely to macOS Trash first — you can always Put Back anytime.',
        },
        {
          title: 'Hard-Coded SafetyGuard',
          desc: 'Strictly blocks /System, ~/.ssh, ~/.aws, ~/.gnupg, Keychains, Apple Photos Library, plus your custom exclusions.',
        },
        {
          title: 'Clear 3-Level Risk Badges',
          desc: 'Every item is tagged Safe, Review, or Caution. Personal files, Xcode Archives, and iOS Backups are never auto-checked.',
        },
      ],
      compareTitle: 'Quick Comparison',
      compareRows: [
        { label: 'Pricing', maclean: 'Free ($0)', others: '~$39 – $89 / year' },
        { label: 'Installer Size', maclean: '3.8 MB Native SwiftUI', others: '100 – 250 MB' },
        { label: '3-Tier Dev Cleaner (~/.*, artifacts)', maclean: 'Built-in & Universal', others: 'Limited / Missing' },
        { label: 'Privacy', maclean: '100% Offline, zero telemetry', others: 'Account / analytics' },
      ],
    },
    install: {
      eyebrow: 'Install in 30 Seconds',
      title: 'Download, drag, and run',
      subtitle:
        'Because Maclean is distributed free without a paid Apple Developer subscription, macOS Gatekeeper requires one quick confirmation on first launch.',
      steps: [
        {
          num: '01',
          title: 'Download Maclean-1.0.0.dmg',
          desc: 'Universal Binary for Apple Silicon (M1–M4) and Intel Macs running macOS 14.0 Sonoma or newer.',
        },
        {
          num: '02',
          title: 'Drag to Applications',
          desc: 'Open the .dmg image and drag Maclean.app into your Applications folder.',
        },
        {
          num: '03',
          title: 'First Launch (macOS Gatekeeper)',
          desc: 'Open System Settings → Privacy & Security → Open Anyway, or run this single Terminal command:',
        },
      ],
      copy: 'Copy',
      copied: 'Copied!',
      checksumLabel: 'SHA-256 Checksum',
    },
    finalCta: {
      title: 'Ready to make your Mac feel brand new?',
      subtitle: 'Download the 3.8 MB Universal installer — free forever, safe, and zero sign-up.',
      button: 'Download Maclean v1.0.0 (.dmg)',
    },
    footer: {
      tagline: 'Smart macOS Cleaner • Built with Swift & SwiftUI',
      req: 'Requires macOS 14.0 Sonoma or later',
      releases: 'Releases',
      issues: 'Report Issue',
      privacy: '100% Offline & Zero Telemetry',
    },
  },
} as const
