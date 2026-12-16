export type Lang = "en" | "vi";

// Next.js 15's generated route types check `params` against a structural
// `{ [key]: string }` shape with no narrowing from `generateStaticParams`,
// so every `app/[lang]/*` entry point (layout, page, opengraph-image) must
// declare `params: Promise<{ lang: string }>` and narrow with this helper —
// declaring `Promise<{ lang: Lang }>` directly fails `next build`.
export function toLang(value: string): Lang {
  return value === "vi" ? "vi" : "en";
}

interface Localized<T> {
  en: T;
  vi: T;
}

interface MetaContent {
  name: string;
  titleEn: string;
  titleVi: string;
  location: string;
  timezone: string;
  email: string;
  phone: string;
  site: string;
  github: string;
  linkedin: string;
  yearsExp: number;
  resumeUrl: string;
}

interface NavLabels {
  about: string;
  skills: string;
  work: string;
  projects: string;
  lab: string;
  contact: string;
  resume: string;
}

interface HeroContent {
  greet: string;
  role: string;
  sub: string;
  tags: string[];
  ctaPrimary: string;
  ctaSecondary: string;
  commands: [string, string];
}

type AboutLineKind = "h" | "p" | "li";

interface AboutLine {
  kind: AboutLineKind;
  text: string;
}

interface AboutContent {
  file: string;
  lines: AboutLine[];
}

interface SkillGroup {
  key: string;
  label: Localized<string>;
  items: string[];
}

interface ExperienceEntry {
  role: Localized<string>;
  org: string;
  where: string;
  period: Localized<string>;
  duration: Localized<string>;
  tag?: "current";
  bullets: Localized<string[]>;
}

interface ProjectScreenshot {
  src: string;
  alt: Localized<string>;
}

interface Project {
  status?: "in-progress" | "maintain";
  name: string;
  url?: string;
  stack: string[];
  blurb: Localized<string>;
  scope?: Localized<string[]>;
  impact?: Localized<string[]>;
  screenshots?: ProjectScreenshot[];
  year?: number;
}

interface LabCard {
  tag: string;
  title: Localized<string>;
  stack: string[];
  log: string[];
}

interface ContactErrors {
  rate_limited: string;
  bad_email: string;
  bad_message: string;
  bad_name: string;
  invalid_json: string;
  server_not_configured: string;
  send_failed: string;
  network_error: string;
  generic: string;
}

interface ContactContent {
  title: string;
  sub: string;
  fields: { name: string; email: string; message: string };
  send: string;
  sent: string;
  errors: ContactErrors;
}

interface FooterContent {
  built: string;
  rights: string;
}

export interface PortfolioContent {
  meta: MetaContent;
  nav: Localized<NavLabels>;
  hero: Localized<HeroContent>;
  about: Localized<AboutContent>;
  skills: { groups: SkillGroup[] };
  experience: ExperienceEntry[];
  projects: Project[];
  lab: LabCard[];
  contact: Localized<ContactContent>;
  footer: Localized<FooterContent>;
}

