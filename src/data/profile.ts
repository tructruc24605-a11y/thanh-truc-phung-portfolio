/**
 * All site content lives here. Edit this file to update text, dates, images or links.
 * Image paths are relative to /public (e.g. public/images/portrait.jpg -> "images/portrait.jpg").
 * Photos used in galleries are listed in src/data/media.ts and referenced here by id.
 */

export const site = {
  /** Brand name used in the header, footer, tab title and metadata. */
  brand: 'Thanh Truc Phung',
  siteTitle: 'Thanh Truc Phung | Business & Operations Portfolio',
  siteSubtitle: 'Business & Operations Portfolio',
  /** Full Vietnamese name, kept in the personal introduction and the CV. */
  name: 'Phùng Thị Thanh Trúc',
  nameUpper: 'PHÙNG THỊ THANH TRÚC',
  title: 'Business Administration Student',
  focus: ['Operations', 'Logistics', 'Procurement', 'Project Management'],
  tagline: 'Connecting Business Thinking, Data Analytics & Operational Excellence.',
  intro:
    'Sinh viên năm cuối ngành Quản trị kinh doanh tại Đại học Bách khoa Hà Nội. Mình quan tâm đến cách doanh nghiệp vận hành: từ nguồn cung, sản xuất đến giao hàng, và thích dùng dữ liệu để hỗ trợ ra quyết định.',
  /** Three short reasons a recruiter should keep reading — each backed by a section below. */
  highlights: [
    { label: 'Manufacturing exposure', text: 'Làm việc tại nhà máy Nexvina (2022)' },
    { label: 'Data-driven', text: 'Excel, Power BI, SQL Server, Tableau' },
    { label: 'Logistics research', text: 'SLR về AI & Digital Twin chặng cuối' },
  ],
  lookingFor: 'Open to internships: Procurement · Logistics · Project Management',
  email: 'tructructruc05@gmail.com',
  phone: '0986224405',
  phoneIntl: '+84986224405',
  location: 'Hanoi, Vietnam',
  /**
   * CV link. '#cv' opens the built-in printable CV page.
   * To serve your own PDF: put it in public/ (e.g. public/cv.pdf) and set cvUrl: 'cv.pdf'.
   */
  cvUrl: '#cv',
  /**
   * Social links. Only entries with a url are shown. Add confirmed links only.
   * Example: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/your-handle' }
   */
  socials: [] as { label: string; url: string }[],
  images: {
    portrait: 'images/portrait.jpg',
    portraitWebp: 'images/portrait.webp',
    portraitSquare: 'images/portrait-square.jpg',
    /** Optional official HUST logo file, e.g. 'images/hust-logo.png'. Empty = icon placeholder. */
    universityLogo: '',
  },
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const quickFacts = [
  { label: 'University', value: 'HUST' },
  { label: 'Major', value: 'Business Administration' },
  { label: 'GPA', value: '3.1 / 4.0' },
  { label: 'Graduation', value: 'Expected 2027' },
]

export const about = {
  heading: 'Beyond Business Administration',
  lead: 'Mình học Quản trị kinh doanh, nhưng điều khiến mình tò mò nhất lại nằm phía sau một sản phẩm: nguồn lực đến từ đâu, dây chuyền vận hành ra sao, và làm thế nào để mọi thứ đến đúng nơi, đúng lúc, với chi phí hợp lý.',
  paragraphs: [
    'Những ca làm tại nhà máy Nexvina năm 2022 cho mình thấy tận mắt một dây chuyền sản xuất vận hành thế nào, và vì sao kỷ luật, quy trình và sự phối hợp giữa các vị trí lại quan trọng đến vậy.',
    'Ở trường, mình chọn đi sâu vào dữ liệu với Excel, Power BI, SQL Server và Tableau, đồng thời đang thực hiện một nghiên cứu tổng quan về AI & Digital Twin trong logistics chặng cuối.',
    'Ngoài giờ học, mình từng làm lễ tân, làm gia sư, điều phối hoạt động câu lạc bộ và nhận chụp ảnh tự do. Mỗi việc rèn cho mình một kỹ năng mà công việc vận hành cần: lắng nghe, lên kế hoạch, giữ tiến độ và bình tĩnh xử lý tình huống phát sinh.',
    'Mình đang tìm cơ hội thực tập Procurement, Logistics hoặc Project Management trong môi trường sản xuất quốc tế, nơi mình có thể học nhanh và đóng góp vào công việc thực tế.',
  ],
  /** Short development journey, built only from the facts in this profile. */
  journey: [
    { when: '2021 – 2023', what: 'Club leadership', note: 'Điều phối thành viên, lập kế hoạch và tổ chức sự kiện.' },
    { when: '2022', what: 'Factory Worker · Nexvina', note: 'Lần đầu tiếp xúc trực tiếp với dây chuyền sản xuất.' },
    { when: '2023 – 2024', what: 'Data tools', note: 'Excel for Business, Power BI và Tableau.' },
    { when: '02 – 06/2025', what: 'Management Training Program', note: 'School of Economics and Management – HUST.' },
    { when: 'Ongoing', what: 'Last-mile logistics research', note: 'Systematic Literature Review về AI & Digital Twin.' },
    { when: '2027', what: 'Expected graduation', note: 'Bachelor of Business Administration, HUST.' },
  ],
}

export const education = {
  school: 'Hanoi University of Science and Technology',
  schoolShort: 'HUST',
  degree: 'Bachelor of Business Administration',
  major: 'Business Administration',
  gpa: '3.1/4.0',
  graduation: '2027',
  interests: [
    'Operations Management',
    'Logistics & Supply Chain Management',
    'Procurement',
    'Project Management',
    'International Business',
  ],
}

export type IconKey = 'project' | 'supply' | 'data' | 'enterprise' | 'creative' | 'quality'

/**
 * level 'practice'   = đã sử dụng trong dự án / công việc (ghi rõ ở `usedIn`)
 * level 'foundation' = kiến thức học tập, định hướng phát triển — chưa phải kinh nghiệm chuyên môn
 */
export const competencies: {
  level: 'practice' | 'foundation'
  icon: IconKey
  title: string
  summary: string
  items: string[]
  usedIn?: string
  note?: string
}[] = [
  {
    level: 'practice',
    icon: 'data',
    title: 'Data Analytics & Business Intelligence',
    summary: 'Làm sạch, phân tích và trực quan hóa dữ liệu để hỗ trợ ra quyết định.',
    items: ['Microsoft Excel', 'Power BI', 'SQL Server', 'SPSS', 'Tableau', 'Data Visualization', 'Business Data Analysis'],
    usedIn: 'Dự án Business Data Analytics',
  },
  {
    level: 'practice',
    icon: 'project',
    title: 'Planning & Coordination',
    summary: 'Lập kế hoạch, phân công đầu việc và giữ tiến độ.',
    items: ['Project Planning', 'Task Coordination', 'Time Management', 'Teamwork', 'Problem Solving'],
    usedIn: 'Câu lạc bộ, freelance, lễ tân, gia sư',
  },
  {
    level: 'practice',
    icon: 'creative',
    title: 'Communication & Creative',
    summary: 'Giao tiếp với khách hàng, sản xuất hình ảnh và video.',
    items: ['Communication', 'Content Creation', 'Photography', 'Video Shooting', 'Lightroom', 'CapCut', 'Canva'],
    usedIn: 'Freelance photography & content',
  },
  {
    level: 'foundation',
    icon: 'supply',
    title: 'Logistics & Supply Chain',
    summary: 'Nền tảng về dòng chảy vật tư, hàng hóa và sản xuất.',
    items: [
      'Supply Chain Fundamentals',
      'Logistics Management Fundamentals',
      'Production Process Understanding',
      'Inventory Management Fundamentals',
      'Procurement Fundamentals',
    ],
    note: 'Lĩnh vực kiến thức và định hướng phát triển, không phải kinh nghiệm chuyên môn đã được xác nhận.',
  },
  {
    level: 'foundation',
    icon: 'quality',
    title: 'Management Fundamentals',
    summary: 'Kiến thức quản trị từ chương trình học và Management Training Program.',
    items: ['Quality Management Fundamentals', 'Project Management', 'Controlling', 'Product Costing', 'Human Capital Management'],
  },
  {
    level: 'foundation',
    icon: 'enterprise',
    title: 'Enterprise Systems & Digital',
    summary: 'Hệ thống và công cụ đã tiếp cận trong quá trình học.',
    items: ['SAP FI (coursework)', 'SAP CO (coursework)', 'SAP Fiori (coursework)', 'SEO', 'Google Analytics'],
    note: 'SAP tiếp cận qua môn học — không phải chứng chỉ SAP.',
  },
]

/** Experience: Vai trò (role) – Trách nhiệm (responsibilities) – Kết quả/đầu ra (results, only verified facts). */
export const experience: {
  period: string
  org: string
  role: string
  type: string
  scope: string
  responsibilities: string[]
  results: string[]
  photos?: string[]
}[] = [
  {
    period: '02/2026 – Present',
    org: 'Freelance',
    role: 'Photographer & Content Creator',
    type: 'Freelance',
    scope: 'Tự quản lý trọn vòng đời dự án chụp ảnh và quay video, từ tiếp nhận yêu cầu đến bàn giao.',
    responsibilities: [
      'Trao đổi yêu cầu và thống nhất phạm vi công việc với khách hàng.',
      'Lập kế hoạch thực hiện các dự án chụp ảnh và quay video.',
      'Theo dõi tiến độ và đảm bảo thời hạn bàn giao.',
      'Quản lý quá trình sản xuất và hậu kỳ (Lightroom, CapCut).',
    ],
    results: [
      'Bàn giao ảnh lookbook và video nội dung cho thương hiệu thời trang (xem Projects).',
      'Thực hiện các buổi chụp chân dung tốt nghiệp cho khách hàng.',
    ],
    photos: ['freelance-1'],
  },
  {
    period: '07/2025 – 03/2026',
    org: 'Gao Nau Studio',
    role: 'Receptionist',
    type: 'Part-time',
    scope: 'Đầu mối tiếp nhận khách hàng và điều phối lịch hẹn tại quầy lễ tân.',
    responsibilities: [
      'Tiếp nhận và hỗ trợ khách hàng.',
      'Quản lý lịch hẹn và thông tin khách hàng.',
      'Điều phối hoạt động tại quầy lễ tân.',
      'Sắp xếp công việc và xử lý các tình huống phát sinh.',
    ],
    results: ['Rèn kỹ năng giao tiếp, tổ chức công việc và xử lý tình huống trong môi trường dịch vụ.'],
    photos: ['gaonau2', 'gaonau1'],
  },
  {
    period: '01/2024 – Present',
    org: 'Private Tutor',
    role: 'Freelance Tutor',
    type: 'Freelance',
    scope: 'Tự lên kế hoạch và theo dõi tiến độ học tập cho từng học sinh.',
    responsibilities: [
      'Xây dựng kế hoạch học tập phù hợp với từng học sinh.',
      'Theo dõi tiến độ và điều chỉnh phương pháp giảng dạy.',
    ],
    results: ['Phát triển kỹ năng giao tiếp, truyền đạt và giải quyết vấn đề.'],
  },
  {
    period: '2022',
    org: 'Nexvina',
    role: 'Factory Worker',
    type: 'Manufacturing',
    scope: 'Làm việc trực tiếp trên dây chuyền tại môi trường sản xuất công nghiệp.',
    responsibilities: [
      'Tiếp xúc trực tiếp với môi trường sản xuất công nghiệp.',
      'Tìm hiểu quy trình vận hành dây chuyền tại nhà máy.',
      'Tuân thủ quy trình làm việc và yêu cầu kiểm soát chất lượng.',
    ],
    results: ['Hiểu thực tế về quy trình, kỷ luật và sự phối hợp giữa các vị trí trong nhà máy.', 'Rèn luyện tính kỷ luật, trách nhiệm và khả năng phối hợp.'],
  },
]

export type VisualKey = 'lastmile' | 'analytics' | 'leadership' | 'photo'

/** Projects as case studies: Background – Objectives – Methods/Tools – Key findings/Outputs. */
export const projects: {
  visual: VisualKey
  title: string
  category: string
  status: string
  role?: string
  background: string
  objectives: string[]
  methods: string[]
  tools: string[]
  outputsTitle: string
  outputs: string[]
  note?: string
  /** Photo ids from src/data/media.ts. Empty = illustrated visual. */
  photos?: string[]
  /** Photo shown as the card cover (defaults to the first photo). */
  cover?: string
}[] = [
  {
    visual: 'lastmile',
    title: 'AI & Digital Twin in Urban Last-Mile Logistics',
    category: 'Academic Research',
    status: 'Ongoing',
    role: 'Thực hiện tổng quan tài liệu',
    background:
      'Nghiên cứu ứng dụng trí tuệ nhân tạo và Digital Twin trong tối ưu hóa hoạt động giao hàng chặng cuối tại logistics đô thị, với bối cảnh hướng tới doanh nghiệp giao hàng tại Việt Nam.',
    objectives: [
      'Tìm hiểu khả năng cải thiện hiệu quả vận hành giao hàng chặng cuối.',
      'Đánh giá rào cản ứng dụng và điều kiện triển khai.',
      'Đề xuất mô hình và định hướng nghiên cứu cho doanh nghiệp tại Việt Nam.',
    ],
    methods: [
      'Systematic Literature Review (SLR).',
      'Quy trình tổng quan tài liệu theo PRISMA 2020.',
      'Phân tích các nghiên cứu về AI, Digital Twin và logistics đô thị.',
    ],
    tools: ['Research', 'Supply Chain Management', 'Data Analysis', 'Technology & Innovation'],
    outputsTitle: 'Đầu ra dự kiến',
    outputs: [
      'Tổng hợp đánh giá về hiệu quả vận hành, rào cản và điều kiện triển khai.',
      'Định hướng nghiên cứu cho doanh nghiệp giao hàng chặng cuối tại Việt Nam.',
    ],
    note: 'Nghiên cứu học thuật đang thực hiện — không phải hệ thống đã triển khai tại doanh nghiệp.',
  },
  {
    visual: 'analytics',
    title: 'Business Data Analytics',
    category: 'Academic Projects',
    status: 'Coursework',
    background:
      'Các dự án phân tích dữ liệu kinh doanh và thống kê ứng dụng trong quá trình học, tập trung vào xử lý dữ liệu, trực quan hóa thông tin và hỗ trợ ra quyết định.',
    objectives: ['Biến dữ liệu thô thành báo cáo dễ đọc.', 'Hỗ trợ ra quyết định bằng phân tích và trực quan hóa.'],
    methods: ['Thu thập và làm sạch dữ liệu.', 'Xây dựng dashboard và báo cáo.', 'Phân tích dữ liệu kinh doanh.'],
    tools: ['Excel', 'Power BI', 'SQL Server', 'SPSS', 'Tableau'],
    outputsTitle: 'Đầu ra',
    outputs: [
      'Báo cáo Power BI “Báo cáo phân tích doanh thu” gồm các trang Phân tích doanh thu, Phân tích marketing và BCTC công ty, có bộ lọc theo nguồn traffic, thương hiệu, dòng sản phẩm, vùng và tỉnh.',
      'Trình bày kết quả và đề xuất giải pháp.',
    ],
    photos: ['data-analytics-1'],
  },
  {
    visual: 'leadership',
    title: 'Leadership & Event Management',
    category: 'Leadership',
    status: '2021 – 2023',
    role: 'Chủ nhiệm câu lạc bộ',
    background: 'Trải nghiệm lãnh đạo và điều phối hoạt động câu lạc bộ, tổ chức các chương trình phát triển kỹ năng và sự kiện.',
    objectives: ['Tổ chức các chương trình phát triển kỹ năng và sự kiện.', 'Kết nối thành viên và phát triển tinh thần đội nhóm.'],
    methods: ['Xây dựng kế hoạch hoạt động.', 'Phân công công việc và theo dõi tiến độ.', 'Quản lý và điều phối đội ngũ thành viên.'],
    tools: ['Leadership', 'Teamwork', 'Event Planning', 'Communication', 'Project Coordination'],
    outputsTitle: 'Ghi nhận',
    outputs: ['Giấy chứng nhận thành tích của Câu lạc bộ Tình nguyện, ghi nhận sự cống hiến và hỗ trợ liên tục cho CLB.'],
    photos: ['leadership-4', 'leadership-3', 'club-1', 'club-2'],
  },
  {
    visual: 'photo',
    title: 'Freelance Photography & Content Creation',
    category: 'Freelance Project',
    status: '2026 – Present',
    role: 'Photographer & Content Creator',
    background:
      'Các dự án chụp ảnh và sáng tạo nội dung cho thương hiệu thời trang, cùng các buổi chụp chân dung tốt nghiệp, từ tiếp nhận yêu cầu đến sản xuất và bàn giao sản phẩm.',
    objectives: ['Tạo hình ảnh và video đúng yêu cầu của khách hàng.', 'Bàn giao đúng thời hạn đã thống nhất.'],
    methods: ['Trao đổi yêu cầu khách hàng.', 'Lập kế hoạch thực hiện.', 'Chụp ảnh, quay video và hậu kỳ.', 'Quản lý tiến độ bàn giao.'],
    tools: ['Photography', 'Video Shooting', 'Lightroom', 'CapCut', 'Client Communication'],
    outputsTitle: 'Sản phẩm',
    outputs: ['Ảnh lookbook và video nội dung cho trang thương hiệu thời trang.', 'Ảnh chân dung tốt nghiệp.'],
    photos: ['portfolio-content-7', 'portfolio-content-12', 'freelance-1', 'freelance-3', 'freelance-2', 'portfolio-content-8'],
    cover: 'portfolio-content-7',
  },
]

export const certifications: {
  title: string
  issuer: string
  date?: string
  details?: string[]
}[] = [
  {
    title: 'Management Training Program',
    issuer: 'School of Economics and Management – HUST',
    date: '02/2025 – 06/2025',
    details: ['Human Capital Management', 'Controlling', 'Product Costing', 'Project Management', 'Quality Management'],
  },
  { title: 'Microsoft Office Specialist (MOS)', issuer: 'Microsoft', details: ['Excel', 'Word', 'PowerPoint'] },
  { title: 'Power BI for Beginners', issuer: 'Microsoft Power Platform', date: '2024' },
  { title: 'Tableau Data Visualization', issuer: 'Coursera', date: '2024' },
  { title: 'Excel for Business: Advanced Functions', issuer: 'Udemy', date: '2023' },
]

export const languages: { name: string; level: string; detail: string }[] = [
  { name: 'Vietnamese', level: 'Native', detail: 'Tiếng mẹ đẻ.' },
  { name: 'English', level: 'IELTS 5.0', detail: 'Chứng chỉ đã hết hạn năm 2025.' },
  { name: 'Chinese', level: 'HSK 4 learning level', detail: 'Đang học ở trình độ HSK 4 — chưa thi chứng chỉ.' },
]

export const contact = {
  heading: "Let's Connect",
  paragraphs: [
    'Mình luôn sẵn sàng kết nối và tìm kiếm cơ hội thực tập trong các lĩnh vực Project Management, Logistics và Procurement.',
    'Mình mong muốn được học hỏi, phát triển chuyên môn và đóng góp vào hoạt động của doanh nghiệp trong môi trường làm việc chuyên nghiệp, năng động và quốc tế.',
  ],
}


export const footer = {
  line: 'Business Administration | Operations | Logistics | Procurement | Project Management',
  copyright: '© 2026 Thanh Truc Phung (Phùng Thị Thanh Trúc). All rights reserved.',
}
