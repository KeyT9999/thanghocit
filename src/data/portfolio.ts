export interface PortfolioProfile {
  name: string
  handle: string
  role: string
  location: string
  email: string
  githubUrl: string
  tiktokUrl: string
  tiktokHandle: string
  shortIntro: string
  bio: string
  contactPitch: string
  focusAreas: string[]
}

export interface PortfolioEducation {
  institution: string
  major: string
  period: string
  status: string
  description: string
}

export interface PortfolioAward {
  title: string
  competition: string
  organizer: string
  year: string
  result: string
  projectSlug: string
  summary: string
}

export interface PortfolioCertification {
  title: string
  year: string
  category: string
}

export interface CapabilityItem {
  name: string
  note: string
  projectSlugs: string[]
}

export interface CapabilityGroup {
  id: string
  label: string
  title: string
  items: CapabilityItem[]
}

export interface ProjectMetric {
  label: string
  value: string
  detail: string
}

export interface ProjectRepository {
  label: string
  url: string
}

export interface ArchitectureLayer {
  stage: string
  title: string
  components: string[]
  note: string
}

export interface PortfolioProject {
  slug: string
  title: string
  shortTitle: string
  category: string
  period: string
  role: string
  featured: boolean
  summary: string
  lead: string
  technologies: string[]
  metrics: ProjectMetric[]
  repositories?: ProjectRepository[]
  liveUrl?: string
  architecture: ArchitectureLayer[]
  keyFeatures: { title: string; description: string }[]
  technicalDetails: { label: string; points: string[] }[]
  testing?: {
    tools: string[]
    coverage: string
    description: string
  }
  integrations: { name: string; purpose: string }[]
  recognition?: {
    title: string
    organizer: string
    level: string
  }
}

export const PORTFOLIO_PROFILE: PortfolioProfile = {
  name: 'Trần Kim Thắng',
  handle: 'KeyT9999',
  role: 'Backend & Full-Stack Software Engineer',
  location: 'Đà Nẵng, Việt Nam',
  email: 'trankimthang0207@gmail.com',
  githubUrl: 'https://github.com/KeyT9999',
  tiktokUrl: 'https://www.tiktok.com/@thang.hocit',
  tiktokHandle: '@thang.hocit',
  shortIntro:
    'Thiết kế hệ thống Backend, cơ sở dữ liệu quy mô lớn và tích hợp AI vào sản phẩm thực tế. Tác giả kho AI Skill tại ThangHocIT.',
  bio: 'Làm việc trực tiếp từ khâu thiết kế kiến trúc, mô hình dữ liệu đến triển khai vận hành cho cả hệ thống doanh nghiệp (ERP, quản trị tri thức nội bộ) lẫn sản phẩm thương mại đang chạy thật. Công nghệ chính gồm Node.js (NestJS 11, Express 5, TypeScript), Java Spring Boot 3.2, Python FastAPI (SAG/RAG, Speech AI), PostgreSQL, MongoDB Replica Set, Redis/BullMQ cùng hạ tầng Docker, Kubernetes và AWS.',
  contactPitch:
    'Sẵn sàng trao đổi về vị trí Backend / Full-Stack, thiết kế kiến trúc hệ thống hoặc hợp tác xây dựng sản phẩm tích hợp AI. Bạn có thể gửi email trực tiếp bên dưới.',
  focusAreas: [
    'Node.js & NestJS 11',
    'Java Spring Boot 3.2',
    'TypeScript & React 19',
    'PostgreSQL & MongoDB',
    'RAG / SAG & FastAPI',
    'Docker, Kubernetes & AWS',
  ],
}

export const PORTFOLIO_EDUCATION: PortfolioEducation = {
  institution: 'Đại học FPT (FPT University)',
  major: 'Kỹ thuật Phần mềm (Software Engineering)',
  period: '09/2022–01/2027',
  status: 'Sinh viên năm cuối · Team Leader đồ án tốt nghiệp',
  description:
    'Theo học chuyên ngành Kỹ thuật Phần mềm, tập trung vào kiến trúc hệ thống phân tán (Modular Monolith, Microservices), thiết kế cơ sở dữ liệu quy mô lớn (PostgreSQL, MongoDB Replica Set), phân quyền động (RBAC/ACL), kiểm thử tự động và tích hợp AI cho bài toán doanh nghiệp.',
}

export const PORTFOLIO_AWARDS: PortfolioAward[] = [
  {
    title: 'Finalist · AI4SE: Prompt Your Future Competition 2025',
    competition: 'AI4SE: Prompt Your Future',
    organizer: 'Đại học FPT (FPT University)',
    year: '2025',
    result: 'Vòng Chung kết (Finalist)',
    projectSlug: 'restaurant-booking-platform',
    summary:
      'Vào vòng chung kết cuộc thi AI4SE: Prompt Your Future 2025 do Đại học FPT tổ chức với dự án Restaurant Booking Platform, ứng dụng OpenAI API gợi ý món ăn trên nền Java Spring Boot 3.2.',
  },
]

