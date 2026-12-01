/**
 * Cấu hình trung tâm cho bản phát hành Maclean.
 * Khi bạn tạo GitHub repo & release, chỉ cần cập nhật GITHUB_REPO, VERSION và SHA256 tại đây.
 */
export const RELEASE_CONFIG = {
  appName: 'Maclean',
  version: '1.0.0',
  dmgSize: '3.8 MB',
  minMacOS: 'macOS 14.0+',
  archLabel: 'Universal (Apple Silicon & Intel)',

  githubRepo: 'ndtruongg/maclean',

  // SHA-256 của file build/Maclean-1.0.0.dmg
  sha256: '0c9f4b28a9ef48a890ef76335500904fa3084ff0faa17bb575ed6032b8cffca1',

  get githubUrl() {
    return `https://github.com/${this.githubRepo}`
  },
  get releasesUrl() {
    return `https://github.com/${this.githubRepo}/releases`
  },
  get issuesUrl() {
    return `https://github.com/${this.githubRepo}/issues`
  },
  get dmgDownloadUrl() {
    return `https://github.com/${this.githubRepo}/releases/download/v${this.version}/Maclean-${this.version}.dmg`
  },
  get gatekeeperCommand() {
    return 'xattr -cr /Applications/Maclean.app'
  },
} as const
