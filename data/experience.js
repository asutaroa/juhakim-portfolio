/* ==========================================================================
   EXPERIENCE — shown on the Experience page in this order (newest first).

   Fields
   - id, type        type = "leadership" | "professional" | "entrepreneurial"
   - role, org, place, period
   - summary         One line under the title.
   - points          Bullet points of responsibilities.
   - teams           Optional list of team names, drawn as an organizational chart.
   - ongoing         Optional note about work still in progress.
   - links           Optional [{ label, url }] external links (e.g. Instagram).
   - project         Optional project id (data/projects.js) to link to.
   - images          Optional [{ src, alt, caption }] — authentic photographs only.
   ========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.experience = [
  {
    id: "msc-president",
    type: "leadership",
    role: { en: "President", ko: "회장" },
    org: { en: "Merchandising Society Club (MSC)", ko: "Merchandising Society Club (MSC)" },
    place: { en: "Fashion Institute of Technology, SUNY Korea", ko: "Fashion Institute of Technology, SUNY Korea" },
    period: { en: "June 2026 – Present", ko: "2026년 6월 – 현재" },
    summary: {
      en: "Leading a student organization of six functional teams, from strategy and recruitment to day-to-day operations.",
      ko: "6개 부서로 구성된 동아리를 이끌며 운영 전략 수립부터 신입 회원 모집, 일상 운영까지 총괄하고 있습니다."
    },
    points: {
      en: ["Lead six functional teams: Design, Merchandising, Marketing, Visual Merchandising, Retail Operations, and Finance.",
           "Oversee the recruitment and onboarding of approximately 20 new members.",
           "Direct cross-functional projects, strategic planning, and club operations.",
           "Lead the development of the FIT 10th Anniversary and SUNY Korea merchandise collections, targeting Spring 2027."],
      ko: ["디자인, 머천다이징, 마케팅, 비주얼 머천다이징, 리테일 운영, 재무 등 6개 부서를 총괄합니다.",
           "약 20명 규모의 신입 회원 모집과 온보딩을 책임지고 있습니다.",
           "부서 간 협업 프로젝트와 전략 기획 등 동아리 운영 전반을 이끌고 있습니다.",
           "2027년 봄 출시를 목표로 FIT 10주년 기념 컬렉션과 SUNY Korea 머천다이즈 컬렉션 개발을 이끌고 있습니다."]
    },
    teams: {
      en: ["Design", "Merchandising", "Marketing", "Visual Merchandising", "Retail Operations", "Finance"],
      ko: ["디자인", "머천다이징", "마케팅", "비주얼 머천다이징", "리테일 운영", "재무"]
    },
    ongoing: {
      en: "In development — FIT 10th Anniversary and SUNY Korea merchandise collections, targeting Spring 2027.",
      ko: "개발 진행 중 — FIT 10주년 기념 컬렉션과 SUNY Korea 머천다이즈 컬렉션 (2027년 봄 출시 목표)"
    },
    links: [
      { label: { en: "Official Instagram", ko: "공식 인스타그램" }, url: "https://www.instagram.com/merchandisingsocietyclub/" }
    ],
    project: null,
    images: [
      { src: "images/web/msc-01.jpg", ratio: "4 / 3",
        alt: { en: "Juha Kim during a Merchandising Society Club activity, with garment samples in the background", ko: "Merchandising Society Club 활동 중인 김주하, 뒤로 의류 샘플이 보이는 모습" },
        caption: { en: "Merchandising Society Club activity.", ko: "Merchandising Society Club 활동 모습." } }
    ]
  },
  {
    id: "style-shop-coordinator",
    type: "professional",
    role: { en: "Student Coordinator", ko: "학생 코디네이터" },
    org: { en: "The Style Shop Korea", ko: "The Style Shop Korea" },
    place: { en: "SUNY Korea", ko: "SUNY Korea" },
    period: { en: "July 2026 – September 2026", ko: "2026년 7월 – 2026년 9월" },
    summary: {
      en: "Coordinated the launch of a campus retail initiative across several teams.",
      ko: "여러 팀이 참여한 캠퍼스 리테일 프로젝트의 런칭 과정을 조율했습니다."
    },
    points: {
      en: ["Coordinated cross-functional teams for the launch of a campus retail initiative.",
           "Managed the project timeline and deliverables.",
           "Contributed to merchandise planning, product development, store launch preparation and the opening presentation.",
           "The store held its soft opening on August 25, 2026, and its official opening ceremony on September 14, 2026."],
      ko: ["캠퍼스 리테일 프로젝트 런칭을 위해 여러 팀 간의 협업을 조율했습니다.",
           "프로젝트 일정과 산출물을 관리했습니다.",
           "머천다이즈 기획, 상품 개발, 매장 오픈 준비, 오픈 프레젠테이션에 참여했습니다.",
           "매장은 2026년 8월 25일 가오픈 후, 9월 14일 공식 오픈 행사를 열었습니다."]
    },
    links: [
      { label: { en: "Official Instagram", ko: "공식 인스타그램" }, url: "https://www.instagram.com/thestyleshopkorea" }
    ],
    project: "style-shop",
    images: []
  },
  {
    id: "preview-in-seoul",
    type: "professional",
    role: { en: "Exhibition Operations Staff", ko: "전시 운영 스태프" },
    org: { en: "Preview in Seoul", ko: "프리뷰 인 서울 (Preview in Seoul)" },
    place: { en: "Seoul", ko: "서울" },
    period: { en: "August 2026", ko: "2026년 8월" },
    summary: {
      en: "Supported on-site operations at a textile and fashion trade exhibition.",
      ko: "섬유·패션 전문 전시회의 현장 운영을 지원했습니다."
    },
    points: {
      en: ["Supported on-site exhibition operations.",
           "Assisted industry professionals and visitors.",
           "Supported seminars, special exhibitions, and event activities.",
           "Gained firsthand exposure to textile sourcing and the wider fashion industry."],
      ko: ["전시 현장 운영을 지원했습니다.",
           "업계 관계자와 방문객을 응대했습니다.",
           "세미나, 특별 전시, 부대 행사 운영을 지원했습니다.",
           "원단 소싱 과정과 패션 산업 전반을 현장에서 직접 경험했습니다."]
    },
    project: null,
    images: [] // add images/preview-in-seoul.jpg here when available
  },
  {
    id: "shugong-founder",
    type: "entrepreneurial",
    role: { en: "Founder & Director", ko: "창업자 · 대표" },
    org: { en: "Shugong Vintage", ko: "Shugong Vintage" },
    place: { en: "Self-employed", ko: "개인 사업" },
    period: { en: "March 2023 – August 2025", ko: "2023년 3월 – 2025년 8월" },
    summary: {
      en: "Founded and ran an independent vintage fashion business.",
      ko: "빈티지 패션 사업을 직접 창업해 운영했습니다."
    },
    points: {
      en: ["Founded and operated an independent vintage fashion business.",
           "Sourced selected fashion pieces from Japan.",
           "Managed product curation, pricing, inventory, customer communication, and sales.",
           "Created social media content and maintained a consistent brand identity."],
      ko: ["빈티지 패션 사업을 창업하고 운영했습니다.",
           "일본에서 상품을 직접 선별해 소싱했습니다.",
           "상품 큐레이션, 가격 책정, 재고 관리, 고객 커뮤니케이션, 판매를 담당했습니다.",
           "SNS 콘텐츠를 제작하며 일관된 브랜드 아이덴티티를 유지했습니다."]
    },
    project: "shugong-vintage",
    images: []
  }
];
