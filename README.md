# Thanh Truc Phung | Business & Operations Portfolio

React + TypeScript + Tailwind CSS + Lucide Icons, built with Vite.

## Chạy & build
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # xuất ra thư mục dist/ — upload lên Vercel, Netlify, GitHub Pages...
```

## Chỉnh nội dung
Toàn bộ nội dung nằm trong `src/data/profile.ts` (giới thiệu, kỹ năng, kinh nghiệm, dự án, chứng chỉ, ngôn ngữ, liên hệ).

## Ảnh
- Ảnh chân dung: `public/images/portrait.jpg` (+ `portrait.webp`, tỷ lệ 4:5) và `public/images/portrait-square.jpg` (1:1).
- Ảnh hoạt động / dự án: bản WebP đã tối ưu nằm trong `public/images/portfolio/` (mỗi ảnh có 2 kích thước 720 và 1440 px).
  Danh sách ảnh, chú thích và alt text nằm ở `src/data/media.ts`; gắn ảnh vào kinh nghiệm/dự án bằng `photos: ['id']` trong `profile.ts`.
- Ảnh gốc của bạn không bị dùng trực tiếp hay ghi đè.
- Thêm ảnh mới: xuất file WebP vào `public/images/portfolio/`, thêm 1 dòng vào `media.ts`, rồi thêm id vào `photos` của mục tương ứng.
- Logo HUST: đặt file logo chính thức vào `public/images/` và điền `site.images.universityLogo`.

## Mạng xã hội
Điền vào `site.socials` trong `profile.ts`, ví dụ `{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/...' }`. Chỉ link có `url` mới hiển thị.

## SEO sau khi triển khai
Trong `index.html`, đổi `og:image` và `twitter:image` thành đường dẫn đầy đủ (ví dụ `https://ten-mien-cua-ban.com/images/og-cover.jpg`) để ảnh xem trước hiện đúng khi chia sẻ link.

## CV
Mặc định nút CV mở trang CV in được (`#cv`, chọn Print → Save as PDF). Để dùng file PDF thật: đặt `public/cv.pdf` và sửa `site.cvUrl = 'cv.pdf'`.

## Form liên hệ
Chưa có backend: form kiểm tra dữ liệu rồi mở ứng dụng email của người gửi (mailto) với nội dung điền sẵn. Muốn gửi trực tiếp, có thể nối với Formspree/EmailJS trong `src/components/Contact.tsx`.
