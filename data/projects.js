/* ==========================================================================
   PROJECTS — the order here is the order on the Work page.

   Fields
   - id        URL slug → #/work/<id>. Lowercase, hyphenated, never change once shared.
   - title     Project name (plain string, same in both languages).
   - year      Shown only when confirmed. Use null to hide. A plain string ("2026") or
               { en: "Spring 2026", ko: "2026년 봄학기" }.
   - filters   Any of: "business", "digital", "research", "creative".
   - category  Short label shown on cards.
   - status    What kind of project it is (prototype, academic, business…).
   - cover     { src, alt, ratio, fit, position, cardFit, cardPosition } or null
               (null renders a typographic cover).
               ratio: the image's own proportions ("1800 / 1180"); the project page's
                 large image uses them, so it is always shown whole and fills its frame.
               fit (cards): "cover" fills the card — photographs; "contain" shows the
                 whole image on a thin stone mat — documents whose edges matter.
               cardFit / cardPosition: override for cards only, e.g. a screenshot that
                 can be cropped slightly so the card feels full ("50% 0%" = keep the top).
   - tone      Optional colour of the typographic cover: "stone" (default), "sand" or "ink".
   - summary   One or two sentences for cards.
   - note      Optional disclaimer (e.g. not affiliated with a brand).
   - role      Short role line for the detail page's facts column.
   - team      Optional team line (facts column), e.g. for team projects.
   - sections  Ordered list. key = overview | objective | role | approach | methodology |
               findings | prototype | timeline | outcome | learning | poster.
               Each has `text` (paragraphs) and/or `list` (bullet points); `timeline`
               [{ date, label }]; or `figure` (one image, e.g. a poster). Omit what you don't have.
   - gallery   Any number of images: [{ src, alt, caption, fit, position }]. Empty = no gallery.
               Photographs default to fit "cover"; use fit "contain" for documents.
               Every gallery image opens in a full-screen viewer.
   - links     [{ label, url }]. PDFs: url "pdf/<file>.pdf". External links open in a new tab.
   - award     Optional id from data/recognition.js to cross-link.
   ========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.projects = [
  {
    id: "reweft",
    title: "Reweft",
    year: "2026",
    filters: ["research", "digital"],
    category: { en: "Research & Digital Product", ko: "리서치 · 디지털 프로덕트" },
    status: { en: "Team research project · Platform prototype", ko: "팀 연구 프로젝트 · 플랫폼 프로토타입" },
    cover: { src: "images/web/reweft.jpg", ratio: "1800 / 1180", cardFit: "cover", cardPosition: "50% 0%", fit: "contain",
             alt: { en: "Reweft dashboard suggesting a 3-way fabric exchange between fictional companies", ko: "가상 기업 간 3자 원단 교환을 제안하는 Reweft 대시보드 화면" } },
    summary: {
      en: "Team research that adapts kidney exchange mechanisms to textile deadstock markets, tested through computational simulation and translated into an interactive B2B platform prototype.",
      ko: "신장 교환 메커니즘을 재고 원단 시장에 적용하고, 컴퓨터 시뮬레이션으로 검증한 뒤 인터랙티브 B2B 플랫폼 프로토타입으로 구현한 팀 연구 프로젝트."
    },
    note: {
      en: "Reweft is a research prototype built on synthetic data and fictional companies. It is not a commercially launched service, and no real transactions take place.",
      ko: "Reweft는 합성 데이터와 가상 기업으로 구성된 연구용 프로토타입입니다. 상용 서비스로 출시되지 않았으며, 실제 거래는 이루어지지 않습니다."
    },
    role: { en: "Team Lead", ko: "팀 리더" },
    team: { en: "Juha Kim (Team Lead), Hanmin Noh", ko: "Juha Kim(팀 리더), Hanmin Noh" },
    sections: [
      { key: "overview", text: {
        en: ["Firms hold surplus fabric that others could use, but a direct exchange only happens when two firms want each other's lots. Kidney exchange programs face a similar problem and solve it by linking incompatible pairs into loops.",
             "This team research project asked whether the same idea could unlock textile deadstock. It proposes a preference-based, multi-way circular exchange framework — inspired by Roth, Sönmez and Ünver's work on kidney exchange (2004) — evaluates it through computational simulation, and demonstrates it in Reweft, an interactive B2B platform prototype."],
        ko: ["기업들은 다른 기업이 활용할 수 있는 잉여 원단을 보유하고 있지만, 직접 교환은 두 기업이 서로의 원단을 원할 때에만 성사됩니다. 신장 교환(kidney exchange) 프로그램은 비슷한 문제를 서로 맞지 않는 기증자-환자 쌍을 하나의 순환 고리로 연결하는 방식으로 해결합니다.",
             "이 팀 연구는 같은 원리로 재고 원단의 순환을 이끌어 낼 수 있는지를 탐구했습니다. Roth, Sönmez, Ünver의 신장 교환 연구(2004)에서 착안한 선호 기반 다자간 순환 교환 프레임워크를 제안하고, 컴퓨터 시뮬레이션으로 평가한 뒤, 인터랙티브 B2B 플랫폼 프로토타입인 Reweft로 구현했습니다."]
      } },
      { key: "role", text: {
        en: "I served as Team Lead of the research team. The framework, simulations and prototype presented here are the work of the team.",
        ko: "연구팀의 팀 리더를 맡았습니다. 이 페이지에 소개된 프레임워크, 시뮬레이션, 프로토타입은 팀 전체의 성과입니다."
      } },
      { key: "objective", list: {
        en: ["Identify feasible 2-way, 3-way and 4-way exchanges based on firms' material preferences.",
             "Evaluate exchange outcomes under material preferences, economic constraints, logistics costs and failure risks.",
             "Compare multi-way exchange with alternative market arrangements through computational simulation.",
             "Demonstrate practical application through Reweft, an interactive B2B textile exchange prototype."],
        ko: ["기업의 소재 선호를 바탕으로 성사 가능한 2자·3자·4자 교환을 찾아냅니다.",
             "소재 선호, 경제적 제약, 물류비, 거래 실패 위험을 고려해 교환 결과를 평가합니다.",
             "컴퓨터 시뮬레이션으로 다자간 교환과 다른 시장 방식을 비교합니다.",
             "인터랙티브 B2B 원단 교환 프로토타입 Reweft를 통해 실제 적용 가능성을 보여 줍니다."]
      } },
      { key: "methodology", list: {
        en: ["Modeled a synthetic market of 60 virtual firms, 12 fabric types and 5 Korean regions.",
             "Searched for loops of firms in which every firm can use the lot it receives.",
             "Kept only loops in which every firm gains (value received, minus value given up and shipping). Where one firm in a loop would lose, a credit settlement was tested.",
             "Compared four ways of trading — a price market, 2-firm swaps, cycles of up to 3 or 4 firms, and cycles with credit — by lots moved and profit per firm, averaged over 40 random markets."],
        ko: ["가상 기업 60곳, 원단 12종, 국내 5개 지역으로 구성된 합성 시장을 모델링했습니다.",
             "모든 기업이 받는 원단을 활용할 수 있는 기업 간 순환 고리를 탐색했습니다.",
             "모든 기업이 이익을 얻는 고리(받은 가치 − 내준 가치 − 운송비)만 남겼고, 고리 안에서 손해를 보는 기업이 생기는 경우에는 크레딧 정산 방식을 시험했습니다.",
             "가격 기반 시장, 2자 맞교환, 최대 3자·4자 순환 교환, 크레딧을 결합한 순환 교환 등 네 가지 거래 방식을 거래된 원단 비율과 기업별 이익으로 비교했으며, 결과는 무작위 시장 40회의 평균입니다."]
      } },
      { key: "findings", list: {
        en: ["Cycles unlocked trades that direct swaps could not: the share of surplus lots moved rose from 5.1% with 2-firm swaps to 8.7% with cycles of up to 3 firms and 10.3% with cycles of up to 4 firms.",
             "With credit settlement, cycles of 3 firms moved 17.6% of surplus lots.",
             "At four times the shipping cost, credit settlement kept 18.8% of lots moving, compared with 4.3% without credit.",
             "A price market moved about 44% of lots when buyers could see every listing. When buyers could find only about 10–20% of listings, credit-based cycle exchange matched it — a complement to price markets rather than a replacement."],
        ko: ["순환 교환은 직접 맞교환으로는 불가능했던 거래를 성사시켰습니다. 거래된 잉여 원단 비율은 2자 맞교환 5.1%에서 최대 3자 순환 8.7%, 최대 4자 순환 10.3%로 늘었습니다.",
             "크레딧 정산을 결합한 3자 순환 교환에서는 잉여 원단의 17.6%가 거래되었습니다.",
             "운송비가 4배일 때 크레딧 정산을 적용하면 원단의 18.8%가 계속 거래된 반면, 크레딧이 없을 때는 4.3%에 그쳤습니다.",
             "구매자가 모든 매물을 볼 수 있을 때 가격 기반 시장은 원단의 약 44%를 거래했지만, 구매자가 찾을 수 있는 매물이 10–20% 수준일 때는 크레딧 기반 순환 교환이 비슷한 성과를 냈습니다. 즉, 가격 시장을 대체하기보다 보완하는 방식입니다."]
      }, text: {
        en: "All results come from synthetic data: costs and acceptance lists are assumptions, so the results show potential rather than real-market performance.",
        ko: "모든 결과는 합성 데이터에서 나온 것으로, 비용과 수용 조건은 가정값입니다. 따라서 실제 시장 성과가 아닌 가능성을 보여 줍니다."
      }, textAfter: true },
      { key: "prototype", text: {
        en: ["Reweft translates the framework into an interactive B2B textile exchange. Firms list surplus fabric, define their sourcing preferences, and see feasible 2-, 3- and 4-way exchanges, with the estimated gain and logistics cost for each participant before they approve a trade.",
             "The demo runs on a sample network of 62 fictional firms in 21 countries with 415 textile lots. Nothing on the platform has been traded."],
        ko: ["Reweft는 이 프레임워크를 인터랙티브 B2B 원단 교환 플랫폼으로 구현한 것입니다. 기업은 잉여 원단을 등록하고 소싱 선호를 설정한 뒤, 성사 가능한 2자·3자·4자 교환과 참여 기업별 예상 이익 및 물류비를 확인하고 거래를 승인할 수 있습니다.",
             "데모는 21개국 가상 기업 62곳과 원단 415로트로 구성된 샘플 네트워크로 운영되며, 플랫폼에서 실제로 거래된 원단은 없습니다."]
      } },
      { key: "outcome", text: {
        en: ["Recognized with the President's Award at the SUNY Korea 2026 Research Challenge.",
             "As next steps, the research proposes testing with real acceptance lists and freight quotes, and piloting with textile suppliers through Reweft."],
        ko: ["SUNY Korea 2026 Research Challenge에서 총장상을 수상했습니다.",
             "후속 과제로 실제 수용 조건과 운송 견적을 활용한 검증, 그리고 Reweft를 통한 원단 공급업체 대상 파일럿을 제안했습니다."]
      } },
      { key: "poster", figure: {
        src: "images/web/reweft-poster.jpg", fit: "contain", ratio: "1695 / 2400", size: "poster",
        alt: { en: "Research poster: Adapting Kidney Exchange Mechanisms to Textile Deadstock Markets", ko: "연구 포스터: 신장 교환 메커니즘의 재고 원단 시장 적용" },
        caption: { en: "Research poster, SUNY Korea 2026 Research Challenge. Click to enlarge, or open the PDF below.", ko: "SUNY Korea 2026 Research Challenge 연구 포스터. 클릭하면 크게 볼 수 있으며, 아래에서 PDF로도 열 수 있습니다." }
      } }
    ],
    gallery: [
      { src: "images/web/reweft-01.jpg", fit: "contain", ratio: "1800 / 1287",
        alt: { en: "Reweft Exchange Matches screen showing a recommended 3-way exchange", ko: "추천 3자 교환을 보여 주는 Reweft 교환 매칭 화면" },
        caption: { en: "Exchange Matches: no direct swap was feasible, so the platform proposes a 3-way loop and shows each firm's estimated gain (fictional data).",
                   ko: "교환 매칭 화면: 직접 맞교환이 불가능한 경우 3자 순환 교환을 제안하고, 기업별 예상 이익을 보여 줍니다(가상 데이터)." } }
    ],
    links: [
      { label: { en: "Explore Platform", ko: "플랫폼 둘러보기" }, url: "https://asutaroa.github.io/reweft/" },
      { label: { en: "View Research Poster", ko: "연구 포스터 보기" }, url: "pdf/reweft.pdf" }
    ],
    award: "presidents-award-2026"
  },

  {
    id: "style-shop",
    title: "The Style Shop Korea",
    year: "2026",
    filters: ["business", "creative"],
    category: { en: "Retail & Business", ko: "리테일 · 비즈니스" },
    status: { en: "Campus retail initiative", ko: "캠퍼스 리테일 프로젝트" },
    cover: { src: "images/web/style-shop.jpg", ratio: "1800 / 1012", cardFit: "cover", cardPosition: "50% 50%", fit: "contain",
             alt: { en: "The Style Shop Korea: store interior and SUNY Korea merchandise on display", ko: "The Style Shop Korea 매장 내부와 진열된 SUNY Korea 머천다이즈" } },
    summary: {
      en: "The launch of SUNY Korea's campus retail initiative, from planning through its soft opening and official opening ceremony.",
      ko: "기획 단계부터 가오픈, 공식 오픈 행사까지 이어진 SUNY Korea 캠퍼스 리테일 프로젝트의 런칭."
    },
    note: null,
    role: { en: "Student Coordinator (July – September 2026)", ko: "학생 코디네이터 (2026년 7월 – 9월)" },
    sections: [
      { key: "overview", text: {
        en: "The Style Shop Korea is a campus retail initiative at SUNY Korea, offering apparel, accessories and merchandise. The store was prepared and launched by a cross-functional project team; I joined as Student Coordinator from July to September 2026.",
        ko: "The Style Shop Korea는 의류, 액세서리, 머천다이즈를 판매하는 SUNY Korea의 캠퍼스 리테일 프로젝트입니다. 여러 팀이 함께 매장을 준비하고 런칭했으며, 저는 2026년 7월부터 9월까지 학생 코디네이터로 참여했습니다."
      } },
      { key: "role", list: {
        en: ["Coordinated work across the cross-functional teams.",
             "Managed the project timeline and deliverables.",
             "Contributed to merchandise planning and product development.",
             "Supported preparation for the store launch.",
             "Contributed to the opening presentation."],
        ko: ["여러 팀 간의 업무를 조율했습니다.",
             "프로젝트 일정과 산출물을 관리했습니다.",
             "머천다이즈 기획과 상품 개발에 참여했습니다.",
             "매장 오픈 준비를 지원했습니다.",
             "오픈 프레젠테이션 준비에 참여했습니다."]
      } },
      { key: "timeline", timeline: [
        { date: { en: "July 2026", ko: "2026년 7월" }, label: { en: "Joined the project as Student Coordinator", ko: "학생 코디네이터로 프로젝트 합류" } },
        { date: { en: "August 25, 2026", ko: "2026년 8월 25일" }, label: { en: "Soft opening", ko: "가오픈" } },
        { date: { en: "September 14, 2026", ko: "2026년 9월 14일" }, label: { en: "Official opening ceremony", ko: "공식 오픈 행사" } }
      ] },
      { key: "outcome", text: {
        en: "The Style Shop Korea opened for its soft launch on August 25, 2026, followed by its official opening ceremony on September 14, 2026.",
        ko: "The Style Shop Korea는 2026년 8월 25일 가오픈에 이어, 2026년 9월 14일 공식 오픈 행사를 열었습니다."
      } }
    ],
    gallery: [],
    links: [
      { label: { en: "Official Instagram", ko: "공식 인스타그램" }, url: "https://www.instagram.com/thestyleshopkorea" }
    ]
  },

  {
    id: "chanel-digital",
    title: "Chanel Digital Experience",
    year: { en: "Spring 2026", ko: "2026년 봄학기" },
    filters: ["digital", "creative"],
    category: { en: "Brand Experience & Web", ko: "브랜드 경험 · 웹" },
    status: { en: "Academic project", ko: "학업 프로젝트" },
    cover: { src: "images/web/chanel-digital.jpg", ratio: "1800 / 1066", cardFit: "cover", cardPosition: "50% 35%", fit: "contain", alt: { en: "Homepage of the Chanel Spring 2027 concept website", ko: "샤넬 Spring 2027 컨셉 웹사이트 메인 화면" } },
    summary: {
      en: "A concept website that presents an imagined Chanel Spring 2027 collection as one connected digital experience.",
      ko: "가상의 샤넬 Spring 2027 컬렉션을 하나의 디지털 경험으로 구성한 컨셉 웹사이트."
    },
    note: {
      en: "An academic project completed at FIT SUNY Korea. It is not affiliated with, sponsored by, or endorsed by CHANEL.",
      ko: "FIT SUNY Korea에서 진행한 학업 프로젝트로, CHANEL과 제휴하거나 후원·승인을 받은 프로젝트가 아닙니다."
    },
    role: { en: "Concept, research, content and site structure", ko: "컨셉 · 리서치 · 콘텐츠 · 사이트 구조" },
    sections: [
      { key: "overview", text: {
        en: "The project starts from a conceptual Spring 2027 collection for Chanel and presents it as a website that brings the brand story, product line-up, supply-chain transparency and customer journey together in a single digital experience.",
        ko: "샤넬의 Spring 2027 컬렉션 컨셉을 바탕으로, 브랜드 스토리와 제품 구성, 공급망 투명성, 고객 여정을 하나의 디지털 경험으로 엮은 웹사이트 프로젝트입니다."
      } },
      { key: "role", list: {
        en: ["Collection concept development", "Traceability research", "Content structure", "Website architecture"],
        ko: ["컬렉션 컨셉 기획", "트레이서빌리티(이력 추적) 리서치", "콘텐츠 구성", "웹사이트 구조 설계"]
      } },
      { key: "learning", text: {
        en: "A luxury digital experience has to do more than present information. It needs to convey the brand's world, the logic of its products, and the grounds for trust — all at once.",
        ko: "럭셔리 브랜드의 디지털 경험은 정보를 전달하는 데서 그치지 않고, 브랜드의 세계관과 제품 전략, 그리고 신뢰의 근거를 함께 보여 주어야 한다는 점을 배웠습니다."
      } }
    ],
    gallery: [],
    links: [
      { label: { en: "Visit website", ko: "웹사이트 보기" }, url: "https://asutaroa.github.io/chanel-ss-2027/" }
    ]
  },

  {
    id: "closet-coach",
    title: "Closet Coach",
    year: "2025",
    filters: ["digital", "research"],
    category: { en: "Sustainability & Digital Service", ko: "지속가능성 · 디지털 서비스" },
    status: { en: "Research Challenge project · Web prototype", ko: "Research Challenge 출품작 · 웹 프로토타입" },
    cover: { src: "images/web/closet-coach.jpg", ratio: "1800 / 967", cardFit: "cover", cardPosition: "50% 0%", fit: "contain", alt: { en: "Closet Coach prototype: garment analysis screen", ko: "Closet Coach 프로토타입의 의류 분석 화면" } },
    summary: {
      en: "An AI-powered digital wardrobe concept that makes the environmental impact of clothing easier to understand and act on.",
      ko: "옷의 환경적 영향을 쉽게 이해하고 행동으로 옮길 수 있도록 돕는 AI 기반 디지털 옷장 서비스 컨셉."
    },
    note: null,
    role: { en: "Concept, research, service planning, presentation", ko: "기획 · 리서치 · 서비스 설계 · 발표" },
    sections: [
      { key: "overview", text: {
        en: "Closet Coach is an AI-powered digital wardrobe concept designed to encourage more sustainable fashion consumption. Users upload or describe a garment and receive recommendations that make its environmental impact visible, so that they can make better-informed decisions about what they buy and keep.",
        ko: "Closet Coach는 지속가능한 패션 소비를 돕기 위해 기획한 AI 기반 디지털 옷장 서비스입니다. 사용자가 옷을 업로드하거나 설명하면, 그 옷의 환경적 영향을 한눈에 보여 주는 추천을 받아 무엇을 사고 무엇을 간직할지 더 나은 결정을 내릴 수 있습니다."
      } },
      { key: "role", list: {
        en: ["Idea development and research", "Service concept development", "Presentation materials"],
        ko: ["아이디어 기획 및 리서치", "서비스 컨셉 개발", "발표 자료 구성"]
      } },
      { key: "outcome", text: {
        en: "A working web prototype built in Bubble. The project received the Provost's Award at the SUNY Korea 2025 Research Challenge.",
        ko: "Bubble로 작동하는 웹 프로토타입을 구현했으며, SUNY Korea 2025 Research Challenge에서 교무처장상(Provost's Award)을 수상했습니다."
      } },
      { key: "learning", text: {
        en: "Sustainability resonates more when it is designed as something people can act on, rather than delivered as information alone.",
        ko: "지속가능성은 단순한 정보 제공보다, 사용자가 실제 행동으로 옮길 수 있는 경험으로 설계될 때 더 큰 의미를 가진다는 점을 배웠습니다."
      } }
    ],
    gallery: [],
    links: [
      { label: { en: "Open prototype", ko: "프로토타입 보기" }, url: "https://juhakim-97663.bubbleapps.io/version-test/" },
      { label: { en: "Project PDF", ko: "프로젝트 PDF" }, url: "pdf/closet-coach.pdf" }
    ],
    award: "provosts-award-2025"
  },

  {
    id: "shugong-vintage",
    title: "Shugong Vintage",
    year: "2023–2025",
    filters: ["business", "creative"],
    category: { en: "Entrepreneurship & Retail", ko: "창업 · 리테일" },
    status: { en: "Independent business", ko: "개인 사업" },
    cover: { src: "images/web/shugong-vintage.jpg", ratio: "1800 / 1349", fit: "contain",
             alt: { en: "Shugong Vintage product listings on the Bunjang marketplace", ko: "번개장터에 등록된 Shugong Vintage 상품 목록" } },
    summary: {
      en: "An independent vintage fashion business, run from March 2023 to August 2025, built on pieces sourced from Japan.",
      ko: "일본에서 직접 소싱한 상품으로 2023년 3월부터 2025년 8월까지 운영한 빈티지 패션 사업."
    },
    note: null,
    role: { en: "Founder & Director", ko: "창업자 · 대표" },
    sections: [
      { key: "overview", text: {
        en: "Shugong Vintage was an independent vintage fashion business that I founded and ran from March 2023 to August 2025. I sourced selected pieces from Japan and handled every part of the business, from curation and listing to the customer conversation. Pieces were sold online, including through the shop's Bunjang (번개장터) storefront.",
        ko: "Shugong Vintage는 2023년 3월부터 2025년 8월까지 직접 창업해 운영한 빈티지 패션 사업입니다. 일본에서 상품을 직접 선별해 들여왔고, 큐레이션과 상품 등록부터 고객 응대까지 사업의 전 과정을 맡았습니다. 상품은 번개장터 상점 등 온라인을 통해 판매했습니다."
      } },
      { key: "role", list: {
        en: ["Product sourcing from Japan", "Assortment planning and curation", "Pricing and inventory management",
             "Customer communication and sales", "Brand identity and social media content"],
        ko: ["일본 현지 상품 소싱", "상품 구성 기획 및 큐레이션", "가격 책정 및 재고 관리",
             "고객 커뮤니케이션 및 판매", "브랜드 아이덴티티 및 SNS 콘텐츠 제작"]
      } },
      { key: "learning", text: {
        en: "Running the business showed me firsthand how product selection, customer behavior and brand identity shape a business — the starting point for my interest in fashion.",
        ko: "사업을 운영하며 상품 선택, 고객 행동, 브랜드 정체성이 비즈니스를 어떻게 만들어 가는지 직접 경험했고, 이것이 패션에 대한 관심의 출발점이 되었습니다."
      } }
    ],
    gallery: [
      { src: "images/web/shugong-vintage-01.jpg", fit: "contain", ratio: "1600 / 2400", size: "narrow",
        alt: { en: "Collage of buyer reviews and messages from the Shugong Vintage storefront", ko: "Shugong Vintage 상점의 구매 후기와 메시지 모음" },
        caption: { en: "Buyer reviews and messages from the shop's Bunjang storefront.", ko: "번개장터 상점에 남겨진 구매 후기와 메시지." } }
    ],
    links: []
  },

  {
    id: "purchasing-individuality",
    title: "Purchasing Individuality",
    year: "2026",
    filters: ["research"],
    category: { en: "Consumer Research", ko: "소비자 리서치" },
    status: { en: "Academic research poster", ko: "연구 포스터 · 학업 과제" },
    cover: { src: "images/web/purchasing-individuality.jpg", ratio: "1800 / 1273", fit: "contain", alt: { en: "Research poster: Why Gen Z buys secondhand — identity over sustainability", ko: "리서치 포스터: Z세대가 중고 의류를 사는 이유 — 지속가능성보다 정체성" } },
    summary: {
      en: "A research poster on why Gen Z buys secondhand clothing — and why self-expression matters as much as price or sustainability.",
      ko: "Z세대가 중고 의류를 구매하는 이유, 그리고 가격이나 지속가능성만큼 자기표현이 중요하다는 점을 다룬 리서치 포스터."
    },
    note: null,
    role: { en: "Research, poster design, presentation", ko: "리서치 · 포스터 구성 · 발표" },
    sections: [
      { key: "overview", text: {
        en: "This research poster examines what motivates Gen Z to buy secondhand clothing. Beyond price and sustainability, the research points to self-expression and the pursuit of individuality as central motivations.",
        ko: "Z세대의 중고 의류 소비 동기를 분석한 리서치 포스터입니다. 가격이나 지속가능성뿐 아니라, 자기표현과 개성 추구가 핵심적인 소비 동기로 작용한다는 인사이트를 도출했습니다."
      } },
      { key: "role", list: {
        en: ["Research design", "Source research", "Poster structure and layout", "Presentation"],
        ko: ["리서치 설계", "자료 조사", "포스터 구성", "발표"]
      } },
      { key: "learning", text: {
        en: "Consumers are not only buying a product; they are buying meaning and a way to express who they are.",
        ko: "소비자는 제품만이 아니라, 자신을 표현할 수 있는 의미와 경험을 함께 소비한다는 점을 배웠습니다."
      } }
    ],
    gallery: [],
    links: [
      { label: { en: "View research poster", ko: "리서치 포스터 보기" }, url: "pdf/purchasing-individuality.pdf" }
    ]
  },

  {
    id: "bbw-korea",
    title: "Bath & Body Works Korea",
    year: { en: "Spring 2026", ko: "2026년 봄학기" },
    filters: ["business"],
    category: { en: "Market Entry Strategy", ko: "시장 진출 전략" },
    status: { en: "Brand strategy project · Academic", ko: "브랜드 전략 프로젝트 · 학업 과제" },
    cover: { src: "images/web/bbw-korea.jpg", ratio: "1800 / 1010", cardFit: "cover", cardPosition: "50% 50%", fit: "contain", alt: { en: "Seoul, Scented — campaign visual for the Bath & Body Works Korea proposal", ko: "Seoul, Scented — Bath & Body Works Korea 제안 캠페인 비주얼" } },
    summary: {
      en: "A localization strategy for bringing Bath & Body Works to Korea, grounded in local consumer insight.",
      ko: "한국 소비자 인사이트를 바탕으로 Bath & Body Works의 한국 시장 진출 전략을 제안한 프로젝트."
    },
    note: {
      en: "A conceptual academic project. It is not affiliated with, sponsored by, or endorsed by Bath & Body Works.",
      ko: "학업 과제로 진행한 컨셉 프로젝트로, Bath & Body Works와 제휴하거나 후원·승인을 받은 프로젝트가 아닙니다."
    },
    role: { en: "Research, strategy, marketing concepts", ko: "리서치 · 전략 · 마케팅 기획" },
    sections: [
      { key: "overview", text: {
        en: "A localization strategy for Bath & Body Works' entry into the Korean market. Building on insights into Korean consumers, the proposal covers scent, packaging, pop-up and campaign strategy.",
        ko: "Bath & Body Works의 한국 시장 진출을 위한 현지화 전략 프로젝트입니다. 한국 소비자 인사이트를 바탕으로 향, 패키징, 팝업, 캠페인 전략을 제안했습니다."
      } },
      { key: "role", list: {
        en: ["Market research", "Consumer analysis", "Localization strategy", "Marketing idea development"],
        ko: ["시장 조사", "소비자 분석", "현지화 전략 기획", "마케팅 아이디어 개발"]
      } },
      { key: "learning", text: {
        en: "A global brand entering a new market has to keep its identity while reshaping the experience around local sensibilities and culture.",
        ko: "글로벌 브랜드가 새로운 시장에 진입할 때는 브랜드 정체성을 지키면서도, 현지 소비자의 감성과 문화에 맞게 경험을 재구성해야 한다는 점을 배웠습니다."
      } }
    ],
    gallery: [],
    links: [
      { label: { en: "View presentation", ko: "프레젠테이션 보기" }, url: "https://drive.google.com/file/d/1MgB1Vv27sA33J0v5I5ovA8qpMz61Hlp8/view?usp=sharing" }
    ]
  },

  {
    id: "closetsync",
    title: "ClosetSync",
    year: "2026",
    filters: ["digital", "business"],
    category: { en: "Fashion Tech & Service Planning", ko: "패션테크 · 서비스 기획" },
    status: { en: "Digital product concept", ko: "디지털 프로덕트 컨셉" },
    cover: { src: "images/web/closetsync.jpg", ratio: "1800 / 1008", cardFit: "cover", cardPosition: "50% 50%", fit: "contain", alt: { en: "Lean Canvas for ClosetSync, an AI digital wardrobe and smart mirror", ko: "AI 디지털 옷장 · 스마트 미러 ClosetSync의 린 캔버스" } },
    summary: {
      en: "A fashion-tech service concept that connects personal wardrobe data through a smart mirror.",
      ko: "스마트 미러를 통해 개인의 옷장 데이터를 연결하는 패션테크 서비스 기획."
    },
    note: null,
    role: { en: "Service concept, Lean Canvas, user flow", ko: "서비스 기획 · 린 캔버스 · 사용자 흐름" },
    sections: [
      { key: "overview", text: {
        en: "ClosetSync is a service concept built around a smart mirror that connects a person's wardrobe data. A Lean Canvas was used to define the problem, the customer, the solution and the revenue model.",
        ko: "ClosetSync는 스마트 미러를 기반으로 개인의 옷장 데이터를 연결하는 서비스 기획입니다. 린 캔버스(Lean Canvas)를 활용해 문제, 고객, 솔루션, 수익 모델을 구체화했습니다."
      } },
      { key: "role", list: {
        en: ["Service idea development", "Lean Canvas", "User experience flow"],
        ko: ["서비스 아이디어 기획", "린 캔버스 작성", "사용자 경험 흐름 구성"]
      } },
      { key: "learning", text: {
        en: "In fashion tech, what matters most is not the technology itself but how naturally it solves a problem in someone's everyday life.",
        ko: "패션테크 서비스에서는 기술 자체보다, 사용자의 일상 속 문제를 얼마나 자연스럽게 해결하는지가 중요하다는 점을 배웠습니다."
      } }
    ],
    gallery: [],
    links: [
      { label: { en: "View project", ko: "프로젝트 보기" }, url: "https://drive.google.com/file/d/1_a_SfPoYaSyrKHPzR1UZA-a231qk33_I/view?usp=sharing" }
    ]
  },

  {
    id: "ctrl-ugly",
    title: "CTRL + UGLY",
    year: { en: "Spring 2026", ko: "2026년 봄학기" },
    filters: ["creative"],
    category: { en: "Creative Direction & Fashion Film", ko: "크리에이티브 디렉션 · 패션 필름" },
    status: { en: "Academic creative project", ko: "크리에이티브 학업 프로젝트" },
    cover: { src: "images/web/ctrl-ugly.jpg", ratio: "1566 / 852", fit: "cover", position: "50% 40%", alt: { en: "Still from the CTRL + UGLY fashion film", ko: "CTRL + UGLY 패션 필름의 한 장면" } },
    summary: {
      en: "A fashion film, magazine and presentation exploring digital identity and standards of beauty.",
      ko: "디지털 정체성과 미의 기준을 주제로 제작한 패션 필름, 매거진, 프레젠테이션."
    },
    note: null,
    role: { en: "Concept, storytelling, visual direction", ko: "컨셉 · 스토리텔링 · 비주얼 디렉션" },
    sections: [
      { key: "overview", text: {
        en: "A fashion film project on digital identity and aesthetic standards. The idea was developed into a single creative world across three formats: a film, a magazine and a presentation.",
        ko: "디지털 정체성과 미적 기준을 주제로 한 패션 필름 프로젝트입니다. 영상, 매거진, 프레젠테이션이라는 세 가지 형식을 통해 하나의 크리에이티브 세계관을 구성했습니다."
      } },
      { key: "role", list: {
        en: ["Concept development", "Storytelling", "Visual direction", "Presentation materials"],
        ko: ["컨셉 개발", "스토리텔링", "비주얼 방향성 기획", "발표 자료 제작"]
      } },
      { key: "learning", text: {
        en: "Fashion can carry a strong message not only through products, but through image, film and narrative.",
        ko: "패션은 제품뿐 아니라 이미지, 영상, 서사를 통해서도 강한 메시지를 전달할 수 있다는 것을 경험했습니다."
      } }
    ],
    gallery: [],
    links: [
      { label: { en: "Watch the film", ko: "필름 보기" }, url: "https://www.youtube.com/watch?v=ufjJEcq-N0E" },
      { label: { en: "View magazine", ko: "매거진 보기" }, url: "https://drive.google.com/file/d/1L39LWvgqVDfu3OyEjsBhA-BpGlf31uqB/view?usp=sharing" }
    ]
  }
];
