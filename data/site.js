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
    email: "juha_kim@fitnyc.edu",
    linkedin: "https://www.linkedin.com/in/juha-kim-88a523395/"
  },

  /* Resume. Upload the PDF to this exact path and the site picks it up automatically:
     the CV link, "View Resume" and "Download Resume" appear once the file exists.
     While it is missing, those links are simply not shown (never a broken link). */
  resume: {
    file: "pdf/juha-kim-resume.pdf",
    downloadName: "Juha_Kim_Resume.pdf"
  },

  portrait: { src: "images/profile.jpg", alt: { en: "Portrait of Juha Kim", ko: "김주하 프로필 사진" } },
  aboutImage: { src: "images/web/about.jpg", alt: { en: "A collection of personal photographs of Juha Kim", ko: "김주하의 일상 사진 모음" } },

  hero: {
    eyebrow: { en: "Juha Kim — Portfolio", ko: "김주하 — 포트폴리오" },
    title: { en: ["Fashion.", "Business.", "Innovation."], ko: ["Fashion.", "Business.", "Innovation."] },
    intro: {
      en: "Fashion Business Management student at FIT SUNY Korea, exploring the intersection of fashion, business, research, and technology.",
      ko: "FIT SUNY Korea 패션경영학과에 재학 중이며, 패션과 비즈니스, 리서치, 기술이 만나는 지점을 탐구하고 있습니다."
    },
    /* Current academic status, shown under the introduction. */
    status: {
      label: { en: "Currently enrolled", ko: "재학 중" },
      school: { en: "Fashion Institute of Technology (FIT), SUNY Korea", ko: "Fashion Institute of Technology (FIT), SUNY Korea" },
      program: { en: "Fashion Business Management (A.A.S.) — expected June 2027", ko: "패션경영학과 · 2027년 6월 졸업 예정" }
    },
    caption: { en: "Juha Kim", ko: "김주하" }
  },

  /* "Selected Highlights" on the homepage: three short editorial entries. */
  highlights: [
    {
      label: "home.profile.education",
      title: { en: "Fashion Institute of Technology (FIT), SUNY Korea", ko: "Fashion Institute of Technology (FIT), SUNY Korea" },
      lines: { en: ["Fashion Business Management · Expected June 2027", "GPA 3.97 / 4.00"], ko: ["패션경영학과 · 2027년 6월 졸업 예정", "누적 평점 3.97 / 4.00"] },
      link: "#/about"
    },
    {
      label: "home.profile.leadership",
      title: { en: "President, Merchandising Society Club", ko: "Merchandising Society Club 회장" },
      lines: { en: ["Cross-functional leadership and retail initiatives"], ko: ["부서 간 협업 총괄과 리테일 프로젝트 기획"] },
      link: "#/experience"
    },
    {
      label: "home.profile.recognition",
      title: { en: "President's Award & Provost's Award", ko: "총장상 · 교무처장상" },
      lines: { en: ["SUNY Korea Research Challenge, 2025\u2060–\u20602026"], ko: ["SUNY Korea Research Challenge, 2025\u2060–\u20602026"] },
      link: "#/recognition"
    }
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
      degree: { en: "Associate in Applied Science (A.A.S.) — Fashion Business Management", ko: "패션경영학과 — 응용과학 준학사(A.A.S.) 과정" },
      period: { en: "September 2025 – June 2027 (expected) · Currently enrolled", ko: "2025년 9월 입학 · 2027년 6월 졸업 예정 · 재학 중" },
      detail: { en: "Cumulative GPA 3.97 / 4.00", ko: "누적 평점 3.97 / 4.00" }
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
    { name: { en: "English", ko: "영어" }, level: { en: "Fluent", ko: "능통" } },
    { name: { en: "Japanese", ko: "일본어" }, level: { en: "Intermediate", ko: "중급" } }
  ]
};
