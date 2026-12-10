/* Golden Guild roadmap stages for the /map/ page.
   Every talking point is taken from existing Golden Guild materials; the source file is listed per stage.
   No figures are used here on purpose (only owner-approved, model-matched figures may be added). */
window.GG_ROADMAP = {
  intro: "Golden Guild is a technology-driven platform with plug-and-play elements that make life more accessible, affordable, reliable, and entertaining for the communities it touches.",
  introSource: "positioning/t0_theme.md (core positioning, owner-approved Dec 7, 2026; verbatim)",
  stages: [
    {
      id: "onboarding", n: "01", title: "Onboarding", tagline: "Step-by-step setup",
      points: [
        "Every new market partner is guided step by step by the AI Market Concierge, and progress is logged for League oversight.",
        "Five gates, in order: identity verified, agreements signed, market and venues assigned, ready for League approval, then activated.",
        "The market-admin account is prepared as pending and only goes live when a League admin approves the activation.",
        "League admins are notified as each gate is reached, so the League sees every market come online.",
        "As a market partner, you work within the League's platform, with plug-and-play elements for operations, sales and marketing, fan engagement and content, and the League oversees every market."
      ],
      sources: ["gg-report-site/assets/data/report.js (timeline node 'onb'; org tree functions)", "concierge/arch_74.md §7.4.3", "positioning/t0_theme.md NEG-T0-07"]
    },
    {
      id: "operations", n: "02", title: "Operations", tagline: "Scheduling, staffing, venues",
      points: [
        "Each market runs its own calendar: request bookings and holds, and plan ice-to-court conversion buffers so shared use of the venue is planned explicitly.",
        "Staffing starts as crew tasks drafted inside the market, reviewed before they go out.",
        "Venue paths: existing facilities, and leasing is a valid entry path alongside building.",
        "The Modular Arena Kit Design Standard applies to every tier: naked shell entry, ice kit and basketball court kit as the core, and one consistent design language from entry through Luxury.",
        "Anything that crosses markets, like a shared calendar across markets, goes to the League for approval."
      ],
      sources: ["gg-report-site/assets/data/report.js (org tree 'Operations'; card i02 note)", "concierge/arch_74.md §7.4.2", "positioning/t0_theme.md NEG-T0-05", "funding-package/OWNER-DECISION-LOG.md entry 17"]
    },
    {
      id: "sales", n: "03", title: "Sales and marketing", tagline: "Local campaigns, sponsor support, lead handoff",
      points: [
        "Local campaigns start from the market's own audience segments, with campaign and drip content drafted for review.",
        "Sending a campaign goes through League approval, uses approved library language only, and reaches only people who have agreed to be contacted.",
        "For sponsors: a technology-driven platform that connects your brand with the communities it touches, with sponsorship measurement and utilization you can review.",
        "Sponsor branding is built into the arena's exterior walls as elegant architecture, not signage.",
        "When a conversation turns into a lead, it is handed to the AI Sales Agent."
      ],
      sources: ["gg-report-site/assets/data/report.js (org tree 'Sales and marketing')", "concierge/arch_74.md §7.4.2, §7.4.7, §7.4.8", "positioning/t0_theme.md NEG-T0-03", "funding-package/OWNER-DECISION-LOG.md entry 17"]
    },
    {
      id: "fans", n: "04", title: "Fan engagement", tagline: "Fan GM Pass, Rookie Stars, tokens",
      points: [
        "Fans and families are reached through the fan portal, Fan GM, Rookie Stars and community events.",
        "Fan GM Pass and tokens: tokens are non-transferable loyalty points.",
        "Rookie Stars and the youth pathway are parent-controlled and consent-gated, and under-13 users are fully excluded from biometric features.",
        "Token rule changes go through the League.",
        "Gamified attendance is a tabled future feature that builds in the background with zero impact on active build timelines or schedules."
      ],
      sources: ["gg-report-site/assets/data/report.js (org tree 'Fan engagement' and its parked item)", "concierge/arch_74.md §7.4.2, §7.4.8", "positioning/core_section.md (Parent / Family row)"]
    },
    {
      id: "content", n: "05", title: "Content", tagline: "Asset requests, social posting support, rights checks",
      points: [
        "Markets search and attach brand assets from the shared asset library and draft studio edits.",
        "Social posts are drafted in the market and published through League approval.",
        "Rights checks come first: nothing is published without cleared releases, checked through signing.",
        "Reusable templates and franchise brand kits (colours, fonts, logos) keep every market on brand."
      ],
      sources: ["gg-report-site/assets/data/report.js (org tree 'Content')", "concierge/arch_74.md §7.4.2, §7.4.8", "gg-repo/docs/ARCHITECTURE.md (templates and franchise brand kits)"]
    },
    {
      id: "development", n: "06", title: "Team-to-league development", tagline: "Single-A to double-A",
      progression: ["New market entry", "Single-A development", "Financial positioning", "Double-A advancement"],
      points: [
        "The core goal: groom and position single-A franchisees to step up to double-A, and position them financially to support that move.",
        "New markets join at single-A, and that's where we develop them: we build the team, the fan base and the finances that make the next step possible.",
        "The cycle never closes. New markets keep coming in and moving up through the levels into double-A, including any double-A levels the League creates later.",
        "Team-to-league requests are logged, summarized and routed to the League, which decides. Teams are guests of the League, and the League keeps overriding authority.",
        "Golden Guild's League is its own governing body."
      ],
      sources: ["funding-package/OWNER-DECISION-LOG.md entries 10 and 23", "Approved 'Golden Guild: Built to Move Up' draft (gg-report-site/assets/media/btmu-narration.vtt)", "gg-report-site/assets/data/report.js (org tree 'Team-to-league development')", "concierge/arch_74.md §7.4.1, §7.4.2"]
    }
  ]
};
