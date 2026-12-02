/**
 * Cấu hình trung tâm cho bản phát hành Maclean.
 * Khi bạn tạo GitHub repo & release, chỉ cần cập nhật GITHUB_REPO, VERSION và SHA256 tại đây.
 */
export const RELEASE_CONFIG = {
  appName: 'Maclean',
  version: '1.1.0',
  dmgSize: '3.9 MB',
  minMacOS: 'macOS 14.0+',
  archLabel: 'Universal (Apple Silicon & Intel)',

  githubRepo: 'ndtruongg/maclean',

  // SHA-256 của file build/Maclean-1.1.0.dmg
  sha256: 'edbeef41014589a60ffa6fda588f51abad012ee2e7a96a74a3e461616b436c53',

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
