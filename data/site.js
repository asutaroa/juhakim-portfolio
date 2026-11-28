/* ==========================================================================
   SITE CONTENT — profile, contact, resume, about, skills, highlights.
   Every user-facing text is written as { en: "...", ko: "..." }.
   Edit this file to change personal information; no other file needs to change.
   ========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.site = {
  name: "Juha Kim",

  /* Public contact details. Only what is listed here appears on the site. */
  contact: {
    email: "kimjuha1110@gmail.com",
    linkedin: "https://www.linkedin.com/in/juha-kim-88a523395/"
  },

  /* Resume. Upload the PDF to this exact path and the site picks it up automatically.
     While the file is missing, every resume button becomes a "Request CV" email link. */
  resume: {
    file: "pdf/juha-kim-resume.pdf",
    downloadName: "Juha-Kim-Resume.pdf"
  },

  portrait: { src: "images/profile.jpg", alt: { en: "Portrait of Juha Kim", ko: "김주하 프로필 사진" } },
  aboutImage: { src: "images/web/about.jpg", alt: { en: "A collection of personal photographs of Juha Kim", ko: "김주하의 일상 사진 모음" } },

  hero: {
    eyebrow: { en: "Personal Portfolio", ko: "Personal Portfolio" },
    title: { en: ["Fashion.", "Business.", "Innovation."], ko: ["Fashion.", "Business.", "Innovation."] },
    intro: {
      en: "Exploring the intersection of fashion, business, and technology.",
      ko: "패션과 비즈니스, 그리고 기술이 만나는 지점을 탐구합니다."
    },
    caption: {
      en: "Juha Kim — Fashion Business Management, FIT SUNY Korea",
      ko: "김주하 — FIT SUNY Korea 패션비즈니스경영"
    }
  },

  /* Three figures shown on the homepage. */
  highlights: [
    { value: "3.97", label: { en: "Cumulative GPA", ko: "누적 평점" } },
    { value: "2×", label: { en: "Research Awards", ko: "리서치 어워드 수상" } },
    { value: "6", label: { en: "Teams Led", ko: "이끄는 팀" } }
  ],

  /* Project ids (from data/projects.js) featured on the homepage, in order. */
  featuredProjects: ["reweft", "style-shop", "chanel-digital", "closet-coach"],

  about: {
    lede: {
      en: "My interest in fashion began with running an independent vintage clothing business, where I experienced firsthand how product selection, customer behavior, and brand identity shape a business.",
      ko: "패션에 대한 관심은 직접 빈티지 의류 사업을 운영하면서 시작되었습니다. 그 과정에서 어떤 상품을 고르는지, 고객이 어떻게 반응하는지, 그리고 브랜드 정체성이 사업을 어떻게 만들어 가는지를 직접 경험했습니다."
    },
    body: [
      {
        en: "At FIT, I have expanded this perspective through retail initiatives, consumer research, leadership, and digital product development. I am particularly interested in how technology can address business challenges and create more meaningful experiences for consumers.",
        ko: "FIT에서는 리테일 프로젝트, 소비자 리서치, 리더십 활동, 디지털 프로덕트 개발을 통해 이 관점을 넓혀 왔습니다. 특히 기술이 비즈니스의 문제를 해결하고 소비자에게 더 의미 있는 경험을 만들어 내는 방식에 관심이 있습니다."
      },
      {
        en: "I enjoy exploring unfamiliar ideas, connecting different disciplines, and turning concepts into tangible outcomes.",
        ko: "낯선 아이디어를 탐구하고, 서로 다른 분야를 연결하며, 구상을 실제 결과물로 만들어 내는 과정을 즐깁니다."
      }
    ]
  },

  education: [
    {
      school: { en: "Fashion Institute of Technology (FIT), SUNY Korea", ko: "Fashion Institute of Technology (FIT), SUNY Korea" },
      degree: { en: "Associate in Applied Science — Fashion Business Management", ko: "응용학 준학사 (A.A.S.) — 패션비즈니스경영" },
      period: { en: "September 2025 – Present", ko: "2025년 9월 – 현재" },
      detail: { en: "GPA 3.97 / 4.00", ko: "평점 3.97 / 4.00" }
    }
  ],

  skills: [
    {
      group: { en: "Business & Strategy", ko: "비즈니스 · 전략" },
      items: { en: ["Brand Strategy", "Consumer Insights", "Market Research", "Trend Analysis"],
               ko: ["브랜드 전략", "소비자 인사이트", "시장 조사", "트렌드 분석"] }
    },
    {
      group: { en: "Product & Digital", ko: "프로덕트 · 디지털" },
      items: { en: ["Product Development", "Digital Prototyping", "UX/UI", "Digital Experience"],
               ko: ["상품 개발", "디지털 프로토타이핑", "UX/UI", "디지털 경험 설계"] }
    },
    {
      group: { en: "Fashion Business", ko: "패션 비즈니스" },
      items: { en: ["Merchandising", "Retail Strategy", "Retail Operations", "Visual Merchandising", "Inventory Management"],
               ko: ["머천다이징", "리테일 전략", "리테일 운영", "비주얼 머천다이징", "재고 관리"] }
    },
    {
      group: { en: "Leadership", ko: "리더십" },
      items: { en: ["Project Management", "Cross-functional Collaboration", "Communication", "Presentation"],
               ko: ["프로젝트 관리", "부서 간 협업", "커뮤니케이션", "프레젠테이션"] }
    }
  ],

  tools: ["Adobe Illustrator", "Canva", "GitHub", "Bubble", "Supabase", "Microsoft Office",
          "Google Workspace", "Notion", "ChatGPT", "Claude", "Claude Code"],

  languages: [
    { name: { en: "Korean", ko: "한국어" }, level: { en: "Native", ko: "모국어" } },
    { name: { en: "English", ko: "영어" }, level: { en: "Fluent", ko: "유창" } },
    { name: { en: "Japanese", ko: "일본어" }, level: { en: "Intermediate", ko: "중급" } }
  ]
};
