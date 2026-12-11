/* Golden Guild report content. Loaded as a plain script so it works from file:// (no fetch).
   Edit one figure or label here; the page re-renders from this file. See README 'How to edit'. */
window.GG_REPORT = {
  "_comment": "Golden Guild interactive report content. Edit values here; index.html + assets/js/app.js render them. See README 'How to edit'.",
  "meta": {
    "title": "Golden Guild: company structure, financial snapshot and roadmap",
    "subtitle": "Internal report as of Dec 9, 2026. Top-to-bottom org tree, financial snapshot, timeline, market tracks and footnotes.",
    "footer": "Internal — not for distribution · AI-prepared, not legal or financial advice",
    "lastUpdated": "Dec 9, 2026, 5:42 PM CT"
  },
  /* ===== SECTION LIST: order, numbers and titles of the collapsible sections ===== */
  "sections": [
    {
      "id": "org",
      "number": "1",
      "title": "Organization tree",
      "type": "org",
      "navTitle": "Organization tree"
    },
    {
      "id": "financial",
      "number": "2",
      "title": "Financial snapshot",
      "type": "blocks",
      "blocks": [
        {
          "type": "cards",
          "id": "2-financial-snapshot-cards",
          "items": [
            {
              "id": "i01",
              "label": "Modular Baseline: $12–15M (not required for entry)",
              "pill": "Confirmed",
              "notes": [
                "Separate track from the Tier 2 retrofit target.",
                "See footnote 7."
              ],
              "type": "card"
            },
            {
              "id": "i02",
              "label": "Lease Option: $6–11K/mo (SPHL benchmark; valid entry path)",
              "notes": [
                "Leasing is a valid entry path alongside building. See footnote 8."
              ],
              "type": "card"
            },
            {
              "id": "i03",
              "label": "Tier 2 Retrofit: $8–9.25M (cap $10M, aim <$10M)",
              "pill": "Owner preference",
              "notes": [
                "Separate track from the modular baseline."
              ],
              "type": "card"
            }
          ]
        },
        {
          "_comment": "FEE PAIRS: each pair has a single-sport and a dual-sport side",
          "_comment": "FEE PAIRS: each pair has a single-sport and a dual-sport side",
          "type": "pairs",
          "id": "fees-and-pricing-single-sport-and-dual-s",
          "title": "Fees and pricing — single-sport and dual-sport, side by side",
          "pairs": [
            {
              "id": "p04",
              "fee": "Buy-In (Initial Franchise Fee)",
              "single": {
                "headline": "Single-Sport Buy-In: $125K",
                "detail": "Per sport (hockey-only or basketball-only), one-time"
              },
              "dual": {
                "headline": "Dual-Sport Buy-In: $225K",
                "detail": "Only when both sports are bought together, one-time"
              },
              "source": "fee-sections draft §2.1–2.3"
            },
            {
              "id": "p05",
              "fee": "Buy-In Payment Schedule (3 installments: 20% / 50% / 30%)",
              "single": {
                "headline": "Single-Sport: $25K · $62.5K · $37.5K",
                "detail": "Deposit at signing ($12.5K non-refundable) · 7 days before the combine · 7 days before Jamboree Series filming"
              },
              "dual": {
                "headline": "Dual-Sport: $45K · $112.5K · $67.5K",
                "detail": "Deposit at signing ($22.5K non-refundable) · 7 days before the combine · 7 days before Jamboree Series filming"
              },
              "source": "fee-sections draft §2.4"
            },
            {
              "id": "p06",
              "fee": "Adding the Other Sport",
              "single": {
                "headline": "Single-Sport Add Other Sport: $100K in window · $125K after",
                "detail": "Window: within 90 days after signing or before the first combine, whichever comes first"
              },
              "dual": {
                "headline": "Dual-Sport Add Other Sport: N/A",
                "detail": "Applies only to single-sport buyers"
              },
              "source": "fee-sections draft §2.7"
            },
            {
              "id": "p07",
              "fee": "Dual-Sport Discount Clawback",
              "single": {
                "headline": "Single-Sport Clawback: N/A",
                "detail": "Applies only to dual-sport buyers"
              },
              "dual": {
                "headline": "Dual-Sport Clawback: $25K, once in total",
                "detail": "Only if a franchise ends early by the Dual Owner's default"
              },
              "source": "fee-sections draft §2.6"
            },
            {
              "id": "p08",
              "fee": "Royalty",
              "single": {
                "headline": "Single-Sport Royalty: 5% of gross",
                "detail": "Paid monthly"
              },
              "dual": {
                "headline": "Dual-Sport Royalty: 5% of gross",
                "detail": "Paid monthly · same for both packages (fee-sections draft §3.1; DR-1, Dec 9, 12:03 PM CT) · see footnote 6"
              },
              "source": "fee-sections draft §3.1; ROADMAP DR-1"
            },
            {
              "id": "p09",
              "fee": "National Marketing Fund",
              "single": {
                "headline": "Single-Sport Marketing Fund: 2.5% of gross",
                "detail": "Paid monthly, due with the royalty"
              },
              "dual": {
                "headline": "Dual-Sport Marketing Fund: 2.5% of gross",
                "detail": "Same for both packages (fee-sections draft §4.1)"
              },
              "source": "fee-sections draft §4.1"
            },
            {
              "id": "p10",
              "fee": "Yearly License Fee",
              "single": {
                "headline": "Single-Sport License/yr: $25K (from S2)",
                "detail": "Per franchise per League season, from the franchise's own season 2"
              },
              "dual": {
                "headline": "Dual-Sport License/yr: $22.5K (from S2, no stacking)",
                "detail": "Per franchise per League season, from the franchise's own season 2; does not stack by default"
              },
              "source": "fee-sections draft §5.1–5.5; ROADMAP DR-1"
            },
            {
              "id": "p11",
              "fee": "Minimum Annual Royalty",
              "single": {
                "headline": "Single-Sport Min Royalty: $12.5K/franchise/season (from own S3)",
                "detail": "No minimum in seasons 1 and 2"
              },
              "dual": {
                "headline": "Dual-Sport Min Royalty: $12.5K/franchise/season (from own S3)",
                "detail": "Separate minimum for each team · same for both packages (fee-sections draft §6.2)"
              },
              "source": "fee-sections draft §6.1–6.3"
            },
            {
              "id": "p12",
              "fee": "Technology Fee (Required Guild Master CRM)",
              "single": {
                "headline": "Single-Sport Tech Fee: $299/Location/month",
                "detail": "Unlimited users; price locked while in good standing"
              },
              "dual": {
                "headline": "Dual-Sport Tech Fee: $299/Location/month",
                "detail": "One CRM account covers both franchises; same base price for both packages (fee-sections draft §7.2)"
              },
              "source": "fee-sections draft §7.2, §7.5, §7.7"
            },
            {
              "id": "p13",
              "fee": "Renewal Fee",
              "single": {
                "headline": "Single-Sport Renewal Fee: not on file"
              },
              "dual": {
                "headline": "Dual-Sport Renewal Fee: not on file"
              },
              "source": "fee-sections draft §9.4"
            },
            {
              "id": "p14",
              "fee": "Transfer Fee",
              "single": {
                "headline": "Single-Sport Transfer Fee: not on file"
              },
              "dual": {
                "headline": "Dual-Sport Transfer Fee: not on file"
              },
              "source": "fee-sections draft §9.5"
            }
          ]
        },
        {
          "type": "cards",
          "id": "2-financial-snapshot-cards",
          "items": [
            {
              "id": "i15",
              "label": "Tier 1 Markets: 138 pass (1,000+ seats, rink and court)",
              "pill": "Partly verified",
              "notes": [
                "Existing facilities. 107 of the passes are scored; most seat counts are unverified. Casino venues count for both by default."
              ],
              "type": "card"
            },
            {
              "id": "i16",
              "label": "Tier 2 Markets: mall or casino retrofit; 110 found · 47 cleared",
              "pill": "Screened Dec 10",
              "source": "mall-arena-study/tier2-retrofit-search-20261210 golden-guild-tier2-retrofit-candidates.xlsx",
              "notes": [
                "Retrofit standard: Two-story anchor conversion (e.g., Dillard's): open floor as arena floor, upper level for seating and concourse concessions, three-tier bowl; gates: room for ~1,000 seats and event parking (ADA per due diligence).",
                "Top 10 by Tier 2 score (0–100): Valley West Mall, West Des Moines IA 77.8 · Towne Mall Galleria, Middletown OH 73.4 · Eastpoint Mall, Dundalk MD 72.9 · Enfield Square, Enfield CT 72.9 · Sunrise Mall, East Massapequa NY 72.3 · Heritage Park Mall, Midwest City OK 71.7 · Galleria at White Plains, White Plains NY 70.2 · DeSoto Square Mall, Bradenton FL 69.8 · Oak View Mall, Omaha NE 68.8 · Northlake Mall, Tucker GA 68.7. Plus 37 more cleared.",
                "103 distressed or repurposed malls in 94 markets, plus 7 casino venues. 35 malls route to Tier 1 (arena already in market), 15 are unverified (floor area not sourced) and 6 fall below the demographic and vibe cutoff. Casinos: 0 cleared (4 route to Tier 1, 2 unverified, 1 too small).",
                "Site inspection / condition rating, conversion cost, retrofit and modular timelines, permits and ADA: Per due diligence."
              ],
              "type": "card"
            },
            {
              "id": "i17",
              "label": "Basketball-Only Sub-Track: 310 candidates (build-out cost: Per due diligence)",
              "pill": "Separate track",
              "notes": [
                "Court of 1,000+ seats, no qualifying rink. Separate track."
              ],
              "type": "card"
            },
            {
              "id": "i18",
              "label": "Gamified Attendance Mid-Case (tabled): $126,121 in S5 · $492,712 over S1–5",
              "pill": "Tabled",
              "notes": [
                "Extra net per franchise, before Golden Guild cost inputs. Parked context only."
              ],
              "type": "card"
            }
          ]
        },
        {
          "type": "group",
          "id": "a-arena-build-and-venue-costs",
          "title": "A. Arena build and venue costs",
          "count": "14 lines",
          "items": [
            {
              "id": "i19",
              "label": "Modular Baseline: $12–15M (not required for entry)",
              "notes": [
                "Separate track from the Tier 2 retrofit target."
              ],
              "source": "mall-arena-study/feasibility-study.md §5; expansion-screen.xlsx Tier Summary",
              "type": "card"
            },
            {
              "id": "i20",
              "label": "Lease Option: $6–11K/mo (SPHL benchmark; valid entry path)",
              "notes": [
                "Leasing is a valid entry path alongside building. See footnote 8."
              ],
              "source": "lease-research/lease-research.md",
              "type": "card"
            },
            {
              "id": "i21",
              "label": "Tier 2 Retrofit: $8–9.25M (cap $10M, aim <$10M)",
              "notes": [
                "Separate track from the modular baseline."
              ],
              "source": "Owner decision, Dec 9, 3:19 PM CT",
              "type": "card"
            },
            {
              "id": "i22",
              "label": "Scoring-Tool Tier 2 Cost Gate: Per due diligence (was ≤1.00× $15M modular default)",
              "notes": [
                "Downgraded to info only by owner directive, Dec 10, 2026, 6:21 PM CT (footnote 5)."
              ],
              "source": "expansion-screen.xlsx Tier Methodology",
              "type": "card"
            },
            {
              "id": "i23",
              "label": "Tier 1 Reference Cost: Per due diligence",
              "source": "mall-arena-study golden-guild-mall-arena-feasibility.xlsx Missing_Inputs",
              "type": "card"
            },
            {
              "id": "i24",
              "label": "Per-Mall Conversion Estimate: Per due diligence",
              "notes": [
                "Per due diligence."
              ],
              "source": "mall-arena-study feasibility.xlsx Side_by_Side",
              "type": "card"
            },
            {
              "id": "i25",
              "label": "Public Precedents (outside figures): Merle Hay ph. 1 $56.9M · WeStreet $26.8M · Treasure Island $71.3M",
              "notes": [
                "Reference only, not the Golden Guild baseline. All three fail the $15M modular-baseline gate."
              ],
              "source": "mall-arena-study/feasibility-study.md §5",
              "type": "card"
            },
            {
              "id": "i26",
              "label": "Precedent-Rate Scenarios (outside rate): 165,000 sf $40.5M (fails) · 48,800 sf $12.0M (passes)",
              "notes": [
                "Pass/fail against the $15M modular-baseline gate. Break-even about 61,100 sf."
              ],
              "source": "mall-arena-study feasibility.xlsx Side_by_Side",
              "type": "card"
            },
            {
              "id": "i27",
              "label": "Basketball-Only Build-Out Cost and Timeline: Per due diligence",
              "source": "expansion-screen.xlsx T1B Basketball-Only",
              "type": "card"
            },
            {
              "id": "i28",
              "label": "Portable Ice Floor Cost and Timeline: Per due diligence",
              "notes": [
                "48 casino venues with no ice documented."
              ],
              "source": "expansion-screen.xlsx Tier Summary",
              "type": "card"
            },
            {
              "id": "i29",
              "label": "Venue Rent Paid by Franchisees: not on file",
              "notes": [
                "Venue rent is not deductible from Gross Revenue."
              ],
              "source": "legal/franchise-agreement-fee-sections-draft.md §1.7(c)",
              "type": "card"
            },
            {
              "id": "i30",
              "label": "Mixed-Use Retail Rent, Des Moines (outside): $148,128 low · $168,000 base · $184,320 high",
              "notes": [
                "Per 10,000 leasable sf per year. Scenarios, not forecasts."
              ],
              "source": "mall-arena-study/feasibility-study.md §7",
              "type": "card"
            },
            {
              "id": "i31",
              "label": "Modular and Tier 1 Timelines: not on file",
              "source": "mall-arena-study feasibility.xlsx Missing_Inputs",
              "type": "card"
            },
            {
              "id": "i32",
              "label": "Venue Discovery or Upgrade Path: not on file",
              "notes": [
                "No separate discovery or venue-upgrade cost path is named in the files."
              ],
              "source": "Searched mall-arena-study, expansion-screen.xlsx",
              "type": "card"
            }
          ]
        },
        {
          "type": "group",
          "id": "b-fees-and-pricing",
          "title": "B. Fees and pricing",
          "count": "11 fee pairs, single-sport and dual-sport side by side, plus the default package",
          "items": [
            {
              "id": "i33",
              "label": "Default Package: Dual-Sport (primary); Hockey-Only and Basketball-Only also offered",
              "notes": [
                "Hockey and basketball launch together under one League franchisor."
              ],
              "source": "legal/franchise-agreement-fee-sections-draft.md (product structure note)",
              "type": "card"
            }
          ]
        },
        {
          "_comment": "FEE PAIRS: each pair has a single-sport and a dual-sport side",
          "_comment": "FEE PAIRS: each pair has a single-sport and a dual-sport side",
          "type": "pairs",
          "id": "2-financial-snapshot-pairs",
          "title": "",
          "pairs": [
            {
              "id": "p34",
              "fee": "Buy-In (Initial Franchise Fee)",
              "single": {
                "headline": "Single-Sport Buy-In: $125K",
                "detail": "Per sport (hockey-only or basketball-only), one-time"
              },
              "dual": {
                "headline": "Dual-Sport Buy-In: $225K",
                "detail": "Only when both sports are bought together, one-time"
              },
              "source": "fee-sections draft §2.1–2.3"
            },
            {
              "id": "p35",
              "fee": "Buy-In Payment Schedule (3 installments: 20% / 50% / 30%)",
              "single": {
                "headline": "Single-Sport: $25K · $62.5K · $37.5K",
                "detail": "Deposit at signing ($12.5K non-refundable) · 7 days before the combine · 7 days before Jamboree Series filming"
              },
              "dual": {
                "headline": "Dual-Sport: $45K · $112.5K · $67.5K",
                "detail": "Deposit at signing ($22.5K non-refundable) · 7 days before the combine · 7 days before Jamboree Series filming"
              },
              "source": "fee-sections draft §2.4"
            },
            {
              "id": "p36",
              "fee": "Adding the Other Sport",
              "single": {
                "headline": "Single-Sport Add Other Sport: $100K in window · $125K after",
                "detail": "Window: within 90 days after signing or before the first combine, whichever comes first"
              },
              "dual": {
                "headline": "Dual-Sport Add Other Sport: N/A",
                "detail": "Applies only to single-sport buyers"
              },
              "source": "fee-sections draft §2.7"
            },
            {
              "id": "p37",
              "fee": "Dual-Sport Discount Clawback",
              "single": {
                "headline": "Single-Sport Clawback: N/A",
                "detail": "Applies only to dual-sport buyers"
              },
              "dual": {
                "headline": "Dual-Sport Clawback: $25K, once in total",
                "detail": "Only if a franchise ends early by the Dual Owner's default"
              },
              "source": "fee-sections draft §2.6"
            },
            {
              "id": "p38",
              "fee": "Royalty",
              "single": {
                "headline": "Single-Sport Royalty: 5% of gross",
                "detail": "Paid monthly"
              },
              "dual": {
                "headline": "Dual-Sport Royalty: 5% of gross",
                "detail": "Paid monthly · same for both packages (fee-sections draft §3.1; DR-1, Dec 9, 12:03 PM CT) · see footnote 6"
              },
              "source": "fee-sections draft §3.1; ROADMAP DR-1"
            },
            {
              "id": "p39",
              "fee": "National Marketing Fund",
              "single": {
                "headline": "Single-Sport Marketing Fund: 2.5% of gross",
                "detail": "Paid monthly, due with the royalty"
              },
              "dual": {
                "headline": "Dual-Sport Marketing Fund: 2.5% of gross",
                "detail": "Same for both packages (fee-sections draft §4.1)"
              },
              "source": "fee-sections draft §4.1"
            },
            {
              "id": "p40",
              "fee": "Yearly License Fee",
              "single": {
                "headline": "Single-Sport License/yr: $25K (from S2)",
                "detail": "Per franchise per League season, from the franchise's own season 2"
              },
              "dual": {
                "headline": "Dual-Sport License/yr: $22.5K (from S2, no stacking)",
                "detail": "Per franchise per League season, from the franchise's own season 2; does not stack by default"
              },
              "source": "fee-sections draft §5.1–5.5; ROADMAP DR-1"
            },
            {
              "id": "p41",
              "fee": "Minimum Annual Royalty",
              "single": {
                "headline": "Single-Sport Min Royalty: $12.5K/franchise/season (from own S3)",
                "detail": "No minimum in seasons 1 and 2"
              },
              "dual": {
                "headline": "Dual-Sport Min Royalty: $12.5K/franchise/season (from own S3)",
                "detail": "Separate minimum for each team · same for both packages (fee-sections draft §6.2)"
              },
              "source": "fee-sections draft §6.1–6.3"
            },
            {
              "id": "p42",
              "fee": "Technology Fee (Required Guild Master CRM)",
              "single": {
                "headline": "Single-Sport Tech Fee: $299/Location/month",
                "detail": "Unlimited users; price locked while in good standing"
              },
              "dual": {
                "headline": "Dual-Sport Tech Fee: $299/Location/month",
                "detail": "One CRM account covers both franchises; same base price for both packages (fee-sections draft §7.2)"
              },
              "source": "fee-sections draft §7.2, §7.5, §7.7"
            },
            {
              "id": "p43",
              "fee": "Renewal Fee",
              "single": {
                "headline": "Single-Sport Renewal Fee: not on file"
              },
              "dual": {
                "headline": "Dual-Sport Renewal Fee: not on file"
              },
              "source": "fee-sections draft §9.4"
            },
            {
              "id": "p44",
              "fee": "Transfer Fee",
              "single": {
                "headline": "Single-Sport Transfer Fee: not on file"
              },
              "dual": {
                "headline": "Dual-Sport Transfer Fee: not on file"
              },
              "source": "fee-sections draft §9.5"
            }
          ]
        },
        {
          "type": "group",
          "id": "c-revenue-structures-tied-to-franchises-",
          "title": "C. Revenue structures tied to franchises or the League",
          "count": "4 lines",
          "items": [
            {
              "id": "i45",
              "label": "Gross Revenue Base (5% royalty, 2.5% marketing fund)",
              "notes": [
                "Includes tickets, local sponsorship, merchandise, concessions, local media, camps and youth programs, fan memberships, parking and facility sub-rentals. Excludes taxes, refunds, and revenue the League or Golden Guild collects and distributes."
              ],
              "source": "fee-sections draft §1.7(a)–(b)",
              "type": "card"
            },
            {
              "id": "i46",
              "label": "Ticket Price: not on file",
              "source": "gamified-attendance model, Inputs GG-07",
              "type": "card"
            },
            {
              "id": "i47",
              "label": "Sponsorship Pricing: not on file",
              "source": "gamified-attendance model, Inputs GG-07, D-18",
              "type": "card"
            },
            {
              "id": "i48",
              "label": "Token Economics: not on file",
              "notes": [
                "Tokens are closed-loop with no cash value."
              ],
              "source": "gg-repo/docs/parked/gamified-attendance-ideas.md",
              "type": "card"
            }
          ]
        },
        {
          "type": "group",
          "id": "d-gamified-attendance-projections-tabled",
          "title": "D. Gamified attendance projections (tabled, parked context)",
          "count": "3 scenarios",
          "items": [
            {
              "id": "i49",
              "label": "Gamified Attendance Low-Case (tabled, parked)",
              "metrics": [
                {
                  "k": "Season 5",
                  "v": "$13,195"
                },
                {
                  "k": "Seasons 1–5",
                  "v": "$55,967"
                }
              ],
              "notes": [
                "Extra net per franchise, before Golden Guild cost inputs that are still missing."
              ],
              "source": "gamified-attendance/golden-guild-gamified-attendance-model.xlsx Monetization_Schedule",
              "type": "card"
            },
            {
              "id": "i50",
              "label": "Gamified Attendance Mid-Case (tabled, parked)",
              "metrics": [
                {
                  "k": "Season 5",
                  "v": "$126,121"
                },
                {
                  "k": "Seasons 1–5",
                  "v": "$492,712"
                }
              ],
              "notes": [
                "Same basis."
              ],
              "source": "gamified-attendance model, Monetization_Schedule",
              "type": "card"
            },
            {
              "id": "i51",
              "label": "Gamified Attendance High-Case (tabled, parked)",
              "metrics": [
                {
                  "k": "Season 5",
                  "v": "$536,102"
                },
                {
                  "k": "Seasons 1–5",
                  "v": "$2,071,033"
                }
              ],
              "notes": [
                "Same basis."
              ],
              "source": "gamified-attendance model, Monetization_Schedule",
              "type": "card"
            }
          ]
        },
        {
          "type": "group",
          "id": "e-market-tier-gates-and-thresholds",
          "title": "E. Market tier gates and thresholds",
          "count": "8 lines",
          "items": [
            {
              "id": "i52",
              "label": "Seat Threshold (Tier 1 gate): 1,000 seats, rink and court each",
              "notes": [
                "Enrollment and population are not gates."
              ],
              "source": "expansion-screen.xlsx Tier Methodology",
              "type": "card"
            },
            {
              "id": "i53",
              "label": "Tier 1 Markets: 138 pass · 751 pending · 0 fail",
              "notes": [
                "107 of the passes are scored."
              ],
              "source": "expansion-screen.xlsx Tier Summary",
              "type": "card"
            },
            {
              "id": "i54",
              "label": "Tier 2 Retrofit: $8–9.25M (cap $10M, aim <$10M)",
              "notes": [
                "Separate track from the modular baseline."
              ],
              "source": "Owner decision, Dec 9, 3:19 PM CT",
              "type": "card"
            },
            {
              "id": "i55",
              "label": "Modular Baseline: $12–15M (not required for entry)",
              "notes": [
                "Separate track from the Tier 2 retrofit target."
              ],
              "source": "mall-arena-study/feasibility-study.md §5",
              "type": "card"
            },
            {
              "id": "i56",
              "label": "Tier 2 Gates (owner, Dec 10): sourced distressed mall · room for ~1,000 seats · event parking · no Tier 1 arena · demographic & vibe fit",
              "notes": [
                "Condition rating and cost vs the modular baseline are now Per due diligence (info only). See footnote 5."
              ],
              "source": "mall-arena-study/tier2-retrofit-search-20261210 golden-guild-tier2-retrofit-candidates.xlsx Method",
              "type": "card"
            },
            {
              "id": "i57",
              "label": "Under-Threshold Mall Sub-Study: 39 markets · 31 cleared under the Dec 10 gates (was 0)",
              "source": "mall-arena-study/tier2-retrofit-search-20261210 golden-guild-tier2-retrofit-candidates.xlsx",
              "type": "card"
            },
            {
              "id": "i58",
              "label": "Basketball-Only Track: 310 candidates (283 exclusively basketball-only)",
              "notes": [
                "Court of 1,000+ seats, no qualifying rink."
              ],
              "source": "expansion-screen.xlsx Tier Summary",
              "type": "card"
            },
            {
              "id": "i59",
              "label": "Casino Retrofit Group (Tier 2): 6 showrooms under 1,000 seats + MGM Grand Garden Arena; 0 cleared (4 route to Tier 1, 2 footprint unverified, 1 too small)",
              "source": "mall-arena-study/tier2-retrofit-search-20261210 golden-guild-tier2-retrofit-candidates.xlsx Casino Retrofit",
              "type": "card"
            }
          ]
        }
      ],
      "navTitle": "Financial snapshot"
    },
    {
      "id": "timeline",
      "number": "3",
      "title": "Timeline",
      "type": "timeline",
      "navTitle": "Timeline"
    },
    {
      "id": "market",
      "number": "4",
      "title": "Market tracks: mall-revitalization arena study, basketball-only and casinos",
      "type": "blocks",
      "blocks": [
        {
          "type": "cards",
          "id": "4-market-tracks-mall-revitalization-aren-cards",
          "items": [
            {
              "id": "i60",
              "label": "Tier 1",
              "fields": [
                {
                  "k": "Definition",
                  "v": "Existing facilities meeting the 1,000-seat minimum for both rink and court"
                },
                {
                  "k": "Count on file",
                  "v": "138 pass (107 scored; 751 pending)"
                },
                {
                  "k": "Status",
                  "v": "Most found seat counts are unverified."
                }
              ],
              "type": "card"
            },
            {
              "id": "i61",
              "label": "Tier 2 mall retrofit",
              "fields": [
                {
                  "k": "Definition",
                  "v": "Mall-retrofit markets, potential later franchises. Tier 2 Retrofit: $8–9.25M (cap $10M, aim <$10M). Cost vs the modular baseline: Per due diligence (footnote 5)."
                },
                {
                  "k": "Count on file",
                  "v": "103 mall candidates in 94 markets; 47 cleared (Dec 10 search)"
                },
                {
                  "k": "Status",
                  "v": "Tier 2 no-go for launch now."
                }
              ],
              "type": "card"
            },
            {
              "id": "i62",
              "label": "Under-threshold mall sub-study",
              "fields": [
                {
                  "k": "Definition",
                  "v": "Vacant-mall markets outside the 1,000+ seat arena list"
                },
                {
                  "k": "Count on file",
                  "v": "39 markets"
                },
                {
                  "k": "Status",
                  "v": "0 pass all gates; 39 pending."
                }
              ],
              "type": "card"
            },
            {
              "id": "i63",
              "label": "Basketball-only",
              "fields": [
                {
                  "k": "Definition",
                  "v": "Court of 1,000+ seats, no qualifying rink"
                },
                {
                  "k": "Count on file",
                  "v": "310 candidates; 283 exclusively basketball-only"
                },
                {
                  "k": "Status",
                  "v": "Top markets: Omaha 84.6, Louisville 82.1, Columbia SC 80.2, Richmond 79.3, Austin 78.5."
                }
              ],
              "type": "card"
            },
            {
              "id": "i64",
              "label": "Casino retrofit group",
              "fields": [
                {
                  "k": "Definition",
                  "v": "Casino venues under 1,000 seats go to the retrofit side like the malls"
                },
                {
                  "k": "Count on file",
                  "v": "6 small showrooms under 1,000 seats, plus MGM Grand Garden Arena (owner-moved)"
                },
                {
                  "k": "Status",
                  "v": "None cleared: 0 pass, 3 pending, 4 fail across the 7 listed rows."
                }
              ],
              "type": "card"
            }
          ]
        },
        {
          "type": "group",
          "id": "casino-venue-placement",
          "title": "Casino venue placement",
          "count": "",
          "items": [
            {
              "id": "i65",
              "label": "Orleans Arena (Las Vegas)",
              "fields": [
                {
                  "k": "Where it sits now",
                  "v": "Tier 1"
                },
                {
                  "k": "Note",
                  "v": "The only casino venue in Tier 1 with both a rink (7,773 seats) and a court (7,471 seats) confirmed."
                }
              ],
              "type": "card"
            },
            {
              "id": "i66",
              "label": "MGM Grand Garden Arena (Paradise, NV)",
              "fields": [
                {
                  "k": "Where it sits now",
                  "v": "Tier 2 casino retrofit"
                },
                {
                  "k": "Note",
                  "v": "Potential future venue; the court side is unconfirmed. Owner-moved despite 17,000 seats."
                }
              ],
              "type": "card"
            },
            {
              "id": "i67",
              "label": "Mohegan Sun Arena (Uncasville, CT)",
              "fields": [
                {
                  "k": "Where it sits now",
                  "v": "Basketball-only track (owner-moved)"
                },
                {
                  "k": "Note",
                  "v": "Footnote 4."
                }
              ],
              "type": "card"
            }
          ]
        }
      ],
      "navTitle": "Market tracks"
    },
    {
      "id": "fees",
      "number": "5",
      "title": "Fee structure and other terms",
      "type": "blocks",
      "blocks": [
        {
          "_comment": "FEE PAIRS: each pair has a single-sport and a dual-sport side",
          "_comment": "FEE PAIRS: each pair has a single-sport and a dual-sport side",
          "type": "pairs",
          "id": "fees-single-sport-and-dual-sport-side-by",
          "title": "Fees — single-sport and dual-sport, side by side",
          "pairs": [
            {
              "id": "p68",
              "fee": "Buy-In (Initial Franchise Fee)",
              "single": {
                "headline": "Single-Sport Buy-In: $125K",
                "detail": "Per sport (hockey-only or basketball-only), one-time"
              },
              "dual": {
                "headline": "Dual-Sport Buy-In: $225K",
                "detail": "Only when both sports are bought together, one-time"
              },
              "source": "fee-sections draft §2.1–2.3"
            },
            {
              "id": "p69",
              "fee": "Buy-In Payment Schedule (3 installments: 20% / 50% / 30%)",
              "single": {
                "headline": "Single-Sport: $25K · $62.5K · $37.5K",
                "detail": "Deposit at signing ($12.5K non-refundable) · 7 days before the combine · 7 days before Jamboree Series filming"
              },
              "dual": {
                "headline": "Dual-Sport: $45K · $112.5K · $67.5K",
                "detail": "Deposit at signing ($22.5K non-refundable) · 7 days before the combine · 7 days before Jamboree Series filming"
              },
              "source": "fee-sections draft §2.4"
            },
            {
              "id": "p70",
              "fee": "Adding the Other Sport",
              "single": {
                "headline": "Single-Sport Add Other Sport: $100K in window · $125K after",
                "detail": "Window: within 90 days after signing or before the first combine, whichever comes first"
              },
              "dual": {
                "headline": "Dual-Sport Add Other Sport: N/A",
                "detail": "Applies only to single-sport buyers"
              },
              "source": "fee-sections draft §2.7"
            },
            {
              "id": "p71",
              "fee": "Dual-Sport Discount Clawback",
              "single": {
                "headline": "Single-Sport Clawback: N/A",
                "detail": "Applies only to dual-sport buyers"
              },
              "dual": {
                "headline": "Dual-Sport Clawback: $25K, once in total",
                "detail": "Only if a franchise ends early by the Dual Owner's default"
              },
              "source": "fee-sections draft §2.6"
            },
            {
              "id": "p72",
              "fee": "Royalty",
              "single": {
                "headline": "Single-Sport Royalty: 5% of gross",
                "detail": "Paid monthly"
              },
              "dual": {
                "headline": "Dual-Sport Royalty: 5% of gross",
                "detail": "Paid monthly · same for both packages (fee-sections draft §3.1; DR-1, Dec 9, 12:03 PM CT) · see footnote 6"
              },
              "source": "fee-sections draft §3.1; ROADMAP DR-1"
            },
            {
              "id": "p73",
              "fee": "National Marketing Fund",
              "single": {
                "headline": "Single-Sport Marketing Fund: 2.5% of gross",
                "detail": "Paid monthly, due with the royalty"
              },
              "dual": {
                "headline": "Dual-Sport Marketing Fund: 2.5% of gross",
                "detail": "Same for both packages (fee-sections draft §4.1)"
              },
              "source": "fee-sections draft §4.1"
            },
            {
              "id": "p74",
              "fee": "Yearly License Fee",
              "single": {
                "headline": "Single-Sport License/yr: $25K (from S2)",
                "detail": "Per franchise per League season, from the franchise's own season 2"
              },
              "dual": {
                "headline": "Dual-Sport License/yr: $22.5K (from S2, no stacking)",
                "detail": "Per franchise per League season, from the franchise's own season 2; does not stack by default"
              },
              "source": "fee-sections draft §5.1–5.5; ROADMAP DR-1"
            },
            {
              "id": "p75",
              "fee": "Minimum Annual Royalty",
              "single": {
                "headline": "Single-Sport Min Royalty: $12.5K/franchise/season (from own S3)",
                "detail": "No minimum in seasons 1 and 2"
              },
              "dual": {
                "headline": "Dual-Sport Min Royalty: $12.5K/franchise/season (from own S3)",
                "detail": "Separate minimum for each team · same for both packages (fee-sections draft §6.2)"
              },
              "source": "fee-sections draft §6.1–6.3"
            },
            {
              "id": "p76",
              "fee": "Technology Fee (Required Guild Master CRM)",
              "single": {
                "headline": "Single-Sport Tech Fee: $299/Location/month",
                "detail": "Unlimited users; price locked while in good standing"
              },
              "dual": {
                "headline": "Dual-Sport Tech Fee: $299/Location/month",
                "detail": "One CRM account covers both franchises; same base price for both packages (fee-sections draft §7.2)"
              },
              "source": "fee-sections draft §7.2, §7.5, §7.7"
            },
            {
              "id": "p77",
              "fee": "Renewal Fee",
              "single": {
                "headline": "Single-Sport Renewal Fee: not on file"
              },
              "dual": {
                "headline": "Dual-Sport Renewal Fee: not on file"
              },
              "source": "fee-sections draft §9.4"
            },
            {
              "id": "p78",
              "fee": "Transfer Fee",
              "single": {
                "headline": "Single-Sport Transfer Fee: not on file"
              },
              "dual": {
                "headline": "Dual-Sport Transfer Fee: not on file"
              },
              "source": "fee-sections draft §9.5"
            }
          ]
        },
        {
          "type": "cards",
          "id": "5-fee-structure-and-other-terms-cards",
          "items": [
            {
              "id": "i79",
              "label": "Modular Baseline: $12–15M (not required for entry)",
              "notes": [
                "Separate track from the Tier 2 retrofit target."
              ],
              "type": "card"
            },
            {
              "id": "i80",
              "label": "Lease Option: $6–11K/mo (SPHL benchmark; valid entry path)",
              "notes": [
                "Leasing is a valid entry path alongside building. See footnote 8."
              ],
              "type": "card"
            },
            {
              "id": "i81",
              "label": "Tier 2 Retrofit: $8–9.25M (cap $10M, aim <$10M)",
              "notes": [
                "Separate track from the modular baseline."
              ],
              "type": "card"
            },
            {
              "id": "i82",
              "label": "Trademarks",
              "notes": [
                "All three filings held until the companies are registered; marks reserved now; attorney: Per due diligence."
              ],
              "type": "card"
            },
            {
              "id": "i83",
              "label": "Marques Houtman",
              "notes": [
                "1099 solopreneur vendor. Flags: his name is Marques Houtman per owner on Dec 10, 2026; the files draft confidentiality plus a no-poaching clause, not NDAs alone; his own entity, Urban International Media Group (uimg.biz), is the vendor; Massachusetts employment counsel review: Per due diligence."
              ],
              "type": "card"
            },
            {
              "id": "i84",
              "label": "Evolv",
              "notes": [
                "Evolv matters handled personally by the owner."
              ],
              "type": "card"
            },
            {
              "id": "i85",
              "label": "Manager (sole manager)",
              "notes": [
                "Manager (sole manager), not CEO; also the Authorized League Officer, a separate League role. His identity stays out of formation documents, the franchise disclosure and marketing beyond what the law requires."
              ],
              "type": "card"
            }
          ]
        },
        {
          "_comment": "GAMIFICATION TABLE: Item | Detail rows",
          "_comment": "GAMIFICATION TABLE: Item | Detail rows",
          "type": "gamification",
          "id": "gamification-table",
          "title": "Gamified Attendance — Projections & Parked Status (Future Feature, Tabled)",
          "caption": "Mid-case projections from the internal gamified-attendance model, plus the points, consent, minor-protection, status and open-item terms recorded in the parked ideas file.",
          "rows": [
            {
              "id": "r86",
              "item": "Mid-case extra net per franchise, season 5",
              "detail": "$126,121",
              "emphasis": true
            },
            {
              "id": "r87",
              "item": "Five-year total, seasons 1–5, before costs",
              "detail": "$492,712 (about $500K)",
              "emphasis": true
            },
            {
              "id": "r88",
              "item": "Points",
              "detail": "Closed-loop points with no cash value. Points can be redeemed only inside Golden Guild (merch, experiences, seat upgrades). They can never be cashed out or transferred for money.",
              "emphasis": false
            },
            {
              "id": "r89",
              "item": "Consent",
              "detail": "Opt-in consent. Fans have to opt in to participate, with clear consent records.",
              "emphasis": false
            },
            {
              "id": "r90",
              "item": "Minors",
              "detail": "Minor protections. Participation by minors is limited or excluded where needed. Any drawings involving minors need special handling (parent consent, no purchase required).",
              "emphasis": false
            },
            {
              "id": "r91",
              "item": "Status",
              "detail": "Parked as a future feature (tabled Dec 9), zero impact on active build timelines, no priority or sprint time.",
              "emphasis": false
            },
            {
              "id": "r92",
              "item": "Open items",
              "detail": "1. Legal review: Per due diligence. Counsel needs to review the sweepstakes and drawing rules, protections for minors, the token and points structure, earnings-claim exposure and sponsor data use. 2. Check-in scanning: a technical way to verify attendance (scanning at check-in) needs to be defined and built before anything can launch.",
              "emphasis": false
            }
          ],
          "source": "gamified-attendance/golden-guild-gamified-attendance-model.xlsx; gg-repo/docs/parked/gamified-attendance-ideas.md"
        }
      ],
      "navTitle": "Fees and terms"
    },
    {
      "id": "footnotes",
      "number": "6",
      "title": "Footnotes: figures that differ from the request",
      "type": "blocks",
      "blocks": [
        {
          "type": "cards",
          "id": "6-footnotes-figures-that-differ-from-the-cards",
          "items": [
            {
              "id": "i93",
              "label": "1 · Tier 1 count",
              "notes": [
                "Tier 1 currently stands at 138. It went from 108 (before casinos) to 139 when casinos were added, then from 139 to 138 when Uncasville became pending."
              ],
              "type": "card"
            },
            {
              "id": "i94",
              "label": "2 · Casino additions and the 31",
              "notes": [
                "The move from 108 to 139 was 18 new markets sourced from casinos plus 13 existing markets that newly passed (one of them Uncasville, which later became pending). So the current file has 12 newly passing arena-list markets: 120 arena-list passes plus 18 casino-sourced passes = 138. The 31 is the count of Tier 1 pass markets that have a casino venue, not the number added."
              ],
              "type": "card"
            },
            {
              "id": "i95",
              "label": "3 · 27 casino-only passes",
              "notes": [
                "Not moved. The both-facilities toggle is off, and the owner still has to decide. If turned on, 29 Tier 1 passes would drop and Tier 1 would go from 138 to 109: 27 of those 29 are basketball-only candidates, and the other 2 are Stateline, NV and Tulsa, OK. Toggle not applied; no data changed."
              ],
              "type": "card"
            },
            {
              "id": "i96",
              "label": "4 · Mohegan Sun Arena",
              "notes": [
                "Sits on the basketball-only track (owner-moved), and its market, Uncasville, is pending on the dual-sport Tier 1 gate. The 1:55 instruction placed it in Tier 2; the 1:56 no-ice rule put it on basketball-only. The screen reflects the later rule."
              ],
              "type": "card"
            },
            {
              "id": "i97",
              "label": "5 · Scoring tool Tier 2 cost gate",
              "notes": [
                "Owner directive, Dec 10, 2026, 6:21 PM CT: the Tier 2 cost gate is now Per due diligence (info only). The $8M–$9.25M Tier 2 retrofit target stays as the reference."
              ],
              "type": "card"
            },
            {
              "id": "i98",
              "label": "6 · Royalty on dual-sport packages",
              "notes": [
                "The fee-sections draft's product-structure note (11:37–11:39 AM CT) says the dual-sport package gets a “reduced royalty and other ongoing fees.” Owner decision DR-1 (Dec 9, 12:03 PM CT) keeps the royalty at 5% of gross revenue on every package and puts the dual-sport difference in the yearly license fee ($22,500 per franchise per League season from season 2). The paired royalty lines follow DR-1."
              ],
              "type": "card"
            },
            {
              "id": "i99",
              "label": "7 · Build-cost decision dates",
              "notes": [
                "Modular baseline: owner decision, Dec 9, 12:53 PM CT. Tier 2 retrofit target: owner decision, Dec 9, 3:19 PM CT (correction 3:20 PM CT)."
              ],
              "anchor": "fn-mod",
              "type": "card"
            },
            {
              "id": "i100",
              "label": "8 · Facilities lease range",
              "notes": [
                "Public SPHL rents were found for 4 leases, 3 of them at the Columbus Civic Center. Pro leases are priced per game; monthly = season rent ÷ 12, over 28–30 home games. Typical single-A range is $7,000–$9,500/month. Outliers left out: Stockton $49K/month and Evansville $2.3K/month. Source notes: /workspace/lease-research/lease-research.md."
              ],
              "type": "card"
            }
          ]
        }
      ],
      "navTitle": "Footnotes"
    },
    {
      "id": "scan",
      "number": "7",
      "title": "Personal-content scan",
      "type": "scan",
      "navTitle": "Content scan"
    },
    {
      "id": "iplog",
      "number": "8",
      "title": "Creative IP Log",
      "navTitle": "Creative IP Log",
      "type": "iplog"
    },
    {
      "_comment": "9. BREAKOUT ROADMAP: internal planning concept (owner, voice, Dec 9, 2026, 5:38 PM CT). Not offered in the franchise disclosure.",
      "id": "breakout-roadmap",
      "number": "9",
      "title": "Breakout Roadmap",
      "type": "blocks",
      "navTitle": "Breakout Roadmap",
      "blocks": [
        {
          "type": "cards",
          "id": "9-breakout-roadmap-cards",
          "items": [
            {
              "id": "i101",
              "label": "Internal Planning Concept: Not Offered in the Franchise Disclosure",
              "pill": "Planning concept",
              "notes": [
                "The Breakout Roadmap is an internal planning concept. It is not a commitment and is not part of the franchise offering."
              ],
              "source": "Owner (voice, Dec 9, 2026, 5:38 PM CT)",
              "type": "card"
            },
            {
              "id": "i102",
              "label": "Other Sports Beyond Hockey and Basketball",
              "notes": [
                "The Golden Guild Franchise Group LLC stays open to adding other sports beyond hockey and basketball."
              ],
              "type": "card"
            },
            {
              "id": "i103",
              "label": "Post-Year-Two Add-On, Targeting Year Three: Indoor Golf and Indoor Soccer",
              "fields": [
                {
                  "k": "Timing",
                  "v": "Post-year-two add-on, targeting year three."
                },
                {
                  "k": "Why",
                  "v": "Mall facility utilization, with several arenas across the large concourse areas in multiple buildings of one mall complex."
                }
              ],
              "type": "card"
            },
            {
              "id": "i104",
              "label": "Golf Format: Mini-Arenas Seating 500 to 1,000",
              "fields": [
                {
                  "k": "Build",
                  "v": "Mini-arenas seating 500 to 1,000, built as a retrofit or add-on in existing space, with greens and sand traps."
                },
                {
                  "k": "Surface",
                  "v": "Artificial turf brought in and laid down like basketball courts."
                },
                {
                  "k": "Screen",
                  "v": "A big screen showing an overhead view, like TGL but smaller."
                }
              ],
              "type": "card"
            },
            {
              "id": "i105",
              "label": "Long-Term Use: Ongoing Local Rec Leagues",
              "notes": [
                "Long-term use: ongoing local rec leagues."
              ],
              "type": "card"
            },
            {
              "id": "i106",
              "label": "Arena Football: Later Add-On Sport",
              "pill": "Internal planning concept",
              "notes": [
                "Arena football as a later add-on sport."
              ],
              "type": "card"
            },
            {
              "id": "i107",
              "label": "Olympic-Style Winter and Summer Games League Concept",
              "pill": "Internal planning concept",
              "notes": [
                "Main model: use existing Olympic-style training facilities (rowing venues, mountain sports, ice sports and so on) for a two-week jamboree that covers nearly all the Winter Olympic sports in one location, then pack up and leave.",
                "The same model applies to Summer sports and to lesser-known sports, grouped Olympiad-style.",
                "Goal: to gauge which sports fans want launched next.",
                "Example only: Utah is an illustrative example only, because it has hosted the Winter Olympics (Salt Lake City hosted in 2002 and is set to host again in 2034). Utah is not the intended host.",
                "Minor variant: regional pods, or one deployment per quarter.",
                "Internal note: \"Olympic\" and \"Olympic Games\" are protected names under US law (the Ted Stevens Act, enforced by the USOPC). So \"Winter Games\" and \"Summer Games\" (\"Winter and Summer Games league\") are working names only and need a trademark review before any outside use."
              ],
              "type": "card"
            }
          ]
        }
      ]
    }
  ],
  /* ===== 1. ORGANIZATION TREE: root node, its children, cross-entity support ===== */
  "org": {
    "root": {
      "id": "holdings",
      "title": "Golden Guild Holdings LLC",
      "tag": "Wyoming LLC · being formed · S-corp election planned",
      "body": "Top-level holding company. Stays passive: no staff, no operations. Holds the Golden Guild brand marks and licenses them down (documented default).",
      "note": "Manager (sole manager, never CEO); sole member per owner, Dec 9. Also the Authorized League Officer, a separate League role. His identity stays out of formation documents, the franchise disclosure and marketing beyond what the law requires.",
      "children": [
        {
          "id": "league",
          "title": "Golden Guild Franchise Group LLC",
          "tag": "League operating company = the franchisor · planned",
          "body": "One franchisor for hockey and basketball, which launch together. Sells the dual-sport package (primary product), plus hockey-only and basketball-only packages.",
          "children": [
            {
              "id": "league-rel",
              "title": "League relationship",
              "body": "Teams are guests of the League. League admins hold overriding authority and can override any action; escalations go to the owner."
            },
            {
              "id": "partners",
              "title": "Market partners and franchisees",
              "tag": "Local teams · dual-sport, hockey-only or basketball-only",
              "body": "Each partner buys a package, opens its market and runs its team. The AI Market Concierge guides onboarding and logs progress for League oversight.",
              "functions": [
                {
                  "name": "Onboarding",
                  "detail": "Step-by-step setup"
                },
                {
                  "name": "Operations",
                  "detail": "Scheduling, staffing, venues"
                },
                {
                  "name": "Sales and marketing",
                  "detail": "Local campaigns, sponsors, leads"
                },
                {
                  "name": "Fan engagement",
                  "detail": "Fan GM Pass, Rookie Stars, tokens",
                  "parked": {
                    "tag": "Future Feature / Tabled",
                    "title": "Gamified attendance",
                    "body": "Builds in the background with zero impact on active build timelines or schedules.",
                    "path": "Ideas: docs/parked/gamified-attendance-ideas.md"
                  }
                },
                {
                  "name": "Content",
                  "detail": "Assets, social posting, rights checks"
                },
                {
                  "name": "Team-to-league development",
                  "detail": "Pathway from team to League"
                }
              ]
            }
          ]
        },
        {
          "id": "tech",
          "title": "Golden Guild Technologies Group LLC",
          "tag": "Operating company · planned · own staff",
          "body": "Sister of the franchisor, not its parent. Houses the technology and commercial companies below and gives no guarantee to franchisees.",
          "children": [
            {
              "id": "crm",
              "title": "Guild Master CRM LLC",
              "tag": "Planned · not formed yet",
              "body": "Owns the Guild Master CRM software and its mark. Invoices CRM customers and is the internal system that runs onboarding, scheduling, content and fan engagement."
            },
            {
              "id": "evolv",
              "title": "Evolv ISO company",
              "tag": "Planned · not formed yet",
              "body": "Evolv matters handled personally by the owner."
            },
            {
              "id": "apparel",
              "title": "Apparel and merchandise company",
              "tag": "Planned · not formed yet",
              "body": "Handles Golden Guild apparel and merchandise."
            },
            {
              "id": "events",
              "title": "League events company",
              "tag": "Documented default · owner may override",
              "body": "Runs League-level events under a services agreement, keeping event risk out of the franchisor.",
              "dashed": true
            },
            {
              "id": "other",
              "title": "Other companies",
              "tag": "Placeholder · to be named",
              "dashed": true
            }
          ]
        }
      ]
    },
    "supportTitle": "Cross-entity support: serves every entity above",
    "support": [
      {
        "id": "marques",
        "title": "Marques Houtman",
        "tag": "Urban International Media Group · uimg.biz · 1099 solopreneur vendor",
        "body": "Subcontracted per entity under Golden Guild Holdings LLC. Pay mix depends on the project; NDAs only. His company, Urban International Media Group (uimg.biz), is an associated company of the Golden Guild organization, not a Golden Guild subsidiary.",
        "note": "Per owner, Dec 9 (the per-entity framing)."
      },
      {
        "id": "tm-attorney",
        "title": "Trademark attorney",
        "tag": "Per due diligence",
        "body": "Routes all trademark work. The three filings (hockey, basketball, umbrella mark) are held until the companies are registered; marks are reserved now."
      },
      {
        "id": "counsel",
        "title": "Franchise counsel · Securities counsel · Accountant/CPA",
        "tag": "Per due diligence",
        "body": "Business-in-a-box slots for licensed sign-off. They stay open until a person is named."
      },
      {
        "id": "ai-legal",
        "title": "AI Legal · AI Franchise Counsel · AI Securities Counsel · AI CPA",
        "tag": "AI stand-in, not licensed",
        "body": "Internal support that drafts pre-reviews only. Never a sign-off."
      }
    ],
    "supportNote": "Other role slots in the register: corporate counsel, auditor, Massachusetts employment counsel, privacy counsel, registered agent, second payment approver. Every company except Holdings is unformed, and nothing is signed in a company's name before it exists.",
    "reviewPanel": {
      "id": "review-panel-open-seats",
      "title": "Review panel: open seats",
      "notice": "Taps save on this device. Say your choice to Iris to make it official on the panel.",
      "storageKey": "gg-review-panel-seats",
      "removedTitle": "Removed from consideration",
      "filled": [
        {
          "id": "marketing",
          "name": "Marketing (seat 41)",
          "covers": "Brand, campaign and audience strategy.",
          "badge": "Filled"
        }
      ],
      "seats": [
        {
          "id": "sponsorship",
          "name": "Sponsorship sales and partnerships",
          "covers": "Sponsor pricing, packaging and renewals.",
          "status": "open"
        },
        {
          "id": "concessions",
          "name": "Concessions, food and beverage, hospitality",
          "covers": "Concession splits, suites, F&B margins.",
          "status": "open"
        },
        {
          "id": "merchandise",
          "name": "Merchandise and brand licensing",
          "covers": "Merch margin, licensing, fan retail.",
          "status": "open"
        },
        {
          "id": "media-rights",
          "name": "Media rights, broadcast and streaming",
          "covers": "Streaming, broadcast, rights packaging.",
          "status": "open"
        },
        {
          "id": "insurance",
          "name": "Insurance and risk",
          "covers": "Venue, event, participant and kit coverage, plus claims.",
          "status": "open"
        },
        {
          "id": "municipal",
          "name": "Government and municipal relations, permits",
          "covers": "City approvals, fire marshal, permits.",
          "badge": "Per due diligence",
          "status": "open"
        },
        {
          "id": "player-development",
          "name": "Player development, scouting and registration",
          "covers": "Registration pipeline, rookie development, officials.",
          "status": "open"
        },
        {
          "id": "crew-staffing",
          "name": "HR, labor and crew staffing",
          "covers": "Game-night crew, volunteer versus employee rules, training.",
          "status": "open"
        },
        {
          "id": "youth-programs",
          "name": "Community and youth programs",
          "covers": "Youth leagues, schools, community partners.",
          "status": "open"
        },
        {
          "id": "arena-development",
          "name": "Arena development",
          "covers": "Arena-developer expertise for arena builds and retrofits.",
          "status": "open"
        },
        {
          "id": "equipment-lending",
          "name": "Equipment lending",
          "covers": "Equipment-lender expertise for equipment and kit lending and financing.",
          "status": "open"
        }
      ]
    },
  },
  /* ===== 3. TIMELINE: main nodes in roadmap order, plus the parked gamification side branch ===== */
  "timeline": {
    "caption": "Main timeline from today, Dec 9, 2026. Nodes run in roadmap order, not by date; the CRM milestones carry the only dated targets on file. Tap a node to open its details.",
    "nodes": [
      {
        "id": "now",
        "kind": "now",
        "track": "Today",
        "name": "You are here",
        "date": "Dec 9, 2026",
        "status": "Current position",
        "notes": [
          "Starting point of this timeline. No roadmap milestone is recorded as completed before today, so nothing sits behind this marker."
        ]
      },
      {
        "id": "poc-funding",
        "kind": "done",
        "track": "Funding package",
        "name": "Portable Arena Proof-of-Concept Funding Package",
        "date": "Dec 10, 2026",
        "status": "Complete",
        "notes": [
          "Complete as of Dec 10, 2026.",
          "Per-sale soft load $105,000. Year one $1.41M. $5M payback 4.3 years.",
          "Current margins: Basic 34.13% single / 35.08% dual; Standard 34.00%; Standard no-battery option 37.00%; Luxury 34.39%."
        ],
        "link": { "label": "Open the funding Page", "url": "https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/cef504fc-9d6f-4b08-9a40-afd1eb718a75" }
      },
      {
        "id": "arena-t1",
        "kind": "future",
        "track": "Arena study",
        "name": "Arena Study · Tier 1 Track",
        "date": "Target date TBD",
        "status": "Tier 1 GO on existing facilities",
        "notes": [
          "Tier 1: existing facilities meeting the 1,000-seat minimum for both rink and court. 138 pass (107 scored; 751 pending).",
          "Study revised Dec 9, 2026 (revision date, not a target).",
          "Tier 1 reference cost and timeline: Per due diligence."
        ]
      },
      {
        "id": "arena-t2",
        "kind": "future",
        "track": "Arena study",
        "name": "Arena Study · Tier 2 Track",
        "date": "Target date TBD",
        "status": "Tier 2 no-go for launch now",
        "notes": [
          "Conditional go on a watchlist for compact conversions. No mall candidates on file in the main screen.",
          "Tier 2 Retrofit: $8–9.25M (cap $10M, aim <$10M). Modular Baseline: $12–15M (not required for entry).",
          "Cost tracks: Modular Arena Build Baseline — $12M Starting Point to $15M Range (not required for entry); Facilities Lease Range — $6,000–$11,000/month (SPHL and single-A pro clubs benchmark; college arena and civic coliseum comparables). Leasing is a valid entry path alongside building.",
          "Missing: modular timeline. Per-mall conversion costs: Per due diligence."
        ]
      },
      {
        "id": "under",
        "kind": "future",
        "track": "Arena study",
        "name": "Under-Threshold Mall Sub-Study",
        "date": "Target date TBD",
        "status": "39 markets; 0 pass all Tier 2 gates; 39 pending",
        "notes": [
          "39 qualifying vacant-mall markets (19 qualifying, 17 caution, 3 dying).",
          "Mall condition rating / site inspection: Per due diligence."
        ]
      },
      {
        "id": "bball",
        "kind": "future",
        "track": "Market tracks",
        "name": "Basketball-Only Track",
        "date": "Target date TBD",
        "status": "310 candidates; 283 exclusively basketball-only",
        "notes": [
          "Separate track that does not change the dual-sport Tier 1 gate. Owner refinement Dec 9, 1:56 PM CT (decision date, not a target).",
          "Build-out cost and timeline: Per due diligence."
        ]
      },
      {
        "id": "casino",
        "kind": "future",
        "track": "Market tracks",
        "name": "Casino Venue Categorization",
        "date": "Target date TBD",
        "status": "Both-facilities toggle pending",
        "notes": [
          "Both-facilities toggle is off and not applied; owner decision pending. Owner instructions Dec 9, 1:55 and 1:56 PM CT."
        ]
      },
      {
        "id": "entity",
        "kind": "future",
        "track": "Company",
        "name": "Entity Formation",
        "date": "Target date TBD",
        "status": "In stages",
        "notes": [
          "Holdings and the League franchisor first, the rest when they start work (Q5a). Holdings' Wyoming registration in progress; every other company unformed.",
          "Entities the franchise disclosure names must exist before it issues. Nothing is signed in a company's name before it exists."
        ]
      },
      {
        "id": "tm",
        "kind": "future",
        "track": "Company",
        "name": "Trademark Filings (Three-Filing Hold)",
        "date": "Filing date TBD",
        "status": "All three filings held",
        "notes": [
          "All three filings (hockey, basketball, umbrella mark) held until all companies are registered and the documentation is prepared. Marks reserved now through internal clearance and docketing only. Attorney: Per due diligence. Hold decided Dec 9, 11:56 AM CT.",
          "Guild Master CRM name: licensed trademark attorney clearance before the Apr 5, 2027 production launch (release gate RG-1)."
        ]
      },
      {
        "id": "fees",
        "kind": "future",
        "track": "Franchise",
        "name": "Dual-Sport Fee Rollout",
        "date": "Target date TBD",
        "status": "Fee terms decided (DR-1)",
        "notes": [
          "DR-1 (Dec 9, 12:03 PM CT): dual-sport royalty stays at 5% of gross revenue; dual-sport yearly license fee $22,500 per franchise per season from season 2, no stacking by default.",
          "Billing engine only; never in sales material or user-facing UI until franchise counsel clears it."
        ]
      },
      {
        "id": "onb",
        "kind": "future",
        "track": "Franchise",
        "name": "Onboarding",
        "date": "Target date TBD",
        "status": "Step-by-step setup via the AI Market Concierge",
        "notes": [
          "The AI Market Concierge guides onboarding and logs progress for League oversight."
        ]
      },
      {
        "id": "g1",
        "kind": "future",
        "track": "CRM",
        "name": "CRM · G1 Foundation Gate",
        "date": "Jan 4–10, 2027",
        "status": "Not started",
        "notes": [
          "CRM build (Guild Master CRM): planned; milestones marked not started. Week W4."
        ]
      },
      {
        "id": "beta",
        "kind": "future",
        "track": "CRM",
        "name": "CRM · Beta",
        "date": "Feb 1–7, 2027",
        "status": "Not started",
        "notes": [
          "Week W8. Integration week W12: Mar 1–7, 2027."
        ]
      },
      {
        "id": "freeze",
        "kind": "future",
        "track": "CRM",
        "name": "CRM · Feature Freeze",
        "date": "Mar 8–21, 2027",
        "status": "Not started",
        "notes": [
          "Weeks W13–14. Readiness review W15: Mar 22–28, 2027."
        ]
      },
      {
        "id": "prod",
        "kind": "future",
        "track": "CRM",
        "name": "CRM · Production Release",
        "date": "Mar 29–Apr 4, 2027",
        "status": "Not started",
        "notes": [
          "Week W16."
        ]
      },
      {
        "id": "done",
        "kind": "future",
        "track": "CRM",
        "name": "CRM · Done",
        "date": "Apr 5, 2027",
        "status": "Owner's enterprise-done date",
        "notes": [
          "Mon Apr 5, 2027, single sign-on included. SOC 2 report after Apr 5, no date set."
        ]
      }
    ],
    "branch": {
      "id": "gam",
      "name": "Gamified Attendance",
      "label": "Parked: future feature, zero timeline impact",
      "notes": [
        "Tabled as a future feature (owner, Dec 9, 3:08 PM CT). Parked background item. No date on file for revisiting.",
        "Builds in the background with zero impact on active build timelines or schedules."
      ]
    }
  },
  /* ===== 7. PERSONAL-CONTENT SCAN: neutral counts by classification only ===== */
  "scan": {
    "caption": "Results of the personal-content scan, shown as counts by classification only.",
    "rows": [
      {
        "id": "kb",
        "classification": "Keep business",
        "count": 7
      },
      {
        "id": "kw",
        "classification": "Keep Wyoming anonymity",
        "count": 4
      },
      {
        "id": "kl",
        "classification": "Keep legally required",
        "count": 2
      },
      {
        "id": "rd",
        "classification": "Redact",
        "count": 2
      },
      {
        "id": "rm",
        "classification": "Remove",
        "count": 0
      },
      {
        "id": "ar",
        "classification": "Archive",
        "count": 0
      }
    ],
    "redactions": [
      "Redaction 1: a personal-category item excluded from the company report.",
      "Redaction 2: a personal-category item excluded from the company report."
    ]
  },
  "ipLogSource": "/workspace/creative-ip-log/creative-ip-log.json",
  /* Creative IP Log: entries come from /workspace/creative-ip-log/creative-ip-log.json
     (the source of truth, kept by another worker). Run scripts/sync-iplog.py to refresh
     this array, or edit it here directly if that file is not available.
     Fields: id, assetName, category, createdDate, creator, description, location,
     status (active / parked / retired), notes. */
  "ipLog": [
    {
      "id": "CIP-001",
      "assetName": "Golden Guild Prospect List Page",
      "category": "dashboard",
      "createdDate": "Dec 7, 2026, 7:36 PM CT",
      "creator": "Other Golden Guild bot: Lead Gen",
      "description": "Interactive prospect list Page with a priority shortlist, intent signals, market snapshots and prospect detail.",
      "location": "https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/2d9f88b7-0b5c-45fc-87dc-a799b843b737",
      "status": "active",
      "notes": "Earliest Page in the Library. Page contributor id 1186274f maps to Lead Gen (efficiency-monitor/SPEC.md)."
    },
    {
      "id": "CIP-002",
      "assetName": "Fan-engagement suite concepts (Fan GM, Fan GM Pass, tokens, Rookie Stars, youth pathway, sponsorship membership packages)",
      "category": "concept",
      "createdDate": "On or before Dec 7, 2026, 7:37 PM CT (approx)",
      "creator": "Unverified",
      "description": "Product concepts for fan engagement, carried into the CRM architecture as the \"suite concepts\".",
      "location": "/workspace/gg-repo/docs/ARCHITECTURE.md (opening note, goals G6)",
      "status": "active",
      "notes": "The first repo commit (d603d65, Dec 7, 7:37 PM CT) calls them \"existing suite concepts\", so they predate the repo. Originator not recorded in files."
    },
    {
      "id": "CIP-003",
      "assetName": "CRM architecture diagram set (Mermaid)",
      "category": "design",
      "createdDate": "Dec 7, 2026, 7:37 PM CT",
      "creator": "Other Golden Guild bot: Golden Guild CRM Builder",
      "description": "Set of Mermaid flowcharts, sequence, state and entity-relationship diagrams illustrating the CRM architecture.",
      "location": "/workspace/gg-repo/docs/ARCHITECTURE.md (29 ```mermaid blocks; first in git commit d603d65)",
      "status": "active",
      "notes": "Technical design visuals. Diagram count grew across later commits."
    },
    {
      "id": "CIP-004",
      "assetName": "CRM plan Page: Foundation Architecture v0.8 (early version)",
      "category": "webpage",
      "createdDate": "Dec 7, 2026 (Page created 8:22 PM CT; v0.8 snapshot saved 10:52 PM CT)",
      "creator": "Other Golden Guild bot: Golden Guild CRM Builder",
      "description": "Early version of the CRM plan Page, titled \"Foundation Architecture v0.8 (Sales Playbook updated: audience segments and drips)\", with timeline and Gantt views.",
      "location": "Same Page as the Plan v1.0 Page: https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/f53b65fe-8e56-4277-8d9e-df4b7a8a3492; snapshot /tmp/v09/canvas_v08.txt",
      "status": "superseded",
      "notes": "Superseded by v0.9 and then Plan v1.0. The /tmp snapshot is temporary scratch and may be cleared."
    },
    {
      "id": "CIP-005",
      "assetName": "AI Sales Agent objection-handling library and negotiation copy",
      "category": "copy",
      "createdDate": "Dec 7, 2026, 10:12 PM CT",
      "creator": "Other Golden Guild bot: Golden Guild CRM Builder",
      "description": "Sales copy library: objection themes with approved responses and follow-up questions for the AI Sales Agent.",
      "location": "/workspace/gg-repo/docs/sales/OBJECTION_LIBRARY.md; dataset /workspace/gg-repo/data/sales/negotiation_dataset.jsonl (git commit 9024f1b)",
      "status": "active",
      "notes": "Updated Dec 8, 9:35 AM CT with the 40-expert panel insights. Proposed PR-cleanup copies exist in /workspace/pr-cleanup/gg-repo/ (not applied to the originals)."
    },
    {
      "id": "CIP-006",
      "assetName": "Sales playbook dataset v2 (combined expert panel results)",
      "category": "copy",
      "createdDate": "Dec 7, 2026, 10:36 PM CT",
      "creator": "Other Golden Guild bot: Golden Guild CRM Builder",
      "description": "Version 2 of the sales playbook copy dataset, combining expert panel results and capital-type routing.",
      "location": "/workspace/gg-repo/data/sales/ (git commit 490cf1a)",
      "status": "active",
      "notes": "Working copies of the earlier dataset: /workspace/sales-v09/."
    },
    {
      "id": "CIP-007",
      "assetName": "Audience segments and segment-specific drip campaign copy",
      "category": "marketing",
      "createdDate": "Dec 7, 2026, 10:43 PM CT",
      "creator": "Other Golden Guild bot: Golden Guild CRM Builder",
      "description": "Six audience segments with proposed drip sequences, an onboarding message template and a sponsor-conversation opener.",
      "location": "/workspace/gg-repo/docs/sales/AUDIENCE_SEGMENTS.md (git commit d84826b)",
      "status": "active",
      "notes": "Drip sequences are marked PROPOSALS. The file records the six segments as owner-approved. Proposed PR-cleanup copy exists in /workspace/pr-cleanup/gg-repo/docs/sales/."
    },
    {
      "id": "CIP-008",
      "assetName": "CRM plan Page: Foundation Architecture v0.9 three-lane plan (early version)",
      "category": "webpage",
      "createdDate": "Dec 7, 2026, 10:55 PM CT (approx)",
      "creator": "Other Golden Guild bot: Golden Guild CRM Builder",
      "description": "Second early version of the CRM plan Page: three-lane parallel build plan with lane timeline and three-lane Gantt.",
      "location": "Same Page as the Plan v1.0 Page: https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/f53b65fe-8e56-4277-8d9e-df4b7a8a3492; snapshot /tmp/v09/canvas_v09.txt; source doc /workspace/gg-repo/analysis/capacity-v1/ROADMAP_v0.9_effort_source.md",
      "status": "superseded",
      "notes": "ARCHITECTURE.md marks the v0.9 timeline, Gantt and sprint map as superseded. The parking Page (later entry) uses this v0.9 source for its what-if analysis."
    },
    {
      "id": "CIP-009",
      "assetName": "AI Market Concierge concept (M1.C) for market partners",
      "category": "concept",
      "createdDate": "Dec 7, 2026, 10:56 PM CT",
      "creator": "Other Golden Guild bot: Golden Guild CRM Builder",
      "description": "Concept for an AI concierge that acts for market partners: narrow-only rights, League-gated actions, onboarding gates and audit.",
      "location": "/workspace/gg-repo (git commit 0f67bee); drafts /workspace/concierge/",
      "status": "active",
      "notes": "Commit message: \"M1.C AI Market Concierge integration (after core permissions layer §7.3; Foundation, Core lane)\"."
    },
    {
      "id": "CIP-010",
      "assetName": "Core positioning statement (owner-approved standing messaging)",
      "category": "copy",
      "createdDate": "Dec 7, 2026, 10:59 PM CT",
      "creator": "Owner",
      "description": "The owner-approved lead-framing statement used in outreach, onboarding and sponsor conversations, with per-audience adaptations (theme T0).",
      "location": "/workspace/gg-repo/docs/sales/OBJECTION_LIBRARY.md (Core positioning section); /workspace/positioning/core_section.md; /workspace/positioning/t0_theme.md (git commit 9868557)",
      "status": "active",
      "notes": "Marked owner-approved, verbatim, Dec 7, 2026. Proposed PR-cleanup copies exist in /workspace/pr-cleanup/positioning/."
    },
    {
      "id": "CIP-011",
      "assetName": "CRM plan Page: Plan v1.0 (12 lanes, beta W8, production W16, multi-use W24)",
      "category": "webpage",
      "createdDate": "Dec 7, 2026, about 11:25 PM CT (approx); the Page itself was created 8:22 PM CT as an earlier version",
      "creator": "Other Golden Guild bot: Golden Guild CRM Builder",
      "description": "Current CRM plan Page: 12 lanes, module map, timeline and Gantt, simulation, team and lanes; keeps a \"v0.9 timeline (superseded)\" section.",
      "location": "https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/f53b65fe-8e56-4277-8d9e-df4b7a8a3492",
      "status": "active",
      "notes": "Page contributor id 00c431f2 maps to CRM Builder (efficiency-monitor/SPEC.md)."
    },
    {
      "id": "CIP-013",
      "assetName": "Golden Guild 40-Person Panel Review Page (Dec 8, 2026)",
      "category": "dashboard",
      "createdDate": "Dec 8, 2026, 10:35 AM CT",
      "creator": "Other Golden Guild bot: Golden Guild Voice Assistant",
      "description": "Panel review Page: summary, results table, verdict distribution and mean score per item chart for the AI-simulated 40-person panel.",
      "location": "https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/836fdf5a-72d5-4e7c-8fca-5ceab196c8f4; source files /workspace/mom-approval-package/panel-results/",
      "status": "active",
      "notes": "AI-simulated panel, not real people. Retired-label tags added Dec 9, 3:41 PM CT (contributor AI Market Concierge). Backup before tagging: source.canvas.tsx.pre-retired-label.bak in the Page folder."
    },
    {
      "id": "CIP-014",
      "assetName": "Golden Guild 40-Person Rebuttal Panel (Run 2) Page (Dec 8, 2026)",
      "category": "dashboard",
      "createdDate": "Dec 8, 2026, 11:31 AM CT",
      "creator": "Other Golden Guild bot: Golden Guild Voice Assistant",
      "description": "Run 2 rebuttal panel Page: per-item results, biggest movers, still-flagged items and run 2 against run 1 mean scores.",
      "location": "https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/64540c69-b5d9-44d4-a9ab-f0457afd2f8f; source files /workspace/mom-approval-package/panel-rebuttal-run2/",
      "status": "active",
      "notes": "AI-simulated panel, not real people. Retired-label tags added Dec 9, 3:41 PM CT (contributor AI Market Concierge)."
    },
    {
      "id": "CIP-015",
      "assetName": "Strategic-hire agreement overview Page (DRAFT)",
      "category": "document-design",
      "createdDate": "Dec 8, 2026, 12:28 PM CT",
      "creator": "Other Golden Guild bot: Golden Guild Voice Assistant",
      "description": "Draft overview Page for a strategic-hire agreement: key terms, title options, domain matrix, allowed and banned phrases, risks.",
      "location": "https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/53b9fe16-5651-42f6-84bb-db3762550879",
      "status": "active",
      "notes": "Page contributor id 5fe80f87 maps to the Voice Assistant. This is a strategic-hire agreement draft."
    },
    {
      "id": "CIP-016",
      "assetName": "CRM portal frontend scaffold (portal screen stubs)",
      "category": "design",
      "createdDate": "Dec 8, 2026, 12:39–12:45 PM CT (approx)",
      "creator": "Other Golden Guild bot: Golden Guild CRM Builder",
      "description": "Early frontend scaffold for the CRM portals (people, venues, bookings, memberships) using placeholder module-stub screens.",
      "location": "/workspace/gg-repo apps/web/src/app/(portals)/ (lane/fe-portals)",
      "status": "active",
      "notes": "Placeholder screens only. No logo, brand image or CSS theme file exists in the repo or on the box."
    },
    {
      "id": "CIP-017",
      "assetName": "Golden Guild CRM competitive pricing analysis Page (AI pre-review)",
      "category": "dashboard",
      "createdDate": "Dec 8, 2026, 5:10 PM CT",
      "creator": "AI Market Concierge",
      "description": "Pricing comparison Page: competitor pricing, feature comparison and three pricing options for the CRM.",
      "location": "https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/ef594b71-c50c-4d12-baa9-2a2ae9dd82d4; sources /workspace/crm-pricing-analysis/",
      "status": "active",
      "notes": "AI pre-review."
    },
    {
      "id": "CIP-018",
      "assetName": "Golden Guild franchise fee schedule benchmarks Page (AI pre-review)",
      "category": "dashboard",
      "createdDate": "Dec 8, 2026, 5:28 PM CT",
      "creator": "AI Market Concierge",
      "description": "Benchmark Page comparing league franchise fees, with three proposed packages (Charter, Standard, Premier).",
      "location": "https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/42a60750-ac32-4e38-9d7c-550ac75ea219; sources /workspace/franchise-fee-analysis/",
      "status": "active",
      "notes": "AI pre-review. The current fee structure is the paired single-sport/dual-sport schedule shown in the company report."
    },
    {
      "id": "CIP-019",
      "assetName": "Expansion market screen workbook (tier scoring dashboard)",
      "category": "dashboard",
      "createdDate": "Dec 8, 2026, 10:51 PM CT (earliest backup)",
      "creator": "Unverified",
      "description": "Spreadsheet scoring and ranking expansion markets by tier (Tier 1 facility gate, Tier 2 mall retrofit, casino retrofit, basketball-only).",
      "location": "/workspace/xlsx/expansion-SWI2KV/golden-guild-expansion-screen.xlsx; earlier versions in backup-pre-* folders",
      "status": "active",
      "notes": "Seven backup folders hold earlier versions (Dec 8, 10:51 PM CT to Dec 9, 1:56 PM CT)."
    },
    {
      "id": "CIP-020",
      "assetName": "Golden Guild ticket dashboard Page",
      "category": "dashboard",
      "createdDate": "Dec 9, 2026, 10:13 AM CT",
      "creator": "AI Market Concierge",
      "description": "Live ticket dashboard Page: tickets by status and priority, next due dates, archive.",
      "location": "https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/8d004dc8-8043-4910-b067-3ac1570c4e86",
      "status": "active",
      "notes": "Earlier working copies: /workspace/ticket-dashboard/page_code.tsx (10:53 AM CT) and page_v2/page_v3.tsx (11:01–11:12 AM CT)."
    },
    {
      "id": "CIP-021",
      "assetName": "Ticket dashboard early iteration (working copy)",
      "category": "dashboard",
      "createdDate": "Dec 9, 2026, between 10:13 and 10:53 AM CT (approx; working copy saved 10:53 AM CT)",
      "creator": "AI Market Concierge",
      "description": "Earlier version of the ticket dashboard with fewer status labels (no Cleared, In progress or Open labels).",
      "location": "/workspace/ticket-dashboard/page_code.tsx",
      "status": "superseded",
      "notes": "Superseded by the live ticket dashboard Page."
    },
    {
      "id": "CIP-022",
      "assetName": "FDD readiness checklist by company Page",
      "category": "document-design",
      "createdDate": "Dec 9, 2026, 11:27 AM CT",
      "creator": "AI Market Concierge",
      "description": "Checklist Page tracking franchise disclosure readiness for each Golden Guild company.",
      "location": "https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/df888692-a93d-434b-a92e-833820b62f88",
      "status": "active",
      "notes": ""
    },
    {
      "id": "CIP-023",
      "assetName": "Mall-Revitalization Arena Study: Revised Dashboard Page",
      "category": "dashboard",
      "createdDate": "Dec 9, 2026, 12:44 PM CT",
      "creator": "AI Market Concierge",
      "description": "Dashboard Page for the mall-revitalization arena study: one pipeline with three tracks, scoring weights, go/no-go by tier, retrofit timeline and cost.",
      "location": "https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/66896551-1360-44e0-b169-c6109c62b389; study /workspace/mall-arena-study/",
      "status": "active",
      "notes": "An earlier study version is kept as /workspace/mall-arena-study/feasibility-study-v1-madison-superseded.md."
    },
    {
      "id": "CIP-024",
      "assetName": "Under-Threshold Sub-Study: Tier 2 Mall-Retrofit Markets Page",
      "category": "dashboard",
      "createdDate": "Dec 9, 2026, 1:02 PM CT",
      "creator": "AI Market Concierge",
      "description": "Sub-study Page for under-threshold Tier 2 mall-retrofit markets: three gates, modular baseline timeline and mall condition ratings.",
      "location": "https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/3a315806-b8cc-46ec-8331-c5daccf7baa7; workbook /workspace/mall-arena-study/under-threshold/",
      "status": "active",
      "notes": ""
    },
    {
      "id": "CIP-025",
      "assetName": "Gamified attendance model (workbook and 15-page PDF)",
      "category": "gamification",
      "createdDate": "Dec 9, 2026, 1:54 PM CT",
      "creator": "Unverified",
      "description": "Internal projection model for gamified attendance with closed-loop points: inputs, feasibility, monetization schedule, seat-uplift scenarios, benchmarks.",
      "location": "/workspace/gamified-attendance/golden-guild-gamified-attendance-model.xlsx; /workspace/gamified-attendance/images/golden-guild-gamified-attendance-model.pdf",
      "status": "parked",
      "notes": "Feature tabled as a future feature (owner, Dec 9, 3:08 PM CT). Marked AI pre-review in the model."
    },
    {
      "id": "CIP-026",
      "assetName": "Company structure and financial snapshot Page",
      "category": "webpage",
      "createdDate": "Dec 9, 2026, 3:03 PM CT",
      "creator": "AI Market Concierge",
      "description": "Interactive Page \"Golden Guild: company structure and financial snapshot\": organization tree, financial snapshot A–E, roadmap, market tracks, fee structure, footnotes.",
      "location": "https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/d97e7d0e-87d7-47a2-bbcb-6ced603569b3",
      "status": "active",
      "notes": "Working copies: /workspace/gg-page/canvas*.tsx. Section 3 now shows the futuristic timeline (updated 4:00 PM CT), matching the PDF and the GitHub-ready site."
    },
    {
      "id": "CIP-027",
      "assetName": "Organization tree visual",
      "category": "visual",
      "createdDate": "Dec 9, 2026, 3:03 PM CT (approx)",
      "creator": "AI Market Concierge",
      "description": "Top-to-bottom company structure tree: Holdings at top, League Franchisor and Technologies Group branches, cross-entity support row; expandable nodes in the interactive versions.",
      "location": "Section 1 of the report Page https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/d97e7d0e-87d7-47a2-bbcb-6ced603569b3; /workspace/gg-report-site/assets/data/report.js (org); generator /workspace/gg-page/org.py",
      "status": "active",
      "notes": "Expanded in the GitHub-ready site with Expand all / Collapse all."
    },
    {
      "id": "CIP-028",
      "assetName": "Financial snapshot design (cards, groups A–E, paired fee lines)",
      "category": "design",
      "createdDate": "Dec 9, 2026, 3:03 PM CT (approx)",
      "creator": "AI Market Concierge",
      "description": "Card-based financial snapshot with headline labels, groups A–E, and fees shown as paired single-sport and dual-sport lines with a package toggle.",
      "location": "Section 2 of the report Page and /workspace/gg-report-site/assets/data/report.js (financial)",
      "status": "active",
      "notes": "Two arena cost tracks are kept separate: Tier 2 Mall-Retrofit and Modular Arena Build Baseline."
    },
    {
      "id": "CIP-029",
      "assetName": "Gamified attendance parked idea collection",
      "category": "gamification",
      "createdDate": "Dec 9, 2026, 3:08 PM CT",
      "creator": "Unverified",
      "description": "Background collection of gamified-attendance ideas (closed-loop points, opt-in consent, minor protections, attendance drawings, team-versus, token economy, loyalty pricing).",
      "location": "/workspace/gg-repo/docs/parked/gamified-attendance-ideas.md",
      "status": "parked",
      "notes": "Tabled as a future feature by owner decision (voice, Dec 9, 3:08 PM CT). Not committed to git."
    },
    {
      "id": "CIP-030",
      "assetName": "Company structure report: early HTML and PDF layout (document-style)",
      "category": "document-design",
      "createdDate": "Dec 9, 2026, 3:24 PM CT",
      "creator": "AI Market Concierge",
      "description": "First document-style layout of the company structure, financial snapshot and roadmap report, before fee pairing, lease line, Table D and timeline changes.",
      "location": "/workspace/reports/gg-report.pre-relabel.html",
      "status": "superseded",
      "notes": "Later snapshots of the same lineage: gg-report.pre-lease.html (3:33 PM CT), gg-report.pre-tableD.html (3:36 PM CT), gg-report.pre-timeline.html (3:47 PM CT)."
    },
    {
      "id": "CIP-031",
      "assetName": "Phone-first visual design system for report Pages",
      "category": "design",
      "createdDate": "Dec 9, 2026 (owner directive 3:27 PM CT; CSS files 3:41–3:44 PM CT)",
      "creator": "AI Market Concierge",
      "description": "Mobile-first layout rules: 18px body and labels, nothing under 15px, high contrast, single column, headline-style labels; iPad inherits phone layout, MacBook widens at 1024px+.",
      "location": "/workspace/gg-report-site/assets/css/styles.css; /workspace/gg-page/ggcss.css",
      "status": "active",
      "notes": "Applies to visual cards and Pages; PDFs stay document-style."
    },
    {
      "id": "CIP-032",
      "assetName": "Parking analysis Page: CRM Build, Sub-Features That Could Be Parked",
      "category": "webpage",
      "createdDate": "Dec 9, 2026, 3:31 PM CT",
      "creator": "AI Market Concierge",
      "description": "What-if Page ranking CRM sub-features that could be parked: locked items, remaining candidates, best sets and revised verdict.",
      "location": "https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/ac0466f0-785f-407c-87b2-c37e843c2290; analysis /workspace/parking-analysis/",
      "status": "active",
      "notes": "Uses the superseded v0.9 roadmap as its effort source."
    },
    {
      "id": "CIP-033",
      "assetName": "GitHub-ready interactive report website (editable source folder)",
      "category": "webpage",
      "createdDate": "Dec 9, 2026, 3:41 PM CT",
      "creator": "AI Market Concierge",
      "description": "Standalone static website of the company structure, financial snapshot and timeline, driven by one editable data file (assets/data/report.js) for live collaborative edits.",
      "location": "/workspace/gg-report-site/ (index.html, assets/, scripts/)",
      "status": "active",
      "notes": "Owner format preference (voice, Dec 9, 3:42 PM CT): the interactive webpage is the working format. Not pushed or published. Includes a Creative IP Log section fed from this log."
    },
    {
      "id": "CIP-034",
      "assetName": "Futuristic visionary timeline",
      "category": "visual",
      "createdDate": "Dec 9, 2026, 3:42 PM CT",
      "creator": "AI Market Concierge",
      "description": "Vertical glowing timeline on a night-blue panel with a gold-to-cyan rail, \"You are here\" marker (Dec 9, 2026), tappable nodes and a dashed side branch for the parked gamified-attendance item.",
      "location": "Section 3 of /workspace/gg-report-site/ (timeline in assets/data/report.js); generator /workspace/gg-page/timeline.py; PDF pages 8–9 of /workspace/reports/golden-guild-company-structure-report.pdf",
      "status": "active",
      "notes": "Replaced the earlier \"3. Roadmap\" section."
    },
    {
      "id": "CIP-035",
      "assetName": "Timeline accent palette (gold, night blue, cyan)",
      "category": "brand",
      "createdDate": "Dec 9, 2026, 3:44 PM CT",
      "creator": "AI Market Concierge",
      "description": "Accent colors for the timeline: gold #c9a227, light gold #f2dc8a, night blue #0f1b2d/#172a44, cyan #5fd3e6.",
      "location": "/workspace/gg-report-site/assets/css/styles.css (theme tokens)",
      "status": "active",
      "notes": "The CSS notes that no formal Golden Guild brand guide was found on file, so these reuse the gold/ink colors already in the report. Initial branding attempt, not an approved brand guide."
    },
    {
      "id": "CIP-036",
      "assetName": "Self-contained interactive HTML snapshot",
      "category": "webpage",
      "createdDate": "Dec 9, 2026, 3:45 PM CT",
      "creator": "AI Market Concierge",
      "description": "Single-file copy of the interactive report website (data, styles and renderer inlined) for opening from disk or sharing as one file.",
      "location": "/workspace/reports/golden-guild-report-interactive.html; built by /workspace/gg-report-site/scripts/build-single.py",
      "status": "active",
      "notes": "Secondary to the editable source folder."
    },
    {
      "id": "CIP-037",
      "assetName": "Gamification \"Item / Detail\" table",
      "category": "gamification",
      "createdDate": "Dec 9, 2026, 3:46 PM CT (approx)",
      "creator": "AI Market Concierge",
      "description": "Table in section 5 of the report: mid-case projections plus the points, consent, minors, status and open-item terms from the parked ideas file.",
      "location": "/workspace/gg-report-site/assets/data/report.js (gamification block); /workspace/reports/gg-report.html",
      "status": "active",
      "notes": "Presents parked context; the gamified-attendance feature itself is tabled."
    },
    {
      "id": "CIP-038",
      "assetName": "Company structure, financial snapshot and timeline report (PDF)",
      "category": "document-design",
      "createdDate": "Dec 9, 2026, 3:48 PM CT",
      "creator": "AI Market Concierge",
      "description": "Document-style PDF export of the report (14 pages), including the organization tree and the dark timeline.",
      "location": "/workspace/reports/golden-guild-company-structure-report.pdf; source /workspace/reports/gg-report.html",
      "status": "active",
      "notes": "PDFs stay document-style (owner directive, 3:27 PM CT)."
    },
    {
      "id": "CIP-039",
      "assetName": "Breakout Roadmap section (interactive report)",
      "category": "concept",
      "createdDate": "Dec 9, 2026, ~5:38 PM CT",
      "creator": "Owner (concept) / Concierge (build)",
      "description": "New section 9 of the interactive company snapshot (items i101 to i107): an internal planning concept covering openness to sports beyond hockey and basketball, a post-year-two add-on targeting year three (indoor golf and indoor soccer, for mall facility utilization), a golf format of mini-arenas seating 500 to 1,000, long-term use by ongoing local rec leagues, arena football as a later add-on sport, and an Olympic-style Winter and Summer Games league concept. Its main model is a two-week single-site jamboree at existing Olympic-style training facilities (rowing venues, mountain sports, ice sports and so on) covering nearly all the Winter Olympic sports, then packing up and leaving; the same model applies to Summer sports and lesser-known sports, grouped Olympiad-style, to gauge which sports fans want launched next. Utah (Salt Lake City 2002 and 2034) is an illustrative example only, not the intended host; regional pods or quarterly deployments are a minor variant.",
      "location": "/workspace/gg-report-site/assets/data/report.js (section id breakout-roadmap); single-file /workspace/reports/golden-guild-report-interactive.html; Page https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/d97e7d0e-87d7-47a2-bbcb-6ced603569b3",
      "status": "active",
      "notes": "Internal planning concept, not offered in the franchise disclosure. No revenue projections or costs on file. Not in the PDF. Arena football and the Olympic-style Winter and Summer Games league concept (owner, ~5:40 PM CT; item 6 revised ~5:42 PM CT) are folded into this one entry for the section. \"Olympic\" and \"Olympic Games\" are protected names under US law (the Ted Stevens Act, enforced by the USOPC), so \"Winter Games\" and \"Summer Games\" are working names only and need a trademark review before any outside use. Related: CIP-040 (Portable Modular Outdoor Arena concept, Winter Classic model)."
    },
    {
      "id": "CIP-040",
      "assetName": "Portable Modular Outdoor Arena concept (Winter Classic model)",
      "category": "concept",
      "createdDate": "Dec 9, 2026, ~6:11 PM CT (owner additions ~6:14, ~6:15, ~6:26 PM CT; owner request ~6:27 PM CT)",
      "creator": "Owner",
      "description": "A portable modular outdoor arena modeled on the NHL Winter Classic: existing public venues (high school football and baseball stadiums, softball fields, soccer fields with bleachers and chain-link fencing) converted temporarily into arena-like facilities with a temporary ice sheet on the field, portable modular locker-room buildings, concession tents, overhangs over the seating and foam or skip-panel side walls for a finished look, and a custom built-in anchoring system so two people can wheel or carry, place and anchor each piece; it breaks down fully so the venue goes back to its original use and redeploys identically for every game. Owner additions (6:14 PM CT): the full kit as a fourth entry path for franchisees with no location or build budget, using public park or high school facilities to keep the lease low (kept separate from Tier 2 Mall-Retrofit, Modular Baseline and Leasing); stadium-style modular seating and Lego-style interlocking wall panels for a walled-in, climate-controlled temporary arena; air generators and mechanicals in walled trailer enclosures with a small roof and city- or park-styled advertising, for an enclosed, heated outdoor game; an optional portable cover for open-sky or enclosed play; and one-day setup and one-day breakdown. Owner addition (6:15 PM CT): wall spec of foam skip panels in lightweight concrete or polyurethane, painted like exterior concrete accent pieces, held by interlocking cross pieces, able to go up fast or stay up while still counting as temporary. Owner additions (6:26 PM CT): long-term placement of the modular structure for the full 5–20 year lease term (the study finds time in service, not anchoring, decides temporary status under IBC 3103.1, so a long stay is permitted as a permanent relocatable modular building); permanent ice under the shell with heated locker-room tunnels, a semi-permanent outdoor-covered rink mode; and a parking-lot site option using a rented adjacent lot on game nights with app-based payment and entry (a CRM build item to scope, not in the franchise disclosure). Owner request (6:27 PM CT): a study section, \"How Long Can It Stay Installed?\", on portable real-ice and synthetic surfaces and boards left in place from 3 days to 10 years. Owner request (6:27 PM CT, lifecycle): a study section, \"Lifecycle and Replacement Cost Model\", comparing a portable surface plus boards (synthetic replaced every 5 years or every year; real ice with a permanent chiller plant) with the low end of the Modular Baseline track ($12M over 12 years, $1M a year), surface and boards only. Owner change and clarification (6:28–6:29 PM CT): synthetic ice is approved for League play under the League's own authority; any USA Hockey or international federation affiliation is optional branding, not a requirement. Owner statement (6:29 PM CT, second): the facility is not intended to attract NHL or Olympic organization use at all, not even as a practice facility; it is built only for Golden Guild League play. Owner design reference (6:35 PM CT): a bare-bones spring training ballpark look, with stadium seating and concessions outside in tents, booths and food trucks for a carnival or state-fair feel; owner's stated wall spec of aircrete (foamed lightweight concrete) panels with lightweight mesh rebar such as fiberglass or basalt mesh, with the earlier foam option kept as an alternative; a replacement word for \"arena\" is tabled, and \"arena\" stays in use for now. Owner principle (6:36 PM CT), study section \"Fan Engagement and Sponsor Activation\": JetBlue Park (Fenway South) as a named design reference for a polished but bare-bones spring training feel with carnival-type games and concessions in tents, booths and food trucks; vendor and sponsor time should feel like real social time, never a sales line; shared-activity games at sponsor booths, no badge-scanning or pressure tactics, and opt-in consent for any follow-up. Owner design mode (6:37 PM CT), study section \"Winter-Market Design Mode\": a season-long winter-wonderland mode for cold-weather markets with controlled-environment areas from non-flammable aircrete paneling, temporary curved panel windshields (wind design and ballast needed), bonfire areas outside the structures at fire-code distances (IFC 307: bonfires 50 ft, recreational fires 25 ft, portable outdoor fireplaces 15 ft; 20 ft from tents), and an indoor-outdoor hybrid layout; Great Wolf Lodge is inspiration only and not for outward marketing. Owner request and design (6:40 PM CT): a \"Contained fire pits vs bonfires\" clearance table (manufactured portable fire pits 15 ft per IFC 307.4.3, recreational fires 25 ft, bonfires 50 ft, 20 ft from public tents) and a \"Fire-Pit Lounge\" subsection with small contained fire-pit circles and seating, a hot cocoa stand, a cocktail and mocktail bar (liquor or event permit, age checks) and portable corner heaters. Owner designs (6:42–6:43 PM CT): a \"Seating-Area Design\" subsection with trailer-delivered boxed temporary seating modules, changeable vendor signage on opaque walls, outdoor LED lighting, attachable roof covers closing the seating on three sides with a short front wall, stair paths, and temporary foam enclosure walls anchored to the seating; and a mobile \"Cigar Lounge\" element (cigar stand and humidor in a truck, van or trailer) in the Fire-Pit Lounge, with 21+ tobacco sales, mobile-vendor licensing, no free samples, smoke-free rules and youth separation noted. Owner designs (6:44 PM CT): cigars rolled and sold from the back of the mobile unit with no permanent fixture (on-site rolling may make the operator a tobacco manufacturer; licensed vendor partner is the default); concessions replaced entirely by local vendor food trucks; temporary plexiglass across the full front of the three-walled seating building; and a Coliseum-style layout with two facing seating boxes along the long sides of the field joined by an archway entry, scaled to hockey and basketball (design reference only).",
      "location": "/workspace/creative-ip-log/; feasibility study Page https://cursor.com/canvas/store-d21891d7-e9f9-4c3e-84a4-527a383a039f/8b128911-81d0-4f62-8e57-67f26025f6bb",
      "status": "active",
      "notes": "Internal planning concept, not offered in the franchise disclosure; no revenue projected. Study verdict: conditional go as a residency and showcase track, not a per-game real-ice rebuild; one-day setup works for the shell and synthetic ice only; walls left up 180 days or more fall outside IBC 3103.1 temporary rules (2024 IBC allows up to 1 year with approval); foam walls need IBC 2603 fire ratings or a thermal barrier. Related: CIP-039 (Breakout Roadmap)."
    }
  ]
};
