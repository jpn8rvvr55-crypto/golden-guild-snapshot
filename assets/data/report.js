/* Golden Guild report content. Loaded as a plain script so it works from file:// (no fetch).
   Edit one figure or label here; the page re-renders from this file. See README 'How to edit'. */
window.GG_REPORT = {
  "_comment": "Golden Guild interactive report content. Edit values here; index.html + assets/js/app.js render them. See README 'How to edit'.",
  "meta": {
    "title": "Golden Guild: company structure, financial snapshot and roadmap",
    "subtitle": "Snapshot as of Dec 9, 2026. Fees, financial snapshot, market tracks, timeline, roadmap, org tree and footnotes.",
    "footer": "AI-prepared, not legal or financial advice",
    "lastUpdated": "Dec 9, 2026, 5:42 PM CT"
  },
  /* ===== SECTION LIST: section numbers follow their order of appearance in the seven-step arc (see "arc" below) ===== */
  "sections": [
    {
      "id": "org",
      "number": "2",
      "title": "Organization tree",
      "type": "org",
      "navTitle": "Organization tree"
    },
    {
      "id": "financial",
      "number": "5",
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
              }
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
              }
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
              }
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
              }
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
              }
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
              }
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
              }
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
              }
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
              }
            },
            {
              "id": "p13",
              "fee": "Renewal Fee",
              "single": {
                "headline": "Single-Sport Renewal Fee: not on file"
              },
              "dual": {
                "headline": "Dual-Sport Renewal Fee: not on file"
              }
            },
            {
              "id": "p14",
              "fee": "Transfer Fee",
              "single": {
                "headline": "Single-Sport Transfer Fee: not on file"
              },
              "dual": {
                "headline": "Dual-Sport Transfer Fee: not on file"
              }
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
              "type": "card"
            },
            {
              "id": "i20",
              "label": "Lease Option: $6–11K/mo (SPHL benchmark; valid entry path)",
              "notes": [
                "Leasing is a valid entry path alongside building. See footnote 8."
              ],
              "type": "card"
            },
            {
              "id": "i21",
              "label": "Tier 2 Retrofit: $8–9.25M (cap $10M, aim <$10M)",
              "notes": [
                "Separate track from the modular baseline."
              ],
              "type": "card"
            },
            {
              "id": "i22",
              "label": "Scoring-Tool Tier 2 Cost Gate: Per due diligence (was ≤1.00× $15M modular default)",
              "notes": [
                "Downgraded to info only by owner directive, Dec 10, 2026, 6:21 PM CT (footnote 5)."
              ],
              "type": "card"
            },
            {
              "id": "i23",
              "label": "Tier 1 Reference Cost: Per due diligence",
              "type": "card"
            },
            {
              "id": "i24",
              "label": "Per-Mall Conversion Estimate: Per due diligence",
              "notes": [
                "Per due diligence."
              ],
              "type": "card"
            },
            {
              "id": "i25",
              "label": "Public Precedents (outside figures): Merle Hay ph. 1 $56.9M · WeStreet $26.8M · Treasure Island $71.3M",
              "notes": [
                "Reference only, not the Golden Guild baseline. All three fail the $15M modular-baseline gate."
              ],
              "type": "card"
            },
            {
              "id": "i26",
              "label": "Precedent-Rate Scenarios (outside rate): 165,000 sf $40.5M (fails) · 48,800 sf $12.0M (passes)",
              "notes": [
                "Pass/fail against the $15M modular-baseline gate. Break-even about 61,100 sf."
              ],
              "type": "card"
            },
            {
              "id": "i27",
              "label": "Basketball-Only Build-Out Cost and Timeline: Per due diligence",
              "type": "card"
            },
            {
              "id": "i28",
              "label": "Portable Ice Floor Cost and Timeline: Per due diligence",
              "notes": [
                "48 casino venues with no ice documented."
              ],
              "type": "card"
            },
            {
              "id": "i29",
              "label": "Venue Rent Paid by Franchisees: not on file",
              "notes": [
                "Venue rent is not deductible from Gross Revenue."
              ],
              "type": "card"
            },
            {
              "id": "i30",
              "label": "Mixed-Use Retail Rent, Des Moines (outside): $148,128 low · $168,000 base · $184,320 high",
              "notes": [
                "Per 10,000 leasable sf per year. Scenarios, not forecasts."
              ],
              "type": "card"
            },
            {
              "id": "i31",
              "label": "Modular and Tier 1 Timelines: not on file",
              "type": "card"
            },
            {
              "id": "i32",
              "label": "Venue Discovery or Upgrade Path: not on file",
              "notes": [
                "No separate discovery or venue-upgrade cost path is named in the files."
              ],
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
              }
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
              }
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
              }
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
              }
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
              }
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
              }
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
              }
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
              }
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
              }
            },
            {
              "id": "p43",
              "fee": "Renewal Fee",
              "single": {
                "headline": "Single-Sport Renewal Fee: not on file"
              },
              "dual": {
                "headline": "Dual-Sport Renewal Fee: not on file"
              }
            },
            {
              "id": "p44",
              "fee": "Transfer Fee",
              "single": {
                "headline": "Single-Sport Transfer Fee: not on file"
              },
              "dual": {
                "headline": "Dual-Sport Transfer Fee: not on file"
              }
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
              "type": "card"
            },
            {
              "id": "i46",
              "label": "Ticket Price: not on file",
              "type": "card"
            },
            {
              "id": "i47",
              "label": "Sponsorship Pricing: not on file",
              "type": "card"
            },
            {
              "id": "i48",
              "label": "Token Economics: not on file",
              "notes": [
                "Tokens are closed-loop with no cash value."
              ],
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
              "type": "card"
            },
            {
              "id": "i53",
              "label": "Tier 1 Markets: 138 pass · 751 pending · 0 fail",
              "notes": [
                "107 of the passes are scored."
              ],
              "type": "card"
            },
            {
              "id": "i54",
              "label": "Tier 2 Retrofit: $8–9.25M (cap $10M, aim <$10M)",
              "notes": [
                "Separate track from the modular baseline."
              ],
              "type": "card"
            },
            {
              "id": "i55",
              "label": "Modular Baseline: $12–15M (not required for entry)",
              "notes": [
                "Separate track from the Tier 2 retrofit target."
              ],
              "type": "card"
            },
            {
              "id": "i56",
              "label": "Tier 2 Gates (owner, Dec 10): sourced distressed mall · room for ~1,000 seats · event parking · no Tier 1 arena · demographic & vibe fit",
              "notes": [
                "Condition rating and cost vs the modular baseline are now Per due diligence (info only). See footnote 5."
              ],
              "type": "card"
            },
            {
              "id": "i57",
              "label": "Under-Threshold Mall Sub-Study: 39 markets · 31 cleared under the Dec 10 gates (was 0)",
              "type": "card"
            },
            {
              "id": "i58",
              "label": "Basketball-Only Track: 310 candidates (283 exclusively basketball-only)",
              "notes": [
                "Court of 1,000+ seats, no qualifying rink."
              ],
              "type": "card"
            },
            {
              "id": "i59",
              "label": "Casino Retrofit Group (Tier 2): 6 showrooms under 1,000 seats + MGM Grand Garden Arena; 0 cleared (4 route to Tier 1, 2 footprint unverified, 1 too small)",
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
      "number": "1",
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
                  "v": "31 of 39 cleared under the Dec 10 gates (was 0 pass, 39 pending)."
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
      "number": "6",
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
              }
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
              }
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
              }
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
              }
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
              }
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
              }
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
              }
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
              }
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
              }
            },
            {
              "id": "p77",
              "fee": "Renewal Fee",
              "single": {
                "headline": "Single-Sport Renewal Fee: not on file"
              },
              "dual": {
                "headline": "Dual-Sport Renewal Fee: not on file"
              }
            },
            {
              "id": "p78",
              "fee": "Transfer Fee",
              "single": {
                "headline": "Single-Sport Transfer Fee: not on file"
              },
              "dual": {
                "headline": "Dual-Sport Transfer Fee: not on file"
              }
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
          ]
        }
      ],
      "navTitle": "Fees and terms"
    },
    {
      "id": "footnotes",
      "number": "7",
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
                "Public SPHL rents were found for 4 leases, 3 of them at the Columbus Civic Center. Pro leases are priced per game; monthly = season rent ÷ 12, over 28–30 home games. Typical single-A range is $7,000–$9,500/month. Outliers left out: Stockton $49K/month and Evansville $2.3K/month. Source notes: the lease research file."
              ],
              "type": "card"
            }
          ]
        }
      ],
      "navTitle": "Footnotes"
    },
    {
      "_comment": "4. BREAKOUT ROADMAP: internal planning concept (owner, voice, Dec 9, 2026, 5:38 PM CT). Not offered in the franchise disclosure.",
      "id": "breakout-roadmap",
      "number": "4",
      "title": "Breakout Roadmap",
      "type": "blocks",
      "navTitle": "Breakout Roadmap",
      "blocks": [
        {
          "type": "cards",
          "id": "9-breakout-roadmap-cards",
          "view": "path",
          "bannerFirst": true,
          "items": [
            {
              "id": "i101",
              "label": "Internal Planning Concept: Not Offered in the Franchise Disclosure",
              "pill": "Planning concept",
              "notes": [
                "The Breakout Roadmap is an internal planning concept. It is not a commitment and is not part of the franchise offering."
              ],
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
  /* ===== INCLUDED FRANCHISE BENEFITS: replaces the Scoreboard coverage block (owner directive, voice, Dec 10, 2026, 8:31 PM CT). Rendered in step 4 Present, right after the franchise package entry tile. ===== */
  "includedBenefits": {
    "_comment": "INCLUDED FRANCHISE BENEFITS (owner directive, voice, Dec 10, 2026, 8:31-8:32 PM CT): everything a franchise receives, reframed as franchise offerings. Absorbs the former scoreboardCoverage block (the 10 boards are in Game-day displays). Source of truth: /workspace/scratch/franchise-benefits-20261210/HOLDINGS-CATALOGUE.md section 1.1.A. src = file the tile comes from (not shown on the page). status = chip; no status means included as documented. No prices here: the base model and the decision log stay the only price sources. League admins retain overriding authority.",
    "title": "Included Franchise Benefits",
    "sub": "Tap a group. Tap any tile.",
    "allLabel": "All",
    "note": "League admins retain overriding authority.",
    "categories": [
      {
        "id": "league",
        "icon": "trophy",
        "name": "League & rights",
        "tiles": [
          {
            "icon": "lg:pair",
            "name": "Dual-sport license",
            "line": "Hockey and basketball together, equal billing.",
            "src": "funding-package/OWNER-DECISION-LOG.md #7, #9"
          },
          {
            "icon": "star",
            "name": "Single-sport option",
            "line": "Hockey-only or basketball-only package.",
            "src": "funding-package/OWNER-DECISION-LOG.md #9"
          },
          {
            "icon": "tag",
            "name": "Launch-window license",
            "line": "Reduced license fee from purchase to ready-for-use.",
            "src": "funding-package/OWNER-DECISION-LOG.md #6"
          },
          {
            "icon": "check",
            "name": "License built in",
            "line": "Standard and Luxury include the dual-sport license.",
            "src": "funding-package/OWNER-DECISION-LOG.md #2, #3"
          },
          {
            "icon": "shield",
            "name": "League home",
            "line": "Play under League rules. League admins keep the final say.",
            "src": "golden-guild-snapshot/assets/data/report.js org league-rel; funding-package/OWNER-DECISION-LOG.md #10"
          },
          {
            "icon": "lg:pair",
            "name": "Two League marks",
            "line": "Approved GGHL and GGBL logos.",
            "src": "golden-guild-snapshot/assets/data/report.js leagues"
          },
          {
            "icon": "up",
            "name": "Single-A to double-A",
            "line": "Groomed and positioned to move up.",
            "src": "funding-package/OWNER-DECISION-LOG.md #23"
          }
        ]
      },
      {
        "id": "venue",
        "icon": "modular",
        "name": "Venues & arena kit",
        "tiles": [
          {
            "icon": "tiers",
            "name": "Three tiers",
            "line": "Basic, Standard or Luxury.",
            "src": "funding-package/OWNER-DECISION-LOG.md #1-#3"
          },
          {
            "icon": "plus",
            "name": "Max features",
            "line": "Every tier ships fully featured.",
            "src": "funding-package/OWNER-DECISION-LOG.md #4"
          },
          {
            "icon": "modular",
            "name": "Modular arena kit",
            "line": "Ice kit and court kit at the core.",
            "src": "funding-package/OWNER-DECISION-LOG.md #17"
          },
          {
            "icon": "ice",
            "name": "Synthetic ice",
            "line": "League-approved playing surface.",
            "src": "funding-package/OWNER-DECISION-LOG.md #10; funding-package/2026-12-09-kit-component-breakdown.md"
          },
          {
            "icon": "court",
            "name": "Court overlay",
            "line": "Basketball floor over the rink.",
            "src": "funding-package/2026-12-09-kit-component-breakdown.md"
          },
          {
            "icon": "boards",
            "name": "Dasher boards",
            "line": "Full rink boards for hockey.",
            "src": "funding-package/2026-12-09-kit-component-breakdown.md"
          },
          {
            "icon": "bldg",
            "name": "Foam-block shell",
            "line": "Coated shell with heated walkways.",
            "src": "funding-package/2026-12-09-kit-component-breakdown.md"
          },
          {
            "icon": "seat",
            "name": "Seats & suites",
            "line": "Seating and suites scale by tier.",
            "src": "funding-package/OWNER-DECISION-LOG.md #1-#3"
          },
          {
            "icon": "bolt",
            "name": "Power on board",
            "line": "Peak battery; solar plus battery on Luxury.",
            "src": "funding-package/OWNER-DECISION-LOG.md #2, #3"
          },
          {
            "icon": "truck",
            "name": "Foam plant & trucks",
            "line": "In-house foam plant and two flatbeds on Luxury.",
            "src": "funding-package/2026-12-09-final-three-tier-pricing.md 2c"
          },
          {
            "icon": "booth",
            "name": "Concession booths",
            "line": "Foam booths in the full build.",
            "src": "funding-package/2026-12-09-kit-component-breakdown.md"
          },
          {
            "icon": "gate",
            "name": "Controlled-reveal entry",
            "line": "Three walled sides, one gated opening.",
            "src": "funding-package/OWNER-DECISION-LOG.md #17"
          },
          {
            "icon": "wall",
            "name": "Sponsor walls",
            "line": "Branding built into the exterior walls.",
            "src": "funding-package/OWNER-DECISION-LOG.md #17"
          },
          {
            "icon": "light",
            "name": "LED & floodlights",
            "line": "Arena lighting in the tech stack.",
            "src": "funding-package/2026-12-09-kit-component-breakdown.md"
          },
          {
            "icon": "wifi",
            "name": "Starlink connectivity",
            "line": "Satellite internet hardware.",
            "src": "funding-package/2026-12-09-kit-component-breakdown.md"
          },
          {
            "icon": "cpu",
            "name": "Smart controls",
            "line": "Controls, app and integration.",
            "src": "funding-package/2026-12-09-kit-component-breakdown.md"
          },
          {
            "icon": "door",
            "name": "Lease or build",
            "line": "Leasing is a valid entry path.",
            "src": "golden-guild-snapshot/assets/data/report.js benefits"
          },
          {
            "icon": "note",
            "name": "Permits & inspections",
            "line": "Site approvals for each venue.",
            "src": "golden-guild-snapshot/assets/data/report.js reviewPanel municipal",
            "status": "Per due diligence"
          }
        ]
      },
      {
        "id": "displays",
        "icon": "board",
        "name": "Game-day displays",
        "tiles": [
          {
            "icon": "lg:pair",
            "name": "Master board",
            "line": "Golden Guild board for every arena.",
            "src": "golden-guild-snapshot/assets/data/report.js scoreboardCoverage (3f02c2a); golden-guild-scoreboards/README.md",
            "status": "Demo build"
          },
          {
            "icon": "lg:hockey",
            "name": "Hockey League board",
            "line": "GGHL game board.",
            "src": "golden-guild-scoreboards/README.md",
            "status": "Demo build"
          },
          {
            "icon": "lg:basketball",
            "name": "Basketball League board",
            "line": "GGBL game board.",
            "src": "golden-guild-scoreboards/README.md",
            "status": "Demo build"
          },
          {
            "icon": "franchise",
            "name": "Franchise Group board",
            "line": "League operating company board.",
            "src": "golden-guild-snapshot/assets/data/report.js scoreboardCoverage (3f02c2a)",
            "status": "Awaiting owner approval"
          },
          {
            "icon": "modular",
            "name": "Modular arena · Ice",
            "line": "Venue board template.",
            "src": "golden-guild-scoreboards/README.md",
            "status": "Demo build"
          },
          {
            "icon": "court",
            "name": "Modular arena · Court",
            "line": "Venue board template.",
            "src": "golden-guild-scoreboards/README.md",
            "status": "Demo build"
          },
          {
            "icon": "mall",
            "name": "Tier 2 mall retrofit",
            "line": "Venue board template.",
            "src": "golden-guild-scoreboards/README.md",
            "status": "Demo build"
          },
          {
            "icon": "casino",
            "name": "Casino retrofit",
            "line": "Venue board template.",
            "src": "golden-guild-scoreboards/README.md",
            "status": "Demo build"
          },
          {
            "icon": "leased",
            "name": "Leased arena",
            "line": "Venue board template.",
            "src": "golden-guild-scoreboards/README.md",
            "status": "Demo build"
          },
          {
            "icon": "owned",
            "name": "Owned arena",
            "line": "Venue board template.",
            "src": "golden-guild-scoreboards/README.md",
            "status": "Demo build"
          },
          {
            "icon": "ticker",
            "name": "Score tickers",
            "line": "Scroll, paged and wall tickers.",
            "src": "golden-guild-scoreboards/README.md ticker/",
            "status": "Demo build"
          },
          {
            "icon": "film",
            "name": "Intros & openers",
            "line": "Intros, outros, segment openers.",
            "src": "golden-guild-scoreboards/README.md intros/",
            "status": "Demo build"
          },
          {
            "icon": "lower",
            "name": "Lower thirds",
            "line": "On-screen name and score bars.",
            "src": "golden-guild-scoreboards/README.md lower-thirds/",
            "status": "Demo build"
          },
          {
            "icon": "swap",
            "name": "Transitions",
            "line": "Smooth scene changes.",
            "src": "golden-guild-scoreboards/README.md transitions/",
            "status": "Demo build"
          },
          {
            "icon": "flag",
            "name": "Banners & styles",
            "line": "Company banners and style gallery.",
            "src": "golden-guild-scoreboards/README.md banners/",
            "status": "Demo build"
          },
          {
            "icon": "phone",
            "name": "Game-day homepage",
            "line": "Homepage mock with live ticker.",
            "src": "golden-guild-scoreboards/README.md mock/",
            "status": "Demo build"
          },
          {
            "icon": "board",
            "name": "Scoreboard hardware",
            "line": "Scoreboards in the arena kit.",
            "src": "funding-package/2026-12-09-kit-component-breakdown.md"
          }
        ]
      },
      {
        "id": "fan",
        "icon": "star",
        "name": "Fan experience",
        "tiles": [
          {
            "icon": "phone",
            "name": "Fan experience site",
            "line": "More details soon",
            "src": "owner-named; no file",
            "soon": true
          },
          {
            "icon": "people",
            "name": "Fan portal",
            "line": "Pass, events, tokens, votes in one place.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M12",
            "status": "Planned"
          },
          {
            "icon": "trophy",
            "name": "Fan GM Pass",
            "line": "Fans vote on curated team decisions.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M11, M12",
            "status": "Planned"
          },
          {
            "icon": "star",
            "name": "Rookie Stars",
            "line": "Follow rising athletes, with guardian consent.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M12, M25",
            "status": "Planned"
          },
          {
            "icon": "coin",
            "name": "Fan tokens",
            "line": "Earn and redeem on a secure ledger.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M20",
            "status": "Planned"
          },
          {
            "icon": "ticket",
            "name": "Memberships & passes",
            "line": "QR and wallet passes.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M11",
            "status": "Planned"
          },
          {
            "icon": "path",
            "name": "Youth pathway",
            "line": "Programs with a parent portal.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M25",
            "status": "Planned"
          },
          {
            "icon": "cal",
            "name": "Gamified attendance",
            "line": "Future feature.",
            "src": "golden-guild-snapshot/assets/data/report.js fees gamified attendance",
            "status": "Parked"
          },
          {
            "icon": "dice",
            "name": "Side bets",
            "line": "Details on the way",
            "src": "owner-named; no file",
            "soon": true
          }
        ]
      },
      {
        "id": "content",
        "icon": "film",
        "name": "Content & creators",
        "tiles": [
          {
            "icon": "spark",
            "name": "Creator environment",
            "line": "More to share soon",
            "src": "owner-named; no file",
            "soon": true
          },
          {
            "icon": "film",
            "name": "Content studio",
            "line": "Video and photo editor with brand kits.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M16",
            "status": "Planned"
          },
          {
            "icon": "lock",
            "name": "Asset library",
            "line": "Approved assets with rights checks.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M3",
            "status": "Planned"
          },
          {
            "icon": "share",
            "name": "Social publishing",
            "line": "Post and track across channels.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M4.8",
            "status": "Planned"
          },
          {
            "icon": "note",
            "name": "Content support",
            "line": "Assets, posting and rights checks.",
            "src": "golden-guild-snapshot/assets/data/report.js org partners"
          },
          {
            "icon": "rocket",
            "name": "Launch marketing",
            "line": "Kickoff marketing with every sale.",
            "src": "funding-package/2026-12-09-final-three-tier-pricing.md 2"
          },
          {
            "icon": "play",
            "name": "Streaming app",
            "line": "Games streamed with live overlays.",
            "src": "streaming-app track (cloud agent)",
            "status": "In build"
          }
        ]
      },
      {
        "id": "ops",
        "icon": "people",
        "name": "Operations & support",
        "tiles": [
          {
            "icon": "spark",
            "name": "AI Market Concierge",
            "line": "Guides your market from day one.",
            "src": "golden-guild-snapshot/assets/data/report.js org partners; concierge/arch_74.md"
          },
          {
            "icon": "flag",
            "name": "Step-by-step onboarding",
            "line": "Setup in clear steps.",
            "src": "golden-guild-snapshot/assets/data/report.js org partners"
          },
          {
            "icon": "people",
            "name": "Training on site",
            "line": "Trainers and travel included.",
            "src": "funding-package/2026-12-09-final-three-tier-pricing.md 2; funding-package/OWNER-DECISION-LOG.md #22a"
          },
          {
            "icon": "cal",
            "name": "Operations help",
            "line": "Scheduling, staffing, venues.",
            "src": "golden-guild-snapshot/assets/data/report.js org partners"
          },
          {
            "icon": "chart",
            "name": "Sales & marketing help",
            "line": "Local campaigns, sponsors, leads.",
            "src": "golden-guild-snapshot/assets/data/report.js org partners"
          },
          {
            "icon": "up",
            "name": "Team-to-League path",
            "line": "Development from team to League.",
            "src": "golden-guild-snapshot/assets/data/report.js org partners"
          },
          {
            "icon": "pin",
            "name": "Scored target markets",
            "line": "Top 100 ranked markets.",
            "src": "golden-guild-snapshot/assets/data/report.js benefits; golden-guild-prospecting/"
          },
          {
            "icon": "shield",
            "name": "League oversight log",
            "line": "Progress logged for the League.",
            "src": "league-oversight-log/"
          }
        ]
      },
      {
        "id": "tech",
        "icon": "cpu",
        "name": "Tech platform",
        "tiles": [
          {
            "icon": "pen",
            "name": "E-signature portal",
            "line": "Releases, waivers and agreements.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M2",
            "status": "Planned"
          },
          {
            "icon": "bldg",
            "name": "Venue manager",
            "line": "Spaces and ice, court or stage setups.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M5",
            "status": "Planned"
          },
          {
            "icon": "cal",
            "name": "Bookings",
            "line": "Conflict-free scheduling.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M6",
            "status": "Planned"
          },
          {
            "icon": "swap",
            "name": "Ice-to-court planner",
            "line": "Conversion windows and crew tasks.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M7",
            "status": "Planned"
          },
          {
            "icon": "lg:pair",
            "name": "Dual-franchise calendar",
            "line": "One calendar for both teams.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M8, M21",
            "status": "Planned"
          },
          {
            "icon": "people",
            "name": "Player, coach, staff portals",
            "line": "Schedules, rosters, shifts.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M10",
            "status": "Planned"
          },
          {
            "icon": "handshake",
            "name": "Sponsor portal",
            "line": "Sponsor self-service and dashboard.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M13, M23",
            "status": "Planned"
          },
          {
            "icon": "truck",
            "name": "Vendor portal",
            "line": "Vendor onboarding and documents.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M14",
            "status": "Planned"
          },
          {
            "icon": "mail",
            "name": "Marketing suite",
            "line": "Email and SMS journeys, automations.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M4.1-M4.6",
            "status": "Planned"
          },
          {
            "icon": "mic",
            "name": "Voice assistant",
            "line": "Run the CRM by voice.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M4.VA",
            "status": "Planned"
          },
          {
            "icon": "chart",
            "name": "Campaign attribution",
            "line": "See which campaigns work.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M19",
            "status": "Planned"
          },
          {
            "icon": "lock",
            "name": "Secure sign-in",
            "line": "Biometric sign-in, consent controls.",
            "src": "gg-wt-wordban/docs/ARCHITECTURE.md M18, M26",
            "status": "Planned"
          }
        ]
      }
    ]
  },
  /* ===== 2. ORGANIZATION TREE: root node, its children, cross-entity support ===== */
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
                    "body": "Builds in the background with zero impact on active build timelines or schedules."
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
          "name": "Commercial lending",
          "covers": "Commercial-lending expertise: arena and commercial real-estate mortgages, equipment financing and leasing, construction loans, franchise financing (incl. SBA 7(a)/504) and other commercial instruments. No consumer or home lending.",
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
        "status": "39 markets; 31 cleared under the Dec 10 Tier 2 gates (was 0)",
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
  "arc": {
    "_comment": "SALES ARC (owner directive, voice, Dec 10, 2026, 6:49 PM CT): the site-wide seven-step flow. Each step maps page parts to a sales beat, a theme (navy = brand step, neutral = data step), a hype beat and a forward cue. Parts are generic templates rendered by assets/js/app.js: hero, film, leagues, mapTeaser, benefits, ladder, tabs:<section ids>, section:<id>, checkpoints, footnotes:<id>, cta. See FRAMEWORK.md.",
    "steps": [
      {
        "id": "hook",
        "n": 1,
        "name": "Hook",
        "theme": "navy",
        "title": "Built to Move Up",
        "cue": "Next: two Leagues, one launch",
        "parts": [
          "hero",
          "film"
        ]
      },
      {
        "id": "connect",
        "n": 2,
        "name": "Connect",
        "theme": "navy",
        "title": "Two Leagues. One launch.",
        "cue": "Next: find your market",
        "parts": [
          "leagues"
        ]
      },
      {
        "id": "discover",
        "n": 3,
        "name": "Discover",
        "theme": "neutral",
        "title": "Find your market",
        "cue": "Next: the franchise package",
        "parts": [
          "mapTeaser",
          "section:market"
        ]
      },
      {
        "id": "present",
        "n": 4,
        "name": "Present",
        "theme": "navy",
        "title": "The franchise package",
        "cue": "Next: the proof",
        "parts": [
          "benefits",
          "ladder"
        ]
      },
      {
        "id": "prove",
        "n": 5,
        "name": "Prove",
        "theme": "neutral",
        "title": "The proof",
        "cue": "Next: fees, clearly",
        "parts": [
          "tabs:org,timeline,breakout-roadmap,financial"
        ]
      },
      {
        "id": "reassure",
        "n": 6,
        "name": "Reassure",
        "theme": "neutral",
        "title": "Clear fees, clear checkpoints",
        "cue": "Next: your next step",
        "parts": [
          "section:fees",
          "checkpoints",
          "footnotes:footnotes"
        ]
      },
      {
        "id": "close",
        "n": 7,
        "name": "Close",
        "theme": "navy",
        "title": "Your next step",
        "parts": [
          "cta"
        ]
      }
    ]
  },
  "leagues": {
    "_comment": "Connect step: the two League marks, equal size (approved finals, Dec 10, 2026).",
    "items": [
      {
        "name": "Golden Guild Hockey League",
        "logo": "assets/brand/GGHL-hockey-logo-FINAL-approved-2026-12-10.jpg",
        "scene": "assets/media/btmu-poster-hockey.jpg",
        "sport": "hockey"
      },
      {
        "name": "Golden Guild Basketball League",
        "logo": "assets/brand/GGBL-basketball-logo-FINAL-approved-2026-12-10.jpg",
        "scene": "",
        "sport": "basketball"
      }
    ],
    "tagline": "One franchisor for hockey and basketball, which launch together."
  },
  "benefits": {
    "_comment": "Franchise package benefits entry tile (owner directive, voice, Dec 10, 2026, 6:49 PM CT). Every excerpt is quoted from existing site content; no earnings figures.",
    "headline": "The franchise package",
    "trio": "Start here. Grow here. Move up.",
    "cta": {
      "label": "See the package",
      "href": "#arc-reassure"
    },
    "cta2": {
      "label": "Everything included",
      "href": "#included-franchise-benefits"
    },
    "chips": [
      {
        "icon": "trophy",
        "label": "Two Leagues, one launch",
        "excerpt": "One franchisor for hockey and basketball, which launch together.",
        "more": "#arc-connect"
      },
      {
        "icon": "up",
        "label": "A path up to double-A",
        "excerpt": "Our job is to get every franchisee ready to rise, on the ice and court and on the balance sheet, so when double-A calls, they're ready to answer.",
        "more": "#ladder"
      },
      {
        "icon": "star",
        "label": "Dual or single sport",
        "excerpt": "Sells the dual-sport package (primary product), plus hockey-only and basketball-only packages.",
        "more": "#sec-fees"
      },
      {
        "icon": "people",
        "label": "AI Market Concierge guidance",
        "excerpt": "The AI Market Concierge guides onboarding and logs progress for League oversight.",
        "more": "#sec-org"
      },
      {
        "icon": "flag",
        "label": "Step-by-step onboarding",
        "excerpt": "Onboarding: Step-by-step setup.",
        "more": "#sec-org"
      },
      {
        "icon": "bldg",
        "label": "Lease or build your venue",
        "excerpt": "Leasing is a valid entry path alongside building.",
        "more": "#sec-financial"
      },
      {
        "icon": "pin",
        "label": "Scored target markets",
        "excerpt": "The top 100 overall ranks from the expansion scoring system, pinned across the lower 48.",
        "more": "#arc-discover"
      },
      {
        "icon": "chart",
        "label": "Local sales and fan programs",
        "excerpt": "Sales and marketing: local campaigns, sponsors, leads. Fan engagement: Fan GM Pass, Rookie Stars, tokens.",
        "more": "#sec-org"
      }
    ]
  },
  "cta": {
    "_comment": "Audience cards (hero and Close step). In-page destinations only.",
    "cards": [
      {
        "icon": "up",
        "label": "Franchisees: fees and the move-up path",
        "href": "#arc-present"
      },
      {
        "icon": "pin",
        "label": "Market partners: find your market",
        "href": "#arc-discover"
      }
    ]
  }
};
