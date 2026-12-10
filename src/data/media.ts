/**
 * Optimised copies of your own photos (WebP, in public/images/portfolio/).
 * Your original files are not used or changed. Edit alt/caption text here.
 * To add a photo: export a WebP into public/images/portfolio/ and add an entry below.
 */

export type Media = {
  id: string
  alt: string
  caption: string
  width: number
  height: number
  /** [url, width] pairs, smallest first */
  srcset: [string, number][]
}

export const media: Record<string, Media> = {
  'leadership-4': { id: 'leadership-4', alt: "Thành viên câu lạc bộ trong một hoạt động tập thể ngoài trời", caption: "Hoạt động tập thể của CLB", width: 1053, height: 791, srcset: [['images/portfolio/leadership-4-720.webp', 720], ['images/portfolio/leadership-4-1440.webp', 1053]] },
  'leadership-3': { id: 'leadership-3', alt: "Thành viên câu lạc bộ chụp ảnh chung sau một sự kiện", caption: "Sự kiện của CLB", width: 960, height: 720, srcset: [['images/portfolio/leadership-3-720.webp', 720], ['images/portfolio/leadership-3-1440.webp', 960]] },
  'data-analytics-1': { id: 'data-analytics-1', alt: "Báo cáo Power BI \"Báo cáo phân tích doanh thu\" với bộ lọc và các biểu đồ doanh thu theo vùng, thương hiệu, sản phẩm", caption: "Báo cáo Power BI — trang Phân tích doanh thu", width: 799, height: 450, srcset: [['images/portfolio/data-analytics-1-720.webp', 720], ['images/portfolio/data-analytics-1-1440.webp', 799]] },
  'portfolio-content-12': { id: 'portfolio-content-12', alt: "Ảnh chân dung tốt nghiệp của khách hàng", caption: "Chân dung tốt nghiệp", width: 1279, height: 1920, srcset: [['images/portfolio/portfolio-content-12-720.webp', 480], ['images/portfolio/portfolio-content-12-1440.webp', 959]] },
  'portfolio-content-8': { id: 'portfolio-content-8', alt: "Ảnh chụp màn hình trang TikTok Seafoam.photo", caption: "Kênh Seafoam.photo", width: 887, height: 1920, srcset: [['images/portfolio/portfolio-content-8-720.webp', 333], ['images/portfolio/portfolio-content-8-1440.webp', 665]] },
  'portfolio-content-7': { id: 'portfolio-content-7', alt: "Ảnh lookbook thời trang chụp trong studio", caption: "Lookbook thời trang", width: 1439, height: 1920, srcset: [['images/portfolio/portfolio-content-7-720.webp', 540], ['images/portfolio/portfolio-content-7-1440.webp', 1079]] },
  'club-2': { id: 'club-2', alt: "Phùng Thị Thanh Trúc cầm Giấy chứng nhận thành tích của Câu lạc bộ Tình nguyện", caption: "Giấy chứng nhận thành tích — CLB Tình nguyện", width: 1280, height: 1920, srcset: [['images/portfolio/club-2-720.webp', 480], ['images/portfolio/club-2-1440.webp', 960]] },
  'club-1': { id: 'club-1', alt: "Phùng Thị Thanh Trúc ngồi làm việc cùng thành viên CLB tại bàn", caption: "Làm việc cùng thành viên CLB", width: 1242, height: 1656, srcset: [['images/portfolio/club-1-720.webp', 540], ['images/portfolio/club-1-1440.webp', 1080]] },
  'freelance-3': { id: 'freelance-3', alt: "Ảnh chụp màn hình bài đăng lookbook 8 set đồ trên trang Boon Boon Bigsize", caption: "Bài đăng lookbook — Boon Boon Bigsize", width: 887, height: 1920, srcset: [['images/portfolio/freelance-3-720.webp', 333], ['images/portfolio/freelance-3-1440.webp', 665]] },
  'freelance-2': { id: 'freelance-2', alt: "Ảnh chụp màn hình một video thời trang đăng trên trang Boon Boon Bigsize", caption: "Video nội dung — Boon Boon Bigsize", width: 887, height: 1920, srcset: [['images/portfolio/freelance-2-720.webp', 333], ['images/portfolio/freelance-2-1440.webp', 665]] },
  'freelance-1': { id: 'freelance-1', alt: "Hậu trường buổi chụp ảnh tốt nghiệp, màn hình máy ảnh hiển thị ảnh vừa chụp", caption: "Hậu trường buổi chụp tốt nghiệp", width: 887, height: 1920, srcset: [['images/portfolio/freelance-1-720.webp', 333], ['images/portfolio/freelance-1-1440.webp', 665]] },
  'gaonau1': { id: 'gaonau1', alt: "Phòng trang điểm và trang phục tại Gạo Nâu Studio", caption: "Hậu trường tại Gạo Nâu Studio", width: 1080, height: 1080, srcset: [['images/portfolio/gaonau1-720.webp', 720], ['images/portfolio/gaonau1-1440.webp', 1080]] },
  'gaonau2': { id: 'gaonau2', alt: "Phùng Thị Thanh Trúc tại Gạo Nâu Studio", caption: "Tại Gạo Nâu Studio", width: 1020, height: 1020, srcset: [['images/portfolio/gaonau2-720.webp', 720], ['images/portfolio/gaonau2-1440.webp', 1020]] },
}

export const pick = (...ids: string[]) => ids.map((id) => media[id]).filter(Boolean)
