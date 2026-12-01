# Maclean Landing Page (`maclean-web`)

Landing page chính thức cho ứng dụng native macOS **Maclean** (*Smart macOS Cleaner*), hỗ trợ song ngữ **Tiếng Việt / English** (mặc định Tiếng Việt).

## Cập nhật link GitHub & bản phát hành
Mở file `src/config/release.ts` và thay `githubRepo: 'your-username/maclean'` bằng tên repo GitHub thật của bạn — toàn bộ nút **Tải `.dmg`**, **GitHub**, **Releases**, **Báo lỗi** sẽ tự cập nhật theo.

## Chạy local & Build
```bash
npm install
npm run dev
npm run build
```

## Deploy miễn phí lên Vercel
Đẩy repo này lên GitHub và import vào Vercel (hoặc chạy `npx vercel`) — tự động nhận diện Vite và deploy trong ~30 giây.