export const content: PortfolioContent = {
  meta: {
    name: "Kien Duong",
    titleEn: "Senior Full-Stack Engineer",
    titleVi: "Kỹ sư Full-Stack Senior",
    location: "Hanoi, Vietnam",
    timezone: "GMT+7",
    email: "kienduong.hust@gmail.com",
    phone: "+84 868 605 359",
    site: "kiendt.dev",
    github: "bigbearman",
    linkedin: "kien-duong-fullstack",
    yearsExp: 10,
    resumeUrl: "/Kien_Duong_CV.pdf",
  },

  nav: {
    en: {
      about: "about",
      skills: "skills",
      work: "work",
      projects: "projects",
      lab: "lab",
      contact: "contact",
      resume: "résumé.pdf",
    },
    vi: {
      about: "giới-thiệu",
      skills: "kỹ-năng",
      work: "kinh-nghiệm",
      projects: "dự-án",
      lab: "ai-lab",
      contact: "liên-hệ",
      resume: "cv.pdf",
    },
  },

  hero: {
    en: {
      greet: "Hi there, I'm",
      role: "Senior Full-Stack Engineer",
      sub: "React · Next.js · TypeScript · AI systems (RAG, LLM agents) — 10+ years in production web apps.",
      tags: ["available for hire", "remote-first", "freelance / contract"],
      ctaPrimary: "get in touch",
      ctaSecondary: "view work",
      commands: ["whoami", "cat .profile | head -n 4"],
    },
    vi: {
      greet: "Xin chào, mình là",
      role: "Kỹ sư Full-Stack Senior",
      sub: "React · Next.js · TypeScript · hệ thống AI (RAG, LLM agent) — hơn 10 năm với web app production.",
      tags: ["đang tìm cơ hội", "remote-first", "freelance / hợp đồng"],
      ctaPrimary: "liên hệ",
      ctaSecondary: "xem dự án",
      commands: ["whoami", "cat .profile | head -n 4"],
    },
  },

  about: {
    en: {
      file: "README.md",
      lines: [
        { kind: "h", text: "# About" },
        {
          kind: "p",
          text: "Full-stack engineer with 10+ years in production web apps, now focused on AI products. I work across UI, API and data model, and with DevOps on deployment.",
        },
        {
          kind: "p",
          text: "Built a healthcare RAG chatbot (React, Laravel, PostgreSQL/pgvector) that answers from a curated knowledge base with citations and a relevance threshold. On my own time, built a five-agent pipeline on the Claude API that takes Jira tickets through analysis, fix, test and review, with human approval at key steps.",
        },
        {
          kind: "p",
          text: "Before that: 3+ years on real-time Web3 trading frontends, where a duplicate order or a stale price costs real money, and leading T4 Framework at JoomlArt (1M+ downloads).",
        },
        { kind: "h", text: "## Currently open to" },
        { kind: "li", text: "Senior Full-Stack / AI product engineering roles" },
        { kind: "li", text: "Remote-first or hybrid (based in Hanoi, GMT+7)" },
        { kind: "li", text: "Freelance and short-term contract work" },
      ],
    },
    vi: {
      file: "README.md",
      lines: [
        { kind: "h", text: "# Giới thiệu" },
        {
          kind: "p",
          text: "Kỹ sư full-stack với hơn 10 năm làm web app production, hiện tập trung vào sản phẩm AI. Mình làm xuyên suốt từ UI, API đến data model, và phối hợp với DevOps khi deploy.",
        },
        {
          kind: "p",
          text: "Đã xây chatbot RAG cho lĩnh vực y tế (React, Laravel, PostgreSQL/pgvector), trả lời từ knowledge base được tuyển chọn, có trích dẫn nguồn và ngưỡng relevance. Dự án cá nhân: pipeline 5 agent trên Claude API xử lý ticket Jira qua phân tích, fix, test và review, con người duyệt ở các bước quan trọng.",
        },
        {
          kind: "p",
          text: "Trước đó: hơn 3 năm làm frontend giao dịch Web3 real-time, nơi một lệnh trùng hay một mức giá cũ là mất tiền thật, và lead T4 Framework tại JoomlArt (1M+ lượt tải).",
        },
        { kind: "h", text: "## Đang mở cho" },
        { kind: "li", text: "Vị trí Senior Full-Stack / kỹ sư sản phẩm AI" },
        { kind: "li", text: "Remote-first hoặc hybrid (Hà Nội, GMT+7)" },
        { kind: "li", text: "Freelance và hợp đồng ngắn hạn" },
      ],
    },
  },

  skills: {
    groups: [
      {
        key: "frontend",
        label: { en: "frontend", vi: "frontend" },
        items: [
          "React",
          "Next.js (SSR / ISR)",
          "TypeScript",
          "JavaScript ES2022+",
          "React Native",
          "Tailwind CSS",
          "Performance",
        ],
      },
      {
        key: "backend",
        label: { en: "backend", vi: "backend" },
        items: [
          "Laravel",
          "PHP",
          "Node.js",
          "Express",
          "REST",
          "WebSocket",
          "SSE",
          "Python / FastAPI (working knowledge)",
          "NestJS (personal projects)",
          "BullMQ (personal projects)",
        ],
      },
      {
        key: "ai",
        label: { en: "ai · llm", vi: "ai · llm" },
        items: [
          "Claude API",
          "Anthropic SDK",
          "OpenAI API",
          "RAG pipelines",
          "Hybrid search",
          "Evaluation",
          "Prompt Engineering",
          "Multi-agent orchestration",
          "MCP",
        ],
      },
      {
        key: "data",
        label: { en: "data", vi: "dữ-liệu" },
        items: ["PostgreSQL", "pgvector", "MySQL", "Redis"],
      },
      {
        key: "infra",
        label: { en: "infra · cloud", vi: "hạ-tầng" },
        items: ["Docker", "GitHub Actions", "Nginx", "GCP", "Vercel"],
      },
      {
        key: "cms",
        label: { en: "cms", vi: "cms" },
        items: ["Joomla", "T3 / T4 Framework", "WordPress"],
      },
    ],
  },

  experience: [
    {
      role: {
        en: "Contract Engineer — Joomla Modernization",
        vi: "Contract Engineer — Hiện đại hoá Joomla",
      },
      org: "Enterprise Healthcare Client",
      where: "Remote",
      period: { en: "2026 — Present", vi: "2026 — hiện tại" },
      duration: { en: "contract", vi: "hợp đồng" },
      tag: "current",
      bullets: {
        en: [
          "Migrated 3 legacy production patient-registry sites to Joomla 5 and PHP 8; ported custom components, modules and plugins.",
          "Fixed regressions found on staging before each release and built scripts that automate the repeatable steps of the upgrade.",
        ],
        vi: [
          "Migrate 3 site patient-registry production cũ lên Joomla 5 và PHP 8; port custom component, module và plugin.",
          "Fix regression phát hiện trên staging trước mỗi lần release và viết script tự động hoá các bước lặp lại của quá trình nâng cấp.",
        ],
      },
    },
    {
      role: {
        en: "Independent Engineer — AI Projects",
        vi: "Independent Engineer — Dự án AI",
      },
      org: "Independent",
      where: "Hanoi / Remote",
      period: { en: "Jun 2026 — Present", vi: "6/2026 — hiện tại" },
      duration: { en: "7 mos", vi: "7 tháng" },
      tag: "current",
      bullets: {
        en: [
          "Built jira-mcp, a personal project: a five-agent pipeline on the Claude API (coordinator, analyzer, coder, tester, reviewer). It reads Jira tickets, asks questions when requirements are unclear, drafts a fix on an isolated branch, runs review, and waits for human approve/deny over Telegram. It halts and alerts on failure.",
          "Assigned models by task to control cost: Haiku for retrieval and reporting, Sonnet for coding and testing, Opus for coordination. Tested end to end on test repos and tickets.",
          "Use AI coding agents (Claude Code, Codex, Gemini CLI) daily for code review, test generation and refactoring, with human review before every merge.",
        ],
        vi: [
          "Xây jira-mcp (dự án cá nhân): pipeline 5 agent trên Claude API (coordinator, analyzer, coder, tester, reviewer). Đọc ticket Jira, hỏi lại khi yêu cầu chưa rõ, viết fix trên branch riêng, chạy review và chờ người duyệt approve/deny qua Telegram. Dừng và cảnh báo khi lỗi.",
          "Phân model theo tác vụ để kiểm soát chi phí: Haiku cho truy xuất và báo cáo, Sonnet cho code và test, Opus cho điều phối. Đã test end-to-end trên repo và ticket thử nghiệm.",
          "Dùng AI coding agent (Claude Code, Codex, Gemini CLI) hằng ngày cho code review, sinh test và refactor, luôn có người review trước khi merge.",
        ],
      },
    },
    {
      role: { en: "Full-Stack Developer", vi: "Full-Stack Developer" },
      org: "HealthImpact",
      where: "Remote, concurrent with Lab3",
      period: { en: "Jan 2024 — Jun 2026", vi: "1/2024 — 6/2026" },
      duration: { en: "2 yrs 6 mos", vi: "2 năm 6 tháng" },
      bullets: {
        en: [
          "Built and shipped to production an AI healthcare chatbot (React + Laravel + PostgreSQL/pgvector).",
          "Built the RAG pipeline in Laravel: document ingestion, chunking (~800 characters, 200 overlap), OpenAI embeddings, hybrid BM25 + vector search on pgvector with a relevance threshold, and prompt assembly with citations.",
          "Limited hallucination: queries below the relevance threshold return \"no information available\" without calling the model, answers are restricted to retrieved context and cite their sources.",
          "Contributed, with a teammate, to the Python (FastAPI) indexing and search service: batched embedding requests, HNSW index on pgvector, Postgres connection pool, hybrid scoring with Reciprocal Rank Fusion.",
          "Kept a curated Q&A set and re-ran it after every change to chunking, thresholds or model to catch regressions.",
          "Streamed answers over SSE, with response caching and token-budget controls to keep per-conversation LLM cost predictable.",
        ],
        vi: [
          "Xây và ship lên production chatbot AI cho y tế (React + Laravel + PostgreSQL/pgvector).",
          "Xây RAG pipeline trong Laravel: nạp tài liệu, chunking (~800 ký tự, overlap 200), OpenAI embedding, hybrid search BM25 + vector trên pgvector với ngưỡng relevance, ghép prompt kèm trích dẫn nguồn.",
          "Hạn chế hallucination: query dưới ngưỡng relevance trả về \"no information available\" mà không gọi model, câu trả lời chỉ dựa trên context truy xuất được và luôn dẫn nguồn.",
          "Cùng một đồng nghiệp phát triển service indexing và search bằng Python (FastAPI): batch request embedding, HNSW index trên pgvector, Postgres connection pool, hybrid scoring bằng Reciprocal Rank Fusion.",
          "Duy trì bộ Q&A chuẩn và chạy lại sau mỗi lần đổi chunking, ngưỡng hoặc model để bắt regression.",
          "Stream câu trả lời qua SSE, kèm response cache và token budget để chi phí LLM mỗi hội thoại dự đoán được.",
        ],
      },
    },
    {
      role: {
        en: "Senior Frontend Developer",
        vi: "Senior Frontend Developer",
      },
      org: "Lab3",
      where: "Hanoi (on-site)",
      period: { en: "Nov 2022 — Mar 2026", vi: "11/2022 — 3/2026" },
      duration: { en: "3 yrs 5 mos", vi: "3 năm 5 tháng" },
      bullets: {
        en: [
          "Core frontend engineer on a Web3 product suite, including a decentralized OTC trading platform and mention.network, built with React, Next.js and TypeScript.",
          "Built the trading surfaces: listing, offer and matching flows, escrow and settlement states, with a per-action idempotency key reused on retries so a retry cannot create a duplicate order.",
          "Real-time order book and price updates over WebSocket: reconnect with backoff, stale-data indicator, optimistic UI, and resync against server state after each reconnect.",
          "Owned wallet connection and transaction signing: multi-wallet support, chain switching, failure states, and idempotent retry on settlement.",
          "Shipped the memePire mobile app in React Native, one codebase for iOS and Android.",
          "Built reusable component libraries shared across concurrent products; improved performance, accessibility and SEO with Next.js SSR / ISR (Lighthouse 90+).",
        ],
        vi: [
          "Frontend engineer nòng cốt cho bộ sản phẩm Web3, gồm sàn giao dịch OTC phi tập trung và mention.network, xây bằng React, Next.js và TypeScript.",
          "Xây các màn giao dịch: listing, offer và matching, trạng thái escrow và settlement, với idempotency key theo từng action và dùng lại khi retry để không tạo lệnh trùng.",
          "Order book và giá real-time qua WebSocket: reconnect có backoff, chỉ báo dữ liệu cũ, optimistic UI, và resync với server sau mỗi lần reconnect.",
          "Phụ trách kết nối ví và ký giao dịch: multi-wallet, đổi chain, xử lý trạng thái lỗi, retry idempotent khi settlement.",
          "Ship app mobile memePire bằng React Native, một codebase cho iOS và Android.",
          "Xây thư viện component dùng chung cho nhiều sản phẩm song song; cải thiện hiệu năng, a11y và SEO với Next.js SSR / ISR (Lighthouse 90+).",
        ],
      },
    },
    {
      role: { en: "Tech Lead", vi: "Tech Lead" },
      org: "JoomlArt",
      where: "Hanoi (on-site)",
      period: { en: "Mar 2021 — Oct 2022", vi: "3/2021 — 10/2022" },
      duration: { en: "1 yr 8 mos", vi: "1 năm 8 tháng" },
      bullets: {
        en: [
          "Led the team through the Joomla 3 to Joomla 4 transition; shipped T4 Framework and T4 Page Builder for Joomla 4 with the stable release in August 2021.",
          "Took T4 Page Builder from early releases to v2.0 (website bundles, content blocks, add-ons, visual drag-and-drop editor); it became JoomlArt's flagship free product.",
          "Maintained JA Builder and T3 Framework for existing customers. Ran sprint planning, technical scoping, code review and releases.",
          "Mentored 2 junior developers; both were promoted to mid-level within 8 months.",
        ],
        vi: [
          "Lead team chuyển từ Joomla 3 sang Joomla 4; ship T4 Framework và T4 Page Builder cho Joomla 4 cùng bản stable tháng 8/2021.",
          "Đưa T4 Page Builder từ các bản đầu lên v2.0 (website bundle, content block, add-on, editor kéo-thả); trở thành sản phẩm miễn phí chủ lực của JoomlArt.",
          "Bảo trì JA Builder và T3 Framework cho khách hàng hiện hữu. Phụ trách sprint planning, scoping kỹ thuật, code review và release.",
          "Mentor 2 junior developer; cả hai lên mid-level trong 8 tháng.",
        ],
      },
    },
    {
      role: { en: "Senior Web Developer", vi: "Senior Web Developer" },
      org: "JoomlArt",
      where: "Hanoi (on-site)",
      period: { en: "Oct 2018 — Mar 2021", vi: "10/2018 — 3/2021" },
      duration: { en: "2 yrs 6 mos", vi: "2 năm 6 tháng" },
      bullets: {
        en: [
          "Led development of T4 Framework (1M+ downloads), JoomlArt's next-generation Joomla template framework, from architecture to public release.",
          "Built the core: drag-and-drop layout builder, theme customization panel and backend admin interface.",
          "Maintained T3 Framework in parallel: Joomla compatibility updates, bug fixes and support.",
          "Fixed recurring customer issues in the framework core instead of patching individual templates.",
        ],
        vi: [
          "Lead phát triển T4 Framework (1M+ lượt tải), template framework thế hệ mới của JoomlArt, từ kiến trúc đến public release.",
          "Xây phần core: layout builder kéo-thả, panel tuỳ biến theme và giao diện admin.",
          "Bảo trì song song T3 Framework: cập nhật tương thích Joomla, fix bug và support.",
          "Fix các lỗi khách hàng gặp lặp lại ngay trong core framework thay vì vá từng template.",
        ],
      },
    },
    {
      role: { en: "PHP Developer", vi: "PHP Developer" },
      org: "NextG Solutions",
      where: "Hanoi",
      period: { en: "Dec 2014 — Oct 2018", vi: "12/2014 — 10/2018" },
      duration: { en: "3 yrs 11 mos", vi: "3 năm 11 tháng" },
      bullets: {
        en: [
          "Backend development on PHP/Joomla projects: custom extensions and API integrations.",
          "Improved performance with database indexing, query optimization and caching.",
          "Wrote technical specs from client requirements and reviewed code for the team.",
        ],
        vi: [
          "Phát triển backend cho dự án PHP/Joomla: custom extension và tích hợp API.",
          "Cải thiện hiệu năng bằng index database, tối ưu query và caching.",
          "Viết tech spec từ yêu cầu khách hàng và review code cho team.",
        ],
      },
    },
  ],

  projects: [
    {
      status: "maintain",
      name: "HealthImpact.AI — Clinical Trial Matching",
      url: "https://demo.healthimpact.ai/",
      stack: ["React", "Laravel", "PostgreSQL", "pgvector", "OpenAI API"],
      blurb: {
        en: "AI healthcare chatbot that answers from a curated knowledge base with citations. Hybrid BM25 + vector search on pgvector, with a relevance threshold to limit hallucination.",
        vi: "Chatbot AI cho y tế, trả lời từ knowledge base được tuyển chọn và có trích dẫn nguồn. Hybrid search BM25 + vector trên pgvector, có ngưỡng relevance để hạn chế hallucination.",
      },
      scope: {
        en: [
          "Built the RAG pipeline in Laravel: ingestion, chunking, OpenAI embeddings, hybrid search and prompt assembly with citations",
          "Streamed answers to the React frontend over SSE, with response caching and token-budget controls",
          "Contributed, with a teammate, to the FastAPI indexing and search service (HNSW index, Reciprocal Rank Fusion)",
        ],
        vi: [
          "Xây RAG pipeline trong Laravel: nạp tài liệu, chunking, OpenAI embedding, hybrid search và ghép prompt kèm trích dẫn",
          "Stream câu trả lời về frontend React qua SSE, kèm response cache và token budget",
          "Cùng một đồng nghiệp phát triển service indexing và search bằng FastAPI (HNSW index, Reciprocal Rank Fusion)",
        ],
      },
      impact: {
        en: [
          "Shipped to production",
          "Queries below the relevance threshold return \"no information available\" without calling the model",
        ],
        vi: [
          "Đã ship lên production",
          "Query dưới ngưỡng relevance trả về \"no information available\" mà không gọi model",
        ],
      },
      screenshots: [
        {
          src: "/screenshots/healthimpact-chat.png",
          alt: {
            en: "HealthImpact.AI chat screen matching a patient to a clinical trial",
            vi: "Màn hình chat HealthImpact.AI ghép bệnh nhân với thử nghiệm lâm sàng",
          },
        },
        {
          src: "/screenshots/healthimpact-trials.png",
          alt: {
            en: "List of matched clinical trials in HealthImpact.AI",
            vi: "Danh sách thử nghiệm lâm sàng phù hợp trong HealthImpact.AI",
          },
        },
        {
          src: "/screenshots/healthimpact-profile.png",
          alt: {
            en: "Patient profile screen in HealthImpact.AI",
            vi: "Màn hình hồ sơ bệnh nhân trong HealthImpact.AI",
          },
        },
        {
          src: "/screenshots/healthimpact-register.png",
          alt: {
            en: "Registration screen for HealthImpact.AI",
            vi: "Màn hình đăng ký của HealthImpact.AI",
          },
        },
      ],
      year: 2025,
    },
    {
      name: "Whales Market",
      url: "https://whales.market",
      stack: ["React", "Next.js", "TypeScript"],
      blurb: {
        en: "Decentralized pre-market OTC exchange for trading tokens before they list. Frontend engineer on the trading dashboard, order book, and settlement flows.",
        vi: "Sàn OTC pre-market phi tập trung để giao dịch token trước khi niêm yết. Frontend engineer cho dashboard giao dịch, order book và luồng settlement.",
      },
      scope: {
        en: [
          "Built the trading surfaces: listing, offer and matching flows, escrow and settlement states, with idempotent retries",
          "Real-time order book and price updates over WebSocket: reconnect with backoff, stale-data indicator, resync with server state",
        ],
        vi: [
          "Xây các màn giao dịch: listing, offer và matching, trạng thái escrow và settlement, retry idempotent",
          "Order book và giá real-time qua WebSocket: reconnect có backoff, chỉ báo dữ liệu cũ, resync với server",
        ],
      },
      impact: {
        en: [
          "Live product processing real pre-market OTC volume across dozens of tokens",
        ],
        vi: [
          "Sản phẩm live xử lý khối lượng giao dịch OTC pre-market thật trên hàng chục token",
        ],
      },
      screenshots: [
        {
          src: "/screenshots/whales-market-dashboard.jpg",
          alt: {
            en: "Whales Market live pre-market dashboard with token order book",
            vi: "Dashboard pre-market trực tiếp của Whales Market với order book token",
          },
        },
      ],
      year: 2025,
    },
    {
      name: "Mention Network",
      url: "https://mention.network",
      stack: ["React", "Next.js", "TypeScript", "Shopify"],
      blurb: {
        en: "AI visibility (GEO) platform for Shopify resellers — checks whether AI assistants recommend a store, audits the product page against 40 signals, and deploys fixes in one click.",
        vi: "Nền tảng AI visibility (GEO) cho Shopify reseller — kiểm tra AI assistant có đề xuất store không, audit trang sản phẩm theo 40 tiêu chí, và deploy fix chỉ với một click.",
      },
      scope: {
        en: [
          "Built the Shopify-embedded audit UI — AI visibility check, 40-signal product page score, and one-click fix flow",
          "Built the merchant-facing dashboard showing AI mention share vs. competitors",
        ],
        vi: [
          "Xây UI audit nhúng trong Shopify — check AI visibility, chấm điểm trang sản phẩm theo 40 tiêu chí, và luồng fix một click",
          "Xây dashboard cho merchant hiển thị tỷ lệ được AI nhắc tới so với đối thủ",
        ],
      },
      impact: {
        en: [
          "Free product check and audit drive signup; merchants apply fixes without leaving Shopify admin",
        ],
        vi: [
          "Free check và audit dẫn dắt signup; merchant apply fix không cần rời khỏi Shopify admin",
        ],
      },
      screenshots: [
        {
          src: "/screenshots/mention-network-home.jpg",
          alt: {
            en: "Mention Network landing page asking if AI recommends your store",
            vi: "Trang chủ Mention Network hỏi liệu AI có đề xuất store của bạn không",
          },
        },
      ],
      year: 2025,
    },
    {
      name: "Whales Predict",
      stack: ["React", "Next.js", "TypeScript"],
      blurb: {
        en: "Prediction market for traders to forecast token and event outcomes. Frontend engineer on pricing logic, risk display, and outcome modeling. Product is currently paused; screenshots are from the design phase.",
        vi: "Prediction market cho trader dự đoán kết quả token và sự kiện. Frontend engineer cho pricing logic, hiển thị risk và outcome modeling. Sản phẩm hiện tạm dừng; ảnh chụp từ giai đoạn thiết kế.",
      },
      scope: {
        en: [
          "Built the prediction market UI — pricing display, risk indicators, and outcome modeling",
          "Optimized the trading flow for fast decisions under volatile market conditions",
        ],
        vi: [
          "Xây UI prediction market — hiển thị giá, chỉ báo rủi ro và outcome modeling",
          "Tối ưu luồng giao dịch cho quyết định nhanh trong thị trường biến động",
        ],
      },
      impact: {
        en: [
          "Ran in private beta with power users; public launch was planned before the product paused",
        ],
        vi: [
          "Chạy private beta với power user; public launch đã lên kế hoạch trước khi sản phẩm tạm dừng",
        ],
      },
      screenshots: [
        {
          src: "/screenshots/whales-predict-design.png",
          alt: {
            en: "Whales Predict design mockup showing trending prediction markets",
            vi: "Mockup thiết kế Whales Predict với danh sách prediction market xu hướng",
          },
        },
      ],
      year: 2025,
    },
    {
      name: "memePire",
      stack: ["React Native", "TypeScript", "Solana"],
      blurb: {
        en: "Mobile-first meme coin trading app for Solana with smart-money signals and one-tap copy trading. Built the full React Native product across iOS and Android. Project has since stopped; screenshots are from the design phase.",
        vi: "App mobile-first giao dịch meme coin trên Solana với smart-money signal và copy trading một chạm. Xây toàn bộ product React Native trên cả iOS và Android. Project đã dừng; ảnh chụp từ giai đoạn thiết kế.",
      },
      scope: {
        en: [
          "Built the Smart Money feed and copy-trade bot management screens",
          "Built the Discover tab, portfolio tracking, and transaction flows with slippage control",
          "Shipped as a single React Native codebase across iOS and Android",
        ],
        vi: [
          "Xây màn hình Smart Money feed và quản lý copy-trade bot",
          "Xây tab Discover, portfolio tracking và luồng giao dịch với slippage control",
          "Ship bằng một codebase React Native chung cho cả iOS và Android",
        ],
      },
      impact: {
        en: [
          "Combined meme-coin discovery, signals, and copy trading into a single mobile flow before the project stopped",
        ],
        vi: [
          "Gộp discovery meme coin, signal và copy trading vào một luồng mobile duy nhất trước khi project dừng",
        ],
      },
      screenshots: [
        {
          src: "/screenshots/memepire-design.png",
          alt: {
            en: "memePire mobile app design showing top-pick tokens and trading feed",
            vi: "Thiết kế app mobile memePire với danh sách token nổi bật và feed giao dịch",
          },
        },
      ],
      year: 2025,
    },
  ],

  lab: [
    {
      tag: "agent",
      title: {
        en: "jira-mcp — five-agent dev pipeline",
        vi: "jira-mcp — pipeline dev 5 agent",
      },
      stack: ["Claude API", "MCP", "Jira", "Telegram"],
      log: [
        "[coordinator] ticket received · model = opus",
        "[analyzer]    requirements unclear? ask first",
        "[coder]       draft fix on isolated branch · model = sonnet",
        "[tester]      run tests · halt + alert on failure",
        "[reviewer]    review done · waiting for human approve/deny",
      ],
    },
    {
      tag: "rag",
      title: {
        en: "pgvector RAG for medical Q&A",
        vi: "pgvector RAG cho hỏi-đáp y khoa",
      },
      stack: ["pgvector", "Laravel", "FastAPI", "OpenAI API"],
      log: [
        "ingest   chunk ~800 chars · overlap 200 · openai embeddings",
        "search   bm25 + vector (hnsw) → reciprocal rank fusion",
        "guard    below threshold → \"no information available\", no model call",
        "answer   streamed over sse · with citations",
      ],
    },
    {
      tag: "meta",
      title: {
        en: "This site, shipped with an AI coding agent",
        vi: "Chính site này, build với AI coding agent",
      },
      stack: ["Claude Code", "Next.js", "Cloudflare"],
      log: [
        "$ rebuild portfolio --from static-html --to next.js",
        "i18n routing, content model, 5 sections → reviewed & merged in PRs",
        "$ diagnose deploy: git push + wrangler CLI (dual path, broken)",
        "fixed → Cloudflare Pages Git integration, single source of truth",
        "$ waf add-rule block /wp-admin/* xmlrpc.php *.php && bot-fight-mode on",
        "scanner noise → blocked at the edge ✓",
      ],
    },
  ],

  contact: {
    en: {
      title: "Let's talk",
      sub: "Open to senior full-stack and AI product roles, freelance and contract work. I usually reply within a day.",
      fields: {
        name: "your name",
        email: "your email",
        message: "what are you working on?",
      },
      send: "send message",
      sent: "message sent. talk soon →",
      errors: {
        rate_limited: "Too many tries — please wait a minute.",
        bad_email: "That email doesn't look right.",
        bad_message: "Message is too short or too long.",
        bad_name: "Please enter your name.",
        invalid_json: "Couldn't read that — please try again.",
        server_not_configured:
          "Server isn't configured yet — try email instead.",
        send_failed: "Couldn't deliver. Please email me directly.",
        network_error: "Network error. Please try again.",
        generic: "Something went wrong. Please try again.",
      },
    },
    vi: {
      title: "Cùng trao đổi nhé",
      sub: "Mở cho vị trí senior full-stack và sản phẩm AI, freelance và hợp đồng. Mình thường phản hồi trong vòng một ngày.",
      fields: {
        name: "tên của bạn",
        email: "email của bạn",
        message: "bạn đang làm gì?",
      },
      send: "gửi tin nhắn",
      sent: "đã gửi. mình sẽ phản hồi sớm →",
      errors: {
        rate_limited: "Gửi quá nhanh — đợi 1 phút rồi thử lại nhé.",
        bad_email: "Email chưa đúng định dạng.",
        bad_message: "Nội dung quá ngắn hoặc quá dài.",
        bad_name: "Nhập tên giúp mình với nhé.",
        invalid_json: "Không đọc được dữ liệu — thử lại nhé.",
        server_not_configured:
          "Server chưa cấu hình xong — gửi mail trực tiếp cho mình nhé.",
        send_failed: "Không gửi được. Gửi mail trực tiếp cho mình nhé.",
        network_error: "Lỗi mạng. Thử lại nhé.",
        generic: "Có lỗi xảy ra. Thử lại nhé.",
      },
    },
  },

  footer: {
    en: {
      built:
        "built with React, lots of coffee, and an unreasonable love for monospace fonts.",
      rights: "All rights reserved.",
    },
    vi: {
      built:
        "xây bằng React, rất nhiều cà phê, và một tình yêu vô lý dành cho font monospace.",
      rights: "Mọi quyền được bảo lưu.",
    },
  },
};
