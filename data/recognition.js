/* ==========================================================================
   RECOGNITION — awards (competitions) and scholarships, kept separate.

   Award fields: id, title, officialName (optional; the English award name, shown
                 under the Korean title), event, date, year, description,
                 project (optional id), images [{ src, alt, caption, fit, position }]
                 — authentic photographs only; any number of images.
   Scholarship fields: title, plus optional institution / period / description
                      ({ en, ko }) — add only confirmed details.
   ========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.recognition = {
  awards: [
    {
      id: "presidents-award-2026",
      title: { en: "President's Award", ko: "총장상" },
      officialName: "President's Award",
      event: { en: "SUNY Korea 2026 Research Challenge", ko: "SUNY Korea 2026 Research Challenge" },
      date: { en: "November 2026", ko: "2026년 11월" },
      year: "2026",
      description: {
        en: "Recognized for research applying kidney exchange mechanisms to textile deadstock markets, and exploring multi-way exchange systems for circular textile resource allocation.",
        ko: "신장 교환(kidney exchange) 메커니즘을 재고 원단 시장에 적용하고, 텍스타일 자원의 순환적 배분을 위한 다자간 교환 시스템을 탐구한 연구로 수상했습니다."
      },
      project: "reweft",
      images: [] // research poster, ceremony photographs, certificate — e.g. images/research-award-2026.jpg
    },
    {
      id: "pumba-special-award-2026",
      title: { en: "Special Award", ko: "특별상" },
      event: { en: "27th Eumseong Pumba Festival Fashion Design Competition", ko: "제27회 음성품바축제 패션디자인 경진대회" },
      date: { en: "June 2026", ko: "2026년 6월" },
      year: "2026",
      description: {
        en: "Recognized for The Wandering Clown Parade, a fashion collection reinterpreting traditional Korean Pumba culture through contemporary design.",
        ko: "한국 전통 품바 문화를 현대적인 디자인으로 재해석한 패션 컬렉션 'The Wandering Clown Parade'로 수상했습니다."
      },
      project: null,
      images: [] // e.g. images/pumba-award.jpg
    },
    {
      id: "provosts-award-2025",
      /* KO title to be confirmed: SUNY Korea publishes no official Korean name for this award. */
      title: { en: "Provost's Award", ko: "학사부총장상" },
      officialName: "Provost's Award",
      event: { en: "SUNY Korea 2025 Research Challenge", ko: "SUNY Korea 2025 Research Challenge" },
      date: { en: "November 2025", ko: "2025년 11월" },
      year: "2025",
      description: {
        en: "Recognized for developing Closet Coach, an AI-powered digital wardrobe concept designed to promote more sustainable fashion consumption.",
        ko: "지속가능한 패션 소비를 돕는 AI 기반 디지털 옷장 서비스 'Closet Coach'를 개발해 수상했습니다."
      },
      project: "closet-coach",
      images: [] // e.g. images/research-award-2025.jpg
    }
  ],

  scholarships: [
    { title: { en: "Prestige Scholarship", ko: "Prestige Scholarship" } },
    { title: { en: "Merit Scholarship", ko: "Merit Scholarship" } }
  ]
};