export const PORTFOLIO_CERTIFICATIONS: PortfolioCertification[] = [
  {
    title: 'AI Agents in Java with Generative AI',
    year: '2025',
    category: 'AI & Java',
  },
  {
    title: 'Web Design for Everybody: Basics of Web Development & Coding Specialization',
    year: '2025',
    category: 'Phát triển Web',
  },
]

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: 'backend',
    label: 'Backend',
    title: 'Backend & Frameworks',
    items: [
      {
        name: 'Node.js & NestJS 11 (TypeScript)',
        note: 'Thiết kế Modular Monolith, 9 Bounded Contexts, API Gateway, Guards và Interceptors.',
        projectSlugs: ['continuum-ai-platform', 'tami-garment-erp'],
      },
      {
        name: 'Express 5 & RESTful API',
        note: 'Xây dựng backend thương mại điện tử đang vận hành thật, xử lý Webhook, Cronjobs và Socket.IO.',
        projectSlugs: ['keyt-shop-ecosystem'],
      },
      {
        name: 'Java & Spring Boot 3.2',
        note: 'Phát triển theo mô hình phân tầng Controller, Service, Repository cùng JPA/Hibernate và Spring Security.',
        projectSlugs: ['restaurant-booking-platform', 'ebook-reading-website'],
      },
      {
        name: 'Python FastAPI (AI Services)',
        note: 'Xây dựng dịch vụ SAG/RAG truy xuất tri thức và Speech AI chấm điểm phát âm tự động.',
        projectSlugs: ['continuum-ai-platform', 'keyt-shop-ecosystem'],
      },
    ],
  },
  {
    id: 'database',
    label: 'CSDL & Hàng đợi',
    title: 'Cơ sở dữ liệu & Hàng đợi',
    items: [
      {
        name: 'PostgreSQL 15 & TypeORM',
        note: 'Thiết kế schema 61 bảng chuẩn hóa (117 khóa ngoại), lưu snapshot lịch sử và tối ưu index.',
        projectSlugs: ['tami-garment-erp', 'continuum-ai-platform', 'restaurant-booking-platform'],
      },
      {
        name: 'MongoDB 7.0 Replica Set & Mongoose',
        note: 'Mô hình Database-per-Service trên cụm 3-node rs0, Aggregation và giao dịch ACID nhiều bản ghi.',
        projectSlugs: ['continuum-ai-platform', 'keyt-shop-ecosystem'],
      },
      {
        name: 'Redis 7.2, BullMQ & Outbox Pattern',
        note: 'Xử lý hàng đợi bất đồng bộ (OCR, Audio, Mail), Dead-Letter Queue và đảm bảo xử lý At-Least-Once.',
        projectSlugs: ['continuum-ai-platform'],
      },
      {
        name: 'Qdrant / LanceDB & MySQL',
        note: 'Lưu trữ Vector Embeddings cho RAG/SAG và thiết kế cơ sở dữ liệu quan hệ MySQL.',
        projectSlugs: ['continuum-ai-platform', 'ebook-reading-website'],
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI & RAG/SAG',
    title: 'AI, RAG/SAG & Speech AI',
    items: [
      {
        name: 'SAG Architecture & Laya Local Router',
        note: 'SQL-Retrieval Augmented Generation, Dynamic Hyperedges và suy luận nhiều bước kèm trích dẫn nguồn.',
        projectSlugs: ['continuum-ai-platform'],
      },
      {
        name: 'Faster-Whisper ASR & Silero VAD',
        note: 'Chấm điểm phát âm theo 4 tiêu chí (Accuracy, Pronunciation, Fluency, Rhythm) kết hợp Fugashi.',
        projectSlugs: ['keyt-shop-ecosystem'],
      },
      {
        name: 'OpenAI API, Gemini AI & Azure Neural TTS',
        note: 'Gợi ý thông minh, kiểm duyệt nội dung và tổng hợp giọng đọc kèm cache 2 tầng RAM/SSD.',
        projectSlugs: ['keyt-shop-ecosystem', 'restaurant-booking-platform', 'ebook-reading-website'],
      },
      {
        name: 'LLM PII Security Gateway & MCP Server',
        note: 'Tự động phát hiện và ẩn dữ liệu nhạy cảm (PII) trước khi gửi tới LLM, hỗ trợ giao thức MCP.',
        projectSlugs: ['continuum-ai-platform'],
      },
    ],
  },
  {
    id: 'security',
    label: 'Bảo mật',
    title: 'Bảo mật, Phân quyền & Audit',
    items: [
      {
        name: 'Dynamic RBAC & Scoped ACL Guard',
        note: 'Phân quyền động đa phòng ban, lọc quyền tài liệu trước khi truy xuất RAG và ẩn cột đơn giá nhạy cảm.',
        projectSlugs: ['tami-garment-erp', 'continuum-ai-platform', 'restaurant-booking-platform'],
      },
      {
        name: 'Argon2id, JWT, OAuth2, TOTP & Session Fence',
        note: 'Xác thực đa phương thức (Google, Zalo OAuth2, 2FA), chống CSRF và kiểm soát phiên đăng nhập.',
        projectSlugs: ['continuum-ai-platform', 'keyt-shop-ecosystem', 'restaurant-booking-platform'],
      },
      {
        name: 'Append-Only Diff Audit Log & Idempotency',
        note: 'Ghi nhật ký thay đổi bất biến từng trường dữ liệu (old/new value) và chống gửi trùng request.',
        projectSlugs: ['tami-garment-erp', 'continuum-ai-platform'],
      },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & 3D',
    title: 'Frontend, Realtime & Đồ họa 3D',
    items: [
      {
        name: 'Next.js 16, React 19 & TypeScript',
        note: 'App Router, TanStack Query v5, Zustand v5, React Hook Form, Zod và Tailwind CSS 4.',
        projectSlugs: ['continuum-ai-platform', 'tami-garment-erp', 'keyt-shop-ecosystem'],
      },
      {
        name: 'Socket.IO, WebSocket & BFF SSE Streaming',
        note: 'Xây dựng chat hai chiều theo thời gian thực và stream từng bước suy luận AI về trình duyệt.',
        projectSlugs: ['continuum-ai-platform', 'keyt-shop-ecosystem', 'restaurant-booking-platform'],
      },
      {
        name: 'Three.js WebGL & GSAP Motion',
        note: 'Dựng giám khảo Robot 3D tương tác, mô phỏng 3D và hiệu ứng chuyển động giao diện.',
        projectSlugs: ['keyt-shop-ecosystem', 'continuum-ai-platform'],
      },
    ],
  },
  {
    id: 'devops',
    label: 'Cloud & Kiểm thử',
    title: 'Cloud, DevOps & Kiểm thử',
    items: [
      {
        name: 'Docker, Kubernetes (Helm) & AWS Terraform',
        note: 'Triển khai EC2, S3 Presigned URL (SHA-256), CloudFront WAF và CI/CD với GitHub Actions OIDC.',
        projectSlugs: ['continuum-ai-platform', 'tami-garment-erp'],
      },
      {
        name: 'OpenTelemetry, Prometheus & Pino',
        note: 'Theo dõi distributed tracing (bullmq-otel), thu thập metrics hiệu năng và structured logging.',
        projectSlugs: ['continuum-ai-platform', 'tami-garment-erp'],
      },
      {
        name: 'k6 Load Testing, Jest, fast-check & JaCoCo',
        note: 'Load test 100 VUs (0% lỗi), Property-Based Testing, Supertest và JUnit 5/JaCoCo (>80% coverage).',
        projectSlugs: ['tami-garment-erp', 'keyt-shop-ecosystem', 'restaurant-booking-platform'],
      },
    ],
  },
]

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'continuum-ai-platform',
    title: 'Continuum AI: Enterprise Knowledge & SAG Platform',
    shortTitle: 'Continuum AI',
    category: 'Hệ thống phân tán & AI (RAG/SAG)',
    period: 'Đồ án tốt nghiệp · 2026–2027',
    role: 'Team Leader · Lead Full-Stack & AI Engineer',
    featured: true,
    summary:
      'Nền tảng quản lý công việc và lưu trữ tri thức nội bộ giúp doanh nghiệp không bị mất thông tin khi bàn giao nhân sự, kết hợp kiến trúc SAG (Query-Time Dynamic Hyperedges) và Laya Local Router trên 9 Bounded Services.',
    lead:
      'Trưởng nhóm 5 thành viên và là người đóng góp mã nguồn nhiều nhất dự án (240+ commits qua 4 repo: Backend, Frontend, AI Engine và Docs). Trực tiếp thiết kế 9 dịch vụ tách biệt dữ liệu, cơ chế phân nhánh hội thoại Zero-Copy Thread Lineage, bộ nhớ hai chiều thời gian Bi-temporal ECCE và luồng stream tiến trình suy luận AI qua SSE.',
    technologies: [
      'NestJS 11',
      'TypeScript',
      'Next.js 16',
      'React 19',
      'Python FastAPI',
      'SAG & Laya Router',
      'MongoDB 7.0 Replica Set',
      'PostgreSQL',
      'Qdrant Vector DB',
      'Redis 7.2 & BullMQ',
      'Transactional Outbox',
      'OpenTelemetry & Prometheus',
      'Docker & Kubernetes Helm',
    ],
    metrics: [
      {
        label: 'Kiến trúc lõi',
        value: '9 Services',
        detail: 'Bounded Contexts tách riêng DB trên cụm MongoDB 7.0 Replica Set',
      },
      {
        label: 'Đóng góp mã nguồn',
        value: '240+ Commits',
        detail: 'Dẫn đầu đóng góp trên cả 4 repo (BE, FE, SAG AI, Docs)',
      },
      {
        label: 'Truy xuất tri thức',
        value: 'SAG + Laya',
        detail: 'Dynamic Hyperedges, Zero-Copy Lineage và Bi-temporal ECCE',
      },
      {
        label: 'Độ tin cậy',
        value: 'Outbox + DLQ',
        detail: 'Đảm bảo xử lý At-Least-Once qua BullMQ, OpenTelemetry và Helm HPA',
      },
    ],
    repositories: [
      { label: 'GitHub Org: DATN-SPRING2027', url: 'https://github.com/DATN-SPRING2027' },
      { label: 'Backend (NestJS 11)', url: 'https://github.com/DATN-SPRING2027/DATN-BE' },
      { label: 'SAG & Laya AI Engine', url: 'https://github.com/DATN-SPRING2027/sag-laya-integration' },
      { label: 'Frontend (Next.js 16)', url: 'https://github.com/DATN-SPRING2027/DATN-FE' },
    ],
    architecture: [
      {
        stage: 'Tầng 1',
        title: 'Next.js 16 & React 19 Client',
        components: ['BFF SSE Streaming', 'Project Mind Map UI', 'TanStack Query v5', 'Zustand'],
        note: 'Hiển thị trực tiếp từng bước suy luận AI theo thời gian thực và dựng sơ đồ tri thức dự án.',
      },
      {
        stage: 'Tầng 2',
        title: 'API Gateway & Bảo mật Zero-Trust',
        components: ['Argon2id Auth', 'CSRF & Session Fence', 'Pre-Retrieval ACL', 'PII Masking Gateway'],
        note: 'Kiểm soát quyền truy cập theo từng dự án và tự động ẩn dữ liệu nhạy cảm trước khi gửi tới LLM.',
      },
      {
        stage: 'Tầng 3',
        title: '9 Bounded Services & Outbox Workers',
        components: ['IAM / Capture / Task / Handover', 'Chat / Ingestion / Jira / Lifecycle', 'Redis 7.2 & BullMQ', 'Dead-Letter Queue'],
        note: 'Xử lý nền các tác vụ nặng (OCR tài liệu, ghi âm bàn giao, gửi mail) với cơ chế At-Least-Once.',
      },
      {
        stage: 'Tầng 4',
        title: 'Lưu trữ đa mô hình & SAG AI Engine',
        components: ['MongoDB 7.0 3-Node rs0', 'Python FastAPI + Laya Router', 'PostgreSQL Event Graph', 'Qdrant Vector DB'],
        note: 'Tách biệt dữ liệu theo từng dịch vụ, hỗ trợ truy vấn nhiều bước có trích dẫn và bộ nhớ Bi-temporal.',
      },
    ],
    keyFeatures: [
      {
        title: 'Kiến trúc 9 Bounded Services & Database-per-Service',
        description:
          'Tách rõ 9 miền nghiệp vụ (IAM, Capture, Task, Lifecycle, Chat, Handover, Ingestion, Notification, Jira) với cơ sở dữ liệu độc lập trên cụm 3-node MongoDB 7.0 Replica Set.',
      },
      {
        title: 'Permission-Aware SAG & Laya Local Router',
        description:
          'Kết hợp Laya Router phân loại truy vấn tức thời với kiến trúc SAG (Event-Entity indexing, Dynamic Hyperedges) hỗ trợ cả tìm kiếm vector nhanh lẫn suy luận nhiều bước kèm trích dẫn.',
      },
      {
        title: 'Zero-Copy Thread Lineage & Bi-Temporal ECCE Memory',
        description:
          'Phân nhánh hội thoại không nhân bản dữ liệu dư thừa, tự động dọn dữ liệu đã xóa bằng Tombstone GC và quản lý bộ nhớ phiên theo hai chiều thời gian.',
      },
      {
        title: 'LLM PII Security Gateway & Pre-Retrieval ACL',
        description:
          'Tự động quét và ẩn dữ liệu nhạy cảm (PII) trước khi gửi tới LLM; lọc quyền truy cập tài liệu theo vai trò và dự án ngay tại tầng Gateway.',
      },
      {
        title: 'Transactional Outbox & Hàng đợi BullMQ',
        description:
          'Đảm bảo xử lý sự kiện theo cơ chế At-Least-Once cho các tác vụ OCR tài liệu, xử lý ghi âm phỏng vấn bàn giao, đồng bộ tri thức và gửi mail với Lease Locking và Dead-Letter Queue.',
      },
      {
        title: 'Dựng Mind Map dự án & Stream SSE thời gian thực',
        description:
          'Tự động tổng hợp sơ đồ tư duy từ tri thức dự án và truyền trực tiếp từng bước suy luận AI về trình duyệt qua BFF Server-Sent Events.',
      },
    ],
    technicalDetails: [
      {
        label: 'Backend NestJS 11 & Độ tin cậy dữ liệu',
        points: [
          'API Gateway tập trung điều phối 9 Bounded Services giao tiếp theo contract nội bộ rõ ràng.',
          'Cụm MongoDB 7.0 3-Node Replica Set hỗ trợ Multi-Document ACID Transactions và tách riêng CSDL lưu log kiểm toán.',
          'Bảo mật phiên đăng nhập bằng Argon2id, CSRF Token và cơ chế Session Fence.',
        ],
      },
      {
        label: 'AI Engine (FastAPI, PostgreSQL & Qdrant)',
        points: [
          '12 bản migration PostgreSQL quản lý đồ thị sự kiện kết hợp Qdrant/LanceDB lưu Vector Embeddings.',
          'Tích hợp giao thức MCP Server (/mcp/) và kiểm tra trạng thái sẵn sàng tài liệu theo batch.',
          'Hỗ trợ truy vấn chéo nhiều dự án có phân quyền dành cho cấp quản lý.',
        ],
      },
      {
        label: 'Giám sát hệ thống & Hạ tầng Cloud-Native',
        points: [
          'OpenTelemetry (bullmq-otel) và Prometheus theo dõi độ trễ hàng đợi và lưu lượng API.',
          'Đóng gói Docker Compose và Kubernetes Helm Charts (HPA tự động mở rộng, StatefulSets, NetworkPolicies).',
        ],
      },
    ],
    testing: {
      tools: ['Jest', 'Supertest', 'Vitest', 'Pytest', 'OpenTelemetry'],
      coverage: 'Unit, Integration & E2E',
      description:
        'Kiểm thử từ tầng nghiệp vụ NestJS, luồng phân nhánh hội thoại Zero-Copy trên FastAPI cho đến giao diện Next.js 16 với Vitest.',
    },
    integrations: [
      { name: 'SAG & Laya Router Engine', purpose: 'Định tuyến truy vấn và suy luận nhiều bước có trích dẫn nguồn' },
      { name: 'Redis 7.2 & BullMQ Cluster', purpose: 'Điều phối hàng đợi OCR, xử lý ghi âm và gửi thông báo nền' },
      { name: 'Qdrant & PostgreSQL', purpose: 'Lưu trữ Vector Embeddings và đồ thị liên kết thực thể' },
      { name: 'Jira & WebSocket / SSE', purpose: 'Đồng bộ đầu việc kỹ thuật và stream tiến trình AI về giao diện' },
    ],
  },
  {
    slug: 'tami-garment-erp',
    title: 'TAMI ERP: Garment Manufacturing ERP System',
    shortTitle: 'TAMI ERP',
    category: 'Hệ thống ERP & Cơ sở dữ liệu',
    period: '01/2026–06/2026',
    role: 'Full-Stack Engineer & Database Architect',
    featured: true,
    summary:
      'Hệ thống ERP dành cho doanh nghiệp sản xuất may mặc, xây dựng trên PostgreSQL 15 (61 bảng chuẩn hóa, 117 khóa ngoại), Backend NestJS 11, Frontend React 19 và hạ tầng AWS quản lý bằng Terraform.',
    lead:
      'Thiết kế kiến trúc cơ sở dữ liệu và đặc tả các phân hệ Master Data, Executive KPI Dashboard, Dynamic RBAC và quản lý phiên đăng nhập; đồng thời dựng nền tảng Frontend chính và chạy load test k6 đạt 100 VUs với 0% lỗi.',
    technologies: [
      'NestJS 11',
      'TypeScript',
      'TypeORM 0.3',
      'PostgreSQL 15 (61 Tables)',
      'React 19',
      'Vite 6',
      'TanStack Query v5',
      'Zod & React Hook Form',
      'Dynamic RBAC',
      'Append-Only Diff Audit',
      'AWS S3 & CloudFront WAF',
      'Terraform IaC',
      'k6 Load Testing',
    ],
    metrics: [
      {
        label: 'Quy mô CSDL',
        value: '61 Bảng',
        detail: 'PostgreSQL 15 chuẩn hóa với 12 Enums và 117 khóa ngoại',
      },
      {
        label: 'Phân hệ nghiệp vụ',
        value: '7 Modules',
        detail: 'Fit Sample, PO Matrix, BOM 5 bước, Master Data, KPI, RBAC, Audit',
      },
      {
        label: 'Load test k6',
        value: '100 VUs',
        detail: '0% lỗi trên k6, độ trễ API p95 khoảng 166ms ở mức 50 VUs',
      },
      {
        label: 'Hạ tầng Cloud',
        value: 'AWS + IaC',
        detail: 'Terraform, S3 Presigned SHA-256, CloudFront OAC/WAF và OIDC',
      },
    ],
    repositories: [
      { label: 'GitHub Org: ERP-TAMI', url: 'https://github.com/ERP-TAMI' },
      { label: 'ERP Backend (NestJS 11)', url: 'https://github.com/ERP-TAMI/Erp-BE' },
      { label: 'ERP Frontend (React 19)', url: 'https://github.com/ERP-TAMI/FE-TAMI' },
      { label: 'AWS Terraform Infra', url: 'https://github.com/ERP-TAMI/infra' },
    ],
    architecture: [
      {
        stage: 'Tầng 1',
        title: 'CloudFront WAF & React 19 SPA',
        components: ['CloudFront OAC + WAF', 'Vite 6 + React 19', 'TanStack Query v5', 'Zod Schema Validation'],
        note: 'Phân phối giao diện qua CDN có tường lửa WAF và kiểm tra chặt dữ liệu bảng ma trận Màu × Cỡ.',
      },
      {
        stage: 'Tầng 2',
        title: 'NestJS 11 Modular Backend & Dynamic RBAC',
        components: ['Custom @Permission() Guard', 'Sensitive Cost Masking', 'Idempotency Keys', 'BOM 5-Step Workflow'],
        note: 'Phân quyền động theo phòng ban, tự động ẩn cột đơn giá nhạy cảm và chống gửi trùng giao dịch.',
      },
      {
        stage: 'Tầng 3',
        title: 'PostgreSQL 15 (61 bảng) & Audit bất biến',
        components: ['117 Foreign Keys', 'Historical Snapshots', 'Append-Only Diff Audit Log', 'Transactional Outbox'],
        note: 'Giữ nguyên dữ liệu PO/BOM cũ khi Master Data thay đổi và lưu vết chi tiết old/new value.',
      },
      {
        stage: 'Tầng 4',
        title: 'AWS Terraform IaC & DevSecOps CI/CD',
        components: ['Private S3 Presigned SHA-256', 'EC2 + SSM Session Manager', 'GitHub OIDC CI/CD', 'Trivy & Gitleaks'],
        note: 'Quản lý toàn bộ hạ tầng bằng Terraform, xác thực không dùng khóa tĩnh và quét lỗ hổng trước khi deploy.',
      },
    ],
    keyFeatures: [
      {
        title: 'Quản lý mẫu Fit Sample & Đơn hàng PO nhiều màu/cỡ',
        description:
          'Theo dõi vòng đời mẫu thử, tính thời gian sản xuất theo hệ số KIM và kế thừa thông số kỹ thuật sang đơn hàng PO dạng ma trận nhiều màu × nhiều cỡ.',
      },
      {
        title: 'Quy trình duyệt định mức BOM 5 phòng ban',
        description:
          'Điều phối từng bước: NVKH chọn vật tư, R&D nhập định mức, TPKH xác nhận, Kế toán nhập đơn giá và SA chốt BOM kèm lịch sử chỉnh sửa.',
      },
      {
        title: 'Master Data & Lưu snapshot lịch sử',
        description:
          'Lưu snapshot thông tin gốc (mã, tên, đơn vị) kết hợp xóa mềm cho vật tư, công đoạn và xưởng may để các đơn hàng cũ không bị sai lệch khi danh mục cập nhật.',
      },
      {
        title: 'Dynamic RBAC & Ẩn đơn giá nhạy cảm',
        description:
          'Phân quyền linh hoạt theo vai trò và phiên làm việc, tự động ẩn cột đơn giá nhạy cảm đối với những phòng ban không có quyền xem.',
      },
      {
        title: 'Append-Only Diff Audit Log',
        description:
          'Lưu lại mọi thay đổi dữ liệu (old_value, new_value) kèm lý do chỉnh sửa bắt buộc trong bảng nhật ký chỉ ghi thêm.',
      },
      {
        title: 'Executive KPI Dashboard & Tài liệu S3 SHA-256',
        description:
          'Tổng hợp chỉ số vận hành cho ban giám đốc và quản lý nhiều phiên bản tài liệu kỹ thuật qua AWS S3 Presigned URL có đối chiếu SHA-256.',
      },
    ],
    technicalDetails: [
      {
        label: 'Cơ sở dữ liệu PostgreSQL 15 (61 bảng & 117 khóa ngoại)',
        points: [
          'Schema quan hệ chuẩn hóa xử lý ma trận đơn hàng nhiều màu × nhiều cỡ, định mức vật tư nhiều cấp và kế hoạch sản xuất.',
          'Ràng buộc khóa ngoại chặt chẽ, đánh index phức hợp và dùng Idempotency Keys chống ghi trùng giao dịch.',
        ],
      },
      {
        label: 'Hạ tầng AWS Terraform & DevSecOps',
        points: [
          'Quản lý toàn bộ hạ tầng AWS (ap-southeast-1) bằng Terraform: EC2, Private S3, CloudFront OAC + WAF, ECR Immutable Digest và SSM.',
          'Pipeline GitHub Actions OIDC không lưu khóa truy cập tĩnh, tích hợp quét lỗ hổng Trivy và Gitleaks tự động.',
        ],
      },
    ],
    testing: {
      tools: ['k6 Load Testing', 'Jest', 'Vitest', 'Trivy Security Scan', 'Gitleaks'],
      coverage: '100 VUs đồng thời · 0% lỗi',
      description:
        'Load test bằng k6 đạt 100 người dùng đồng thời không phát sinh lỗi, độ trễ API p95 khoảng 166ms ở mức 50 VUs.',
    },
    integrations: [
      { name: 'AWS S3 Presigned URL', purpose: 'Lưu trữ nhiều phiên bản tài liệu kỹ thuật kèm kiểm tra SHA-256' },
      { name: 'AWS CloudFront & WAF', purpose: 'Phân phối nội dung qua CDN và tường lửa bảo vệ ứng dụng web' },
      { name: 'Transactional Outbox', purpose: 'Gửi thông báo nội bộ ổn định theo sự kiện nghiệp vụ' },
      { name: 'GitHub OIDC & Terraform', purpose: 'Triển khai hạ tầng tự động không cần lưu khóa truy cập tĩnh' },
    ],
  },
  {
    slug: 'keyt-shop-ecosystem',
    title: 'KeyT Shop: Digital Commerce & AI EdTech Ecosystem',
    shortTitle: 'KeyT Shop',
    category: 'Thương mại điện tử, Speech AI & 3D',
    period: '10/2025–Hiện tại · taphoakeyt.com',
    role: 'Lead Full-Stack Developer',
    featured: true,
    summary:
      'Nền tảng bán sản phẩm số kết hợp học ngoại ngữ cùng AI đang chạy thực tế tại taphoakeyt.com (Web và Zalo Mini App), tích hợp PayOS Webhook, Socket.IO, Three.js 3D và dịch vụ chấm điểm phát âm.',
    lead:
      'Trực tiếp xây dựng trọn bộ hệ thống với hơn 300 commits (109 Backend, 192 Frontend): tự động giao tài khoản số ngay khi nhận thanh toán PayOS, hệ thống Affiliate, phòng luyện nói AI dùng Faster-Whisper + Silero VAD và giám khảo Robot 3D.',
    technologies: [
      'Node.js',
      'Express 5',
      'MongoDB & Mongoose',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'Python FastAPI',
      'Faster-Whisper ASR',
      'Silero VAD & FFmpeg',
      'Google Gemini AI',
      'Azure Neural TTS',
      'PayOS API',
      'Socket.IO',
      'Three.js 3D',
      'Jest & fast-check',
    ],
    metrics: [
      {
        label: 'Quy mô mã nguồn',
        value: '300+ Commits',
        detail: '109 commits Backend và 192 commits Frontend đang chạy thực tế',
      },
      {
        label: 'Chấm điểm nói AI',
        value: '4 Tiêu chí',
        detail: 'Accuracy, Pronunciation, Fluency, Rhythm (Faster-Whisper + VAD)',
      },
      {
        label: 'Cache giọng đọc',
        value: '2 Tầng',
        detail: 'Cache RAM + SSD giúp giảm độ trễ và chi phí Azure Neural TTS',
      },
      {
        label: 'Kiểm thử tự động',
        value: 'PBT + Jest',
        detail: 'Property-Based Testing (fast-check) trên mongodb-memory-server',
      },
    ],
    repositories: [
      { label: 'Backend (Express 5 + Speech AI)', url: 'https://github.com/KeyT9999/keyt-shop-backend' },
      { label: 'Frontend (React 19 + Three.js)', url: 'https://github.com/KeyT9999/keyt-shop-frontend' },
    ],
    liveUrl: 'https://taphoakeyt.com',
    architecture: [
      {
        stage: 'Tầng 1',
        title: 'Web React 19 & Zalo Mini App',
        components: ['Three.js Robot 3D Examiner', 'Socket.IO Live Chat', 'Passive Listening Player', 'Affiliate Portal'],
        note: 'Hỗ trợ đồng thời Web và Zalo Mini App, kết hợp mua sản phẩm số với phòng luyện nói 3D.',
      },
      {
        stage: 'Tầng 2',
        title: 'Express 5 Core Commerce & Auth',
        components: ['PayOS Webhook Checksum', 'Auto Slot Provisioning', 'JWT / OAuth2 / TOTP 2FA', 'Node-Cron & Sharp'],
        note: 'Tự động kích hoạt đơn hàng khi nhận webhook thanh toán và quản lý thời hạn gói dịch vụ.',
      },
      {
        stage: 'Tầng 3',
        title: 'Python FastAPI Speech AI Service',
        components: ['FFmpeg 16kHz PCM', 'Silero VAD', 'Faster-Whisper Timestamps', 'Fugashi + UniDic'],
        note: 'Chuẩn hóa file âm thanh, đo khoảng ngắt nghỉ và chấm điểm phát âm theo 4 tiêu chí.',
      },
      {
        stage: 'Tầng 4',
        title: 'Lưu trữ & Tối ưu cache media',
        components: ['MongoDB & Mongoose', 'Azure TTS 2-Tier Cache', 'Google Gemini AI', 'Cloudinary CDN'],
        note: 'Giảm thời gian chờ phát âm thanh bằng cache 2 tầng RAM + SSD và nén ảnh tự động trước khi tải lên.',
      },
    ],
    keyFeatures: [
      {
        title: 'Tự động cấp tài khoản số & Thanh toán PayOS',
        description:
          'Xác thực chữ ký PayOS Webhook để kích hoạt đơn hàng ngay lập tức, cấp slot tài khoản số và cập nhật tồn kho theo thời gian thực.',
      },
      {
        title: 'Dịch vụ AI chấm điểm phát âm',
        description:
          'FastAPI dùng FFmpeg đưa âm thanh về chuẩn 16kHz, Silero VAD đo khoảng nghỉ, Faster-Whisper tách mốc từng từ và Fugashi/UniDic chấm 4 tiêu chí.',
      },
      {
        title: 'Giám khảo Robot 3D & Azure Neural TTS',
        description:
          'Phòng luyện nói trực quan với mô hình Robot 3D (Three.js), kết hợp Gemini AI phản hồi hội thoại và giọng đọc Azure Neural TTS qua cache 2 tầng.',
      },
      {
        title: 'Luyện thi & học ngoại ngữ (IELTS, TOEIC, HSK, JPD)',
        description:
          'Học từ vựng, làm bài trắc nghiệm, luyện nghe thụ động và theo dõi tiến độ học cá nhân.',
      },
      {
        title: 'Hệ thống Affiliate & Chat hỗ trợ realtime',
        description:
          'Tính hoa hồng, rút tiền tự động và kênh chat hỗ trợ trực tuyến bằng Socket.IO kèm nén ảnh qua Sharp.',
      },
      {
        title: 'Bảo mật đa tầng cho Web & Zalo Mini App',
        description:
          'Hỗ trợ JWT, Google OAuth2, Zalo Auth, 2FA TOTP, Rate Limiting, reCAPTCHA và ghi log tự động xoay vòng bằng Winston.',
      },
    ],
    technicalDetails: [
      {
        label: 'Backend Express 5 & Tự động hóa vận hành',
        points: [
          'RESTful API kết hợp Socket.IO xử lý đơn hàng, thông báo trực tiếp và thống kê truy cập.',
          'Tự động gửi email xác nhận đơn và nhắc gia hạn dịch vụ bằng Node-Cron và Nodemailer.',
          'Nén và tối ưu kích thước ảnh bằng Sharp trước khi lưu lên Cloudinary.',
        ],
      },
      {
        label: 'Xử lý âm thanh & chấm điểm phát âm',
        points: [
          'Chuẩn hóa âm thanh từ nhiều thiết bị về 16kHz mono PCM WAV bằng FFmpeg.',
          'Kết hợp Faster-Whisper và Fugashi + UniDic để đối chiếu từng âm tiết và nhịp điệu câu nói.',
        ],
      },
    ],
    testing: {
      tools: ['Jest', 'Supertest', 'fast-check (Property-Based)', 'mongodb-memory-server', 'Vitest'],
      coverage: 'Property-Based & Integration',
      description:
        'Áp dụng Property-Based Testing (fast-check) cùng Jest và Supertest trên mongodb-memory-server để kiểm thử tự động các logic nghiệp vụ quan trọng.',
    },
    integrations: [
      { name: 'PayOS Payment Webhook', purpose: 'Thanh toán chuyển khoản QR tức thời và tự động giao đơn' },
      { name: 'Faster-Whisper & Silero VAD', purpose: 'Nhận diện giọng nói và chấm độ trôi chảy khi luyện nói' },
      { name: 'Gemini AI & Azure Neural TTS', purpose: 'Hỗ trợ hội thoại ngoại ngữ và tổng hợp giọng đọc tự nhiên' },
      { name: 'Zalo Mini App & Google OAuth2', purpose: 'Đăng nhập đa nền tảng và mở rộng trải nghiệm trên Zalo' },
    ],
  },
  {
    slug: 'restaurant-booking-platform',
    title: 'Restaurant Booking Platform',
    shortTitle: 'Restaurant Booking',
    category: 'Java Spring Boot & AI',
    period: '08/2025–11/2025 · Finalist AI4SE',
    role: 'Backend Developer',
    featured: false,
    summary:
      'Hệ thống đặt bàn nhà hàng trực tuyến xây dựng bằng Java Spring Boot 3.2 và PostgreSQL, tích hợp phân quyền Spring Security/OAuth2, thanh toán PayOS, chat thời gian thực WebSocket và gợi ý món ăn qua OpenAI API.',
    lead:
      'Thiết kế bộ RESTful API hoàn chỉnh, kiểm soát giao dịch thanh toán, xây dựng chat thời gian thực và đạt trên 80% unit test coverage với JUnit 5, Mockito và JaCoCo.',
    technologies: [
      'Java',
      'Spring Boot 3.2',
      'PostgreSQL',
      'Spring Security',
      'OAuth2',
      'PayOS API',
      'OpenAI API',
      'WebSocket',
      'Cloudinary',
      'JUnit 5',
      'Mockito',
      'JaCoCo',
    ],
    metrics: [
      {
        label: 'Test coverage',
        value: '>80%',
        detail: 'Unit test JUnit 5 và Mockito đo bằng JaCoCo',
      },
      {
        label: 'Thành tích',
        value: 'Finalist',
        detail: 'Vòng Chung kết AI4SE: Prompt Your Future 2025 tại ĐH FPT',
      },
      {
        label: 'Nền tảng lõi',
        value: 'Spring 3.2',
        detail: 'Kiến trúc phân tầng chuẩn kết hợp PostgreSQL và OAuth2',
      },
      {
        label: 'Dịch vụ tích hợp',
        value: '4 Tích hợp',
        detail: 'PayOS Webhook, OpenAI API, WebSocket và Cloudinary',
      },
    ],
    architecture: [
      {
        stage: 'Tầng 1',
        title: 'Xác thực & phân quyền (Spring Security)',
        components: ['RBAC (User / Customer / Admin)', 'OAuth2 Login', 'Account Approval Flow'],
        note: 'Kiểm soát quyền truy cập cho toàn bộ API đặt bàn, quản trị và đối soát thanh toán.',
      },
      {
        stage: 'Tầng 2',
        title: 'Spring Boot 3.2 Layered Services',
        components: ['Booking & Table Layout API', 'Voucher Engine', 'WebSocket Realtime Chat'],
        note: 'Tách rõ Controller, Service và Repository với unit test coverage trên 80%.',
      },
      {
        stage: 'Tầng 3',
        title: 'PostgreSQL & Dịch vụ tích hợp',
        components: ['PostgreSQL Indexed Schema', 'PayOS Payment Callback', 'OpenAI Menu Recommender', 'Cloudinary Media'],
        note: 'Đồng bộ giao dịch thanh toán bất đồng bộ và gợi ý thực đơn theo khẩu vị bằng AI.',
      },
    ],
    keyFeatures: [
      {
        title: 'Đặt bàn trực tuyến & Sơ đồ bàn',
        description:
          'Bộ RESTful API cho đăng ký, đặt bàn trước, quản lý sơ đồ bàn và áp dụng mã giảm giá.',
      },
      {
        title: 'Phân quyền đa vai trò & OAuth2',
        description:
          'Phân quyền User, Customer, Admin kèm luồng duyệt tài khoản qua Spring Security và OAuth2.',
      },
      {
        title: 'Thanh toán trực tuyến PayOS',
        description:
          'Tích hợp PayOS API xử lý thanh toán cọc/đặt bàn và tự động xác nhận trạng thái giao dịch.',
      },
      {
        title: 'Gợi ý món ăn bằng OpenAI API',
        description:
          'Dựa trên sở thích và khẩu vị để đề xuất món ăn phù hợp cho từng khách hàng.',
      },
      {
        title: 'Chat trực tiếp qua WebSocket',
        description:
          'Kênh nhắn tin hai chiều theo thời gian thực giữa khách hàng và nhân viên nhà hàng.',
      },
      {
        title: 'Quản lý ảnh món ăn trên Cloudinary',
        description:
          'Tải lên và tối ưu hình ảnh thực đơn, không gian nhà hàng và thông tin xác nhận đặt bàn.',
      },
    ],
    technicalDetails: [
      {
        label: 'Kiến trúc Backend & Cơ sở dữ liệu',
        points: [
          'Java Spring Boot 3.2 tổ chức theo chuẩn Controller, Service và Repository.',
          'Thiết kế bảng và đánh index PostgreSQL tối ưu cho truy vấn lịch đặt bàn và giao dịch.',
          'Spring Security kết hợp OAuth2 bảo vệ toàn bộ endpoint nghiệp vụ.',
        ],
      },
      {
        label: 'Realtime & Tích hợp dịch vụ',
        points: [
          'WebSocket hai chiều giúp khách hàng trao đổi nhanh với nhân viên nhà hàng.',
          'Xác thực chữ ký callback thanh toán bất đồng bộ từ PayOS API.',
          'Thiết kế prompt có cấu trúc với OpenAI API giúp gợi ý thực đơn ổn định, đúng định dạng.',
        ],
      },
    ],
    testing: {
      tools: ['JUnit 5', 'Mockito', 'JaCoCo'],
      coverage: 'Trên 80%',
      description:
        'Viết bộ unit test bằng JUnit 5 và Mockito cho các tầng dịch vụ nghiệp vụ, đạt trên 80% coverage đo qua JaCoCo.',
    },
    integrations: [
      { name: 'PayOS API', purpose: 'Thanh toán trực tuyến và đối soát trạng thái giao dịch' },
      { name: 'OpenAI API', purpose: 'Gợi ý món ăn phù hợp theo khẩu vị khách hàng' },
      { name: 'Cloudinary', purpose: 'Lưu trữ và tối ưu hình ảnh thực đơn' },
      { name: 'WebSocket', purpose: 'Nhắn tin trao đổi trực tiếp theo thời gian thực' },
    ],
    recognition: {
      title: 'AI4SE: Prompt Your Future Competition 2025',
      organizer: 'Đại học FPT (FPT University)',
      level: 'Finalist (Vòng Chung kết)',
    },
  },
  {
    slug: 'ebook-reading-website',
    title: 'Ebook Reading Website',
    shortTitle: 'Ebook Platform',
    category: 'Web Java MVC & Tích hợp AI',
    period: '05/2025–08/2025',
    role: 'Full-Stack Developer',
    featured: false,
    summary:
      'Website đọc và quản lý sách điện tử xây dựng bằng Java Servlet, JSP và MySQL; gồm trang quản trị, phân quyền 3 cấp độ và bộ tính năng AI kiểm duyệt, tóm tắt, gắn thẻ thể loại và hỏi đáp về sách.',
    lead:
      'Phụ trách trọn gói từ thiết kế cơ sở dữ liệu MySQL, phân quyền 3 cấp độ (Admin, User, Premium) đến các tính năng AI tự động kiểm duyệt, tóm tắt và gợi ý sách.',
    technologies: [
      'Java Servlet',
      'JSP',
      'MySQL',
      'AI Chat Assistant',
      'AI Recommendation',
      'AI Content Moderation',
      'AI Summarization',
      'AI Auto-tagging',
    ],
    metrics: [
      {
        label: 'Kiến trúc Web',
        value: 'Java MVC',
        detail: 'Điều phối qua Java Servlet, JSP Views và MySQL DAO',
      },
      {
        label: 'Phân quyền',
        value: '3 Cấp độ',
        detail: 'Kiểm soát quyền đọc và quản trị theo User, Premium và Admin',
      },
      {
        label: 'Tính năng AI',
        value: '4 Tác vụ',
        detail: 'Kiểm duyệt, tóm tắt, gắn thẻ thể loại và hỏi đáp về sách',
      },
      {
        label: 'Cơ sở dữ liệu',
        value: 'MySQL',
        detail: 'Schema chuẩn hóa quản lý kho sách và thống kê lượt đọc',
      },
    ],
    architecture: [
      {
        stage: 'Tầng 1',
        title: 'JSP Views & Trang quản trị Admin',
        components: ['Reader Interface', 'Admin Dashboard', '3-Tier Role Access'],
        note: 'Tách riêng giao diện đọc sách của người dùng và trang quản lý kho sách, thống kê.',
      },
      {
        stage: 'Tầng 2',
        title: 'Java Servlet MVC & Tính năng AI',
        components: ['Content Moderation', 'Auto Summarization', 'Auto-tagging', 'AI Book Chat'],
        note: 'Tự động kiểm duyệt nội dung, tạo tóm tắt và phân loại thể loại ngay khi tải sách lên.',
      },
      {
        stage: 'Tầng 3',
        title: 'Cơ sở dữ liệu MySQL',
        components: ['Normalized Book Schema', 'Reading History', 'Engagement Analytics'],
        note: 'Lưu trữ kho sách, lịch sử đọc và thống kê những đầu sách được quan tâm nhiều.',
      },
    ],
    keyFeatures: [
      {
        title: 'Đọc sách trực tuyến & Phân quyền 3 cấp độ',
        description:
          'Giao diện đọc sách gọn gàng cùng cơ chế phân quyền rõ ràng cho tài khoản User, Premium và Admin.',
      },
      {
        title: 'Trang quản trị tập trung',
        description:
          'Quản lý tài khoản người dùng, kho sách điện tử và theo dõi số liệu tương tác của bạn đọc.',
      },
      {
        title: 'Trợ lý AI hỏi đáp & Gợi ý sách',
        description:
          'Cho phép độc giả trao đổi về nội dung sách và đề xuất đầu sách phù hợp theo lịch sử đọc.',
      },
      {
        title: 'Xử lý nội dung tự động bằng AI',
        description:
          'Tự động kiểm duyệt nội dung khi tải lên, tạo đoạn tóm tắt và gắn thẻ phân loại thể loại.',
      },
    ],
    technicalDetails: [
      {
        label: 'Nền tảng MVC & Dữ liệu MySQL',
        points: [
          'Tổ chức theo mô hình MVC dùng Java Servlet xử lý nghiệp vụ và JSP hiển thị giao diện.',
          'Chuẩn hóa và tối ưu schema MySQL cho kho sách, lịch sử đọc và thống kê tương tác.',
        ],
      },
    ],
    integrations: [
      { name: 'AI Recommendation & Chat', purpose: 'Hỏi đáp nội dung sách và gợi ý đầu sách theo lịch sử đọc' },
      { name: 'AI Moderation & Auto-tagging', purpose: 'Tự động kiểm duyệt và gắn thẻ thể loại khi tải sách lên' },
    ],
  },
]

export function getPortfolioProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug)
}
