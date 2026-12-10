/* ============================================
   FUND DATA — Live snapshot from Interactive Brokers
   ============================================
   AUTO-GENERATED. Do not hand-edit.
   Regenerated every Saturday, while markets are closed,
   by the routine described in AUTOUPDATE.md.

   Source: IBKR account summary, positions, performance
           and allocation endpoints, plus the latest close
           for each benchmark ETF. Historical closes are
           cached in `baselines` and never re-fetched.
   ============================================ */

const FUND_DATA = {
    // --- Snapshot metadata ---
    asOf: "2026-12-01",
    ibkrLastUpdate: "2026-12-01 20:57:51",

    // Wall-clock time this file was regenerated. Always changes, even when the
    // market data does not — so every refresh leaves a commit and `git log`
    // answers "did the weekly job actually run?". Without it, a healthy run on
    // a quiet week is indistinguishable from a job that never fired.
    generatedAt: "2026-12-01T21:31:45Z",

    // --- Headline figures ---
    portfolioValue: 1206830.12,   // net liquidation value
    cash: -142751.79,
    grossExposure: 4911723.67,    // long + short notional
    leverage: 4.07,

    // --- Performance (time-weighted return, per IBKR) ---
    // The account's performance history begins at inception below;
    // there is no calendar-YTD figure available before that date.
    inceptionDate: "2026-04-27",
    returnSinceInception: 53.45,

    mtdReturn: 9.59,
    mtdWindow: "30 Nov – 1 Dec 2026",

    // --- Primary benchmark (used in the homepage banner and stat blocks) ---
    benchmark: {
        name: "S&P 500",
        proxy: "SPY",
        sinceInception: 3.55,    // 27 Apr close 713.94 -> 1 Dec 739.25
        calendarYtd: 8.41,     // 31 Dec close 681.92 -> 739.25
    },

    // --- Benchmark panel, all measured over the SAME window as the fund ---
    // ETF closes are used as index proxies. Every figure runs from the
    // account's inception date to `asOf`, so the comparison is like-for-like.
    benchmarks: [
        { name: "S&P 500",      proxy: "SPY", sinceInception: 3.55 },   // 713.94 -> 739.25
        { name: "Nasdaq 100",   proxy: "QQQ", sinceInception: 0.93 },   // 663.88 -> 670.03
        { name: "Russell 2000", proxy: "IWM", sinceInception: -0.39 },   // 276.65 -> 275.58
    ],

    // --- Weekly cumulative return path, fund vs benchmarks ---
    // One row per refresh, appended — never recomputed. Every value is a
    // cumulative return from inceptionDate, in percent, measured at that
    // week's Friday close.
    //
    // Costs nothing extra to maintain: the fund figure is the same `cps` the
    // run already reads, and the index figures come from the same latest
    // closes it already fetches for the bar chart.
    //
    // The final `fund` value can differ slightly from `returnSinceInception`
    // above — this series is pinned to Friday closes, while the headline uses
    // the most recent mark IBKR reports. That is intended, not a mismatch.
history: [
        { date: "2026-04-24", fund:   0.00, spy: 0.00, qqq:  0.00 },
        { date: "2026-05-01", fund:  -4.58, spy: 0.94, qqq:  1.55 },
        { date: "2026-05-08", fund:  -2.72, spy: 3.32, qqq:  7.13 },
        { date: "2026-05-15", fund:  -5.01, spy: 3.53, qqq:  6.79 },
        { date: "2026-05-22", fund:  -4.96, spy: 4.44, qqq:  8.08 },
        { date: "2026-05-29", fund: -22.54, spy: 5.96, qqq: 11.21 },
        { date: "2026-06-05", fund:  -6.23, spy: 3.31, qqq:  6.20 },
        { date: "2026-06-12", fund: -12.86, spy: 3.90, qqq:  8.66 },
        { date: "2026-06-19", fund: -19.60, spy: 4.59, qqq: 11.56 },
        { date: "2026-06-26", fund: -13.46, spy: 2.11, qqq:  6.42 },
        { date: "2026-07-03", fund:  -1.78, spy: 4.32, qqq:  7.34 },
        { date: "2026-07-10", fund:   1.51, spy: 5.74, qqq:  9.28 },
        { date: "2026-07-17", fund:   7.58, spy: 4.11, qqq:  4.74 },
        { date: "2026-07-24", fund:   6.12, spy: 3.50, qqq:  3.07 },
        { date: "2026-07-31", fund:  43.49, spy: 4.63, qqq:  3.63 },
        { date: "2026-08-07", fund:  80.01, spy: 8.31, qqq:  8.91 },
        { date: "2026-08-14", fund:  82.79, spy: 8.74, qqq: 10.12 },
        { date: "2026-08-21", fund: 109.83, spy: 7.25, qqq:  7.47 },
        { date: "2026-08-28", fund: 104.59, spy: 7.76, qqq:  7.92 },
        { date: "2026-09-04", fund: 116.74, spy: 7.88, qqq:  8.30 },
        { date: "2026-09-11", fund: 103.72, spy: 7.05, qqq:  7.68 },
        { date: "2026-09-18", fund: 111.29, spy: 6.69, qqq:  8.67 },
        { date: "2026-09-25", fund:  92.41, spy: 8.04, qqq: 12.14 },
        { date: "2026-10-02", fund:  78.34, spy: 7.80, qqq: 12.91 },
        { date: "2026-10-09", fund:  95.25, spy: 9.05, qqq: 13.16 },
        { date: "2026-10-16", fund:  88.97, spy: 6.91, qqq:  6.92 },
        { date: "2026-10-23", fund:  88.61, spy: 6.45, qqq:  6.10 },
        { date: "2026-10-30", fund:  90.31, spy: 5.85, qqq:  4.01 },
        { date: "2026-11-06", fund:   35.16, spy: 2.99, qqq: -1.17 },
        { date: "2026-11-13", fund:  68.95, spy: 5.66, qqq:  2.41 },
        { date: "2026-11-20", fund: -10.01, spy: -3.38, qqq: -8.35 },
        { date: "2026-11-27", fund: 35.83, spy: 2.01, qqq: -1.94 },
    ],

    // --- Ticker to company name ---
    // Cached so the weekly refresh never re-looks-up a name it already holds;
    // only a genuinely new ticker costs a lookup. IBKR's positions endpoint
    // returns no company name, so these come from search_contracts.
    //
    // A ticker missing from this map simply renders blank in the holdings
    // table. Leave it blank rather than guessing — a wrong company name
    // against a real position is worse than an empty cell.
    tickerNames: {
        AAOI:    "Applied Optoelectronics",
        ACN:     "Accenture",
        ADBE:    "Adobe",
        ALAB:    "Astera Labs",
        AMD:     "Advanced Micro Devices",
        AMZN:    "Amazon",
        ANT:     "Anthropic",
        APO:     "Apollo Global Management",
        ARM:     "Arm Holdings",
        ASTS:    "AST SpaceMobile",
        AVAV:    "AeroVironment",
        BE:      "Bloom Energy",
        BFLY:    "Butterfly Network",
        BX:      "Blackstone",
        CBRS:    "Cerebras Systems",
        CEG:     "Constellation Energy",
        CIFR:    "Cipher Digital",
        COHR:    "Coherent",
        COIN:    "Coinbase Global",
        COST:    "Costco Wholesale",
        CRCL:    "Circle Internet Group",
        CRM:     "Salesforce",
        CRSP:    "CRISPR Therapeutics",
        CRWD:    "CrowdStrike",
        CRWV:    "CoreWeave",
        DDOG:    "Datadog",
        DELL:    "Dell Technologies",
        DOCN:    "DigitalOcean Holdings",
        FLNC:    "Fluence Energy",
        FSLR:    "First Solar",
        GEV:     "GE Vernova",
        GFS:     "GlobalFoundries",
        GOOG:    "Alphabet",
        GRRR:    "Gorilla Technology Group",
        HIMS:    "Hims &amp; Hers Health",
        HOOD:    "Robinhood Markets",
        HPE:     "Hewlett Packard Enterprise",
        IBIT:    "iShares Bitcoin Trust ETF",
        IBKR:    "Interactive Brokers Group",
        INFQ:    "Infleqtion",
        INTC:    "Intel",
        IONQ:    "IonQ",
        IREN:    "IREN",
        JBLU:    "JetBlue Airways",
        KKR:     "KKR &amp; Co",
        KSS:     "Kohl's",
        KTOS:    "Kratos Defense &amp; Security",
        LHX:     "L3Harris Technologies",
        LMT:     "Lockheed Martin",
        LULU:    "Lululemon Athletica",
        LYFT:    "Lyft",
        MDB:     "MongoDB",
        META:    "Meta Platforms",
        MP:      "MP Materials",
        MRNA:    "Moderna",
        MSTR:    "Strategy",
        MU:      "Micron Technology",
        MXL:     "MaxLinear",
        NBIS:    "Nebius Group",
        NET:     "Cloudflare",
        NFLX:    "Netflix",
        NKE:     "Nike",
        NOC:     "Northrop Grumman",
        NOW:     "ServiceNow",
        NVDA:    "NVIDIA",
        NVO:     "Novo Nordisk",
        OKLO:    "Oklo",
        OKTA:    "Okta",
        ORCL:    "Oracle",
        OSCR:    "Oscar Health",
        PANW:    "Palo Alto Networks",
        PLTR:    "Palantir Technologies",
        RGTI:    "Rigetti Computing",
        RKLB:    "Rocket Lab",
        ROKU:    "Roku",
        SDGR:    "Schrodinger",
        SHOP:    "Shopify",
        SNDK:    "SanDisk",
        SNOW:    "Snowflake",
        SPCE:    "Virgin Galactic",
        SPOT:    "Spotify Technology",
        TEAM:    "Atlassian",
        TLN:     "Talen Energy",
        TWLO:    "Twilio",
        UBER:    "Uber Technologies",
        UNH:     "UnitedHealth Group",
        USAR:    "USA Rare Earth",
        VG:      "Venture Global",
        VST:     "Vistra",
        WDC:     "Western Digital",
        WMT:     "Walmart",
        XE:      "X-Energy",
        XP:      "XP Inc",
    },

    // --- Attribution: how the book is positioned right now ---
    // Every figure here comes from get_pa_allocation and get_account_positions,
    // both of which the refresh already calls. No extra API cost.
    //
    // These figures describe OPEN POSITIONS ONLY and will NOT reconcile to
    // returnSinceInception, which is driven mostly by closed trades. This
    // describes positioning today, not what drove the return.
    attribution: {
        // Long book by sector, % of long equity exposure (cash excluded).
        sectorsLong: [
            { name: "Technology", pct: 39.56 },
            { name: "Financials", pct: 21.61 },
            { name: "Industrial", pct: 10.76 },
            { name: "Consumer Cyclicals", pct: 7.26 },
            { name: "Utilities", pct: 4.90 },
            { name: "Healthcare", pct: 4.88 },
            { name: "Basic Materials", pct: 4.52 },
            { name: "Telecomm", pct: 3.78 },
            { name: "Broad", pct: 2.73 },
        ],

        // Short book by sector, % of short equity exposure.
        sectorsShort: [
            { name: "Technology", pct: 63.46 },
            { name: "Healthcare", pct: 12.96 },
            { name: "Consumer Cyclicals", pct: 9.16 },
            { name: "Industrial", pct: 6.40 },
            { name: "Financials", pct: 4.73 },
            { name: "Energy", pct: 3.29 },
        ],

        // Net sector exposure (long minus short) as % of NAV — the actual
        // directional bet. A long-only sector pie hides any offsetting shorts.
        netTilt: [
            { name: "Financials", pct: 49.18 },
            { name: "Industrial", pct: 18.55 },
            { name: "Utilities", pct: 12.74 },
            { name: "Basic Materials", pct: 11.73 },
            { name: "Telecomm", pct: 9.83 },
            { name: "Technology", pct: 9.41 },
            { name: "Broad", pct: 7.08 },
            { name: "Consumer Cyclicals", pct: 5.38 },
            { name: "Energy", pct: -4.84 },
            { name: "Healthcare", pct: -6.40 },
        ],

        // Five largest positions by absolute size, as % of NAV.
        topPositions: [
            { ticker: "BX", side: "Long", pctNav: 14.50 },
            { ticker: "MRNA", side: "Short", pctNav: 13.83 },
            { ticker: "KSS", side: "Short", pctNav: 13.47 },
            { ticker: "PANW", side: "Short", pctNav: 13.18 },
            { ticker: "UBER", side: "Long", pctNav: 12.86 },
        ],

        equityLongCount: 32,
        equityShortCount: 16,
        top5Concentration: 16.67,   // % of gross exposure
    },

    // --- Cached baselines: fixed history the refresh job must NOT re-fetch ---
    // These are closes on dates already in the past, so they can never change.
    // Caching them means each run pulls only the newest close (one week of
    // daily bars) instead of a full year of OHLCV for three ETFs.
    baselines: {
        // Closes on inceptionDate — denominator for every `sinceInception`.
        inceptionClose: { SPY: 713.94, QQQ: 663.88, IWM: 276.65 },

        // Prior-December close — denominator for benchmark.calendarYtd (SPY only).
        priorDecClose: { SPY: 681.92 },

        // SPY month-end closes, for the S&P column of the monthly table.
        // Append one entry when a month completes; never recompute the rest.
        spyMonthEnd: {
            "2026-04": 718.66,
            "2026-05": 756.48,
            "2026-06": 746.77,
            "2026-07": 747.03,
            "2026-08": 767.05,
            "2026-09": 762.63,
            "2026-10": 755.72,
            "2026-11": 732.92,
        },
    },

    // --- Exposure, straight from get_pa_allocation (reconciles to NAV) ---
    exposure: {
        long: 3135787.52,
        short: -1775936.15,
        net: 1359851.37,
        gross: 4911723.67,
        cash: -151090.26,
        longPct: 259.84,
        shortPct: -147.16,
        netPct: 112.68,
        grossPct: 406.99,
        cashPct: -12.52,
    },

    // --- Risk, derived from IBKR's own daily time-weighted return series ---
    // IBKR exposes no risk-analytics endpoint; these are standard statistics
    // computed on the `cps` series that IBKR itself reports. See AUTOUPDATE.md.
    risk: {
        maxDrawdown: -60.16,
        annualizedVol: 129.48,
        sharpe: 1.12,
        sharpeRiskFree: 4.0,
        tradingDays: 157,
    },

    // --- The week's commentary, keyed by week-ending date ---
    // Generated by the Saturday refresh from priorPrices below, which costs no
    // extra IBKR calls: the position pull already happening is compared with
    // the prices it recorded a week earlier. Says what moved, never why — the
    // account has no news in it. A hand-written note in js/notes.js wins over
    // anything here. Populates from the first refresh after priorPrices exists.
    weeklyNotes: {
        "2026-10-16": "Down 3.2%, S&P down 2.0%. ASTS -20.2% and JBLU -22.8% led the drag; the AMD short added back about 1.6 points, with NOC +8.0% and LMT +8.2% helping.",
        "2026-10-23": "Down 0.2%, S&P down 0.4%. BX +10.4% and VG +10.6% led the gains, with NOC +6.7% helping; CBRS -12.5%, BE -12.3% and JBLU -11.8% led the drag.",
        "2026-10-30": "Up 0.9%, S&P down 0.6%. JBLU +9.0% and KTOS +6.3% led the gains, with ASTS +3.6% helping; INTC -25.1%, CRCL -14.9% and HOOD -10.0% led the drag.",
        "2026-11-06": "Down 29.0%, S&P down 2.7%. MRNA short +16.0% and ASTS -20.7% led the drag, with AAOI -27.8% and NBIS -15.9% also lower; JBLU +29.0% and IONQ +7.0% helped.",
        "2026-11-13": "Up 25.0%, S&P up 2.6%. The MRNA short (-15.1%) and CBRS +17.8% led the gains, with CEG +11.2% and CRWV +11.2% helping; NBIS -13.8%, IONQ -11.6% and IREN -18.9% led the drag.",
        "2026-11-20": "Down 46.7%, S&P down 8.6%. NVDA -19.3%, ASTS -23.9% and COIN -18.9% led the drag, with all 27 longs held through the week lower; the MRNA short (-8.6%) added back about 1.6 points.",
        "2026-11-27": "Up 50.9%, S&P up 5.6%. IONQ +20.5%, BX +10.1% and NKE +13.4% led the gains, with 29 of the 30 longs held through the week higher; the MRNA short (+17.3%) cost about 2.4 points.",
    },

    // Last refresh's close for each held ticker, so next week has something to
    // measure against. Written every run; read only by the run after it.
    priorPrices: {
        AAOI: 40.90,
        ADBE: 234.79,
        ANT: 91.88,
        APO: 122.97,
        ASTS: 26.85,
        AVAV: 95.78,
        BE: 163.02,
        BFLY: 5.79,
        BX: 121.96,
        CBRS: 94.24,
        CEG: 238.10,
        CIFR: 5.68,
        COHR: 223.79,
        COIN: 107.04,
        CRCL: 49.29,
        CRWV: 44.15,
        DOCN: 73.48,
        FLNC: 5.19,
        GOOG: 272.44,
        GRRR: 8.72,
        HOOD: 67.92,
        IBIT: 33.86,
        IBKR: 78.23,
        INFQ: 7.05,
        INTC: 57.40,
        IONQ: 24.97,
        IREN: 13.61,
        JBLU: 3.82,
        KKR: 95.78,
        KSS: 27.77,
        KTOS: 30.39,
        LULU: 108.01,
        LYFT: 17.85,
        MP: 35.81,
        MRNA: 228.64,
        NBIS: 89.46,
        NET: 296.79,
        NKE: 37.32,
        NOW: 92.80,
        NVO: 41.07,
        OSCR: 27.06,
        PANW: 366.76,
        RGTI: 8.53,
        UBER: 66.63,
        USAR: 6.70,
        VST: 122.65,
        XE: 8.31,
        XP: 16.99,
    },

    // --- Open positions (53) ---
    positions: {
        longs: [
            { ticker: "BX", quantity: 1450, price: 120.66, pctNav: 14.50 },
            { ticker: "UBER", quantity: 2350, price: 66.04, pctNav: 12.86 },
            { ticker: "NVO", quantity: 3750, price: 40.78, pctNav: 12.67 },
            { ticker: "OSCR", quantity: 6000, price: 25.25, pctNav: 12.55 },
            { ticker: "KKR", quantity: 1500, price: 96.28, pctNav: 11.97 },
            { ticker: "NKE", quantity: 3500, price: 35.33, pctNav: 10.25 },
            { ticker: "APO", quantity: 1000, price: 123.22, pctNav: 10.21 },
            { ticker: "ADBE", quantity: 550, price: 223.07, pctNav: 10.17 },
            { ticker: "GOOG", quantity: 400, price: 296.67, pctNav: 9.83 },
            { ticker: "INTC", quantity: 1700, price: 62.63, pctNav: 8.82 },
            { ticker: "CBRS", quantity: 900, price: 116.64, pctNav: 8.70 },
            { ticker: "LULU", quantity: 1000, price: 103.89, pctNav: 8.61 },
            { ticker: "CEG", quantity: 400, price: 253.31, pctNav: 8.40 },
            { ticker: "ASTS", quantity: 3400, price: 29.62, pctNav: 8.34 },
            { ticker: "NOW", quantity: 1100, price: 90.47, pctNav: 8.25 },
            { ticker: "HOOD", quantity: 1300, price: 73.80, pctNav: 7.95 },
            { ticker: "COIN", quantity: 850, price: 109.51, pctNav: 7.71 },
            { ticker: "MP", quantity: 2300, price: 39.32, pctNav: 7.49 },
            { ticker: "IONQ", quantity: 3100, price: 27.82, pctNav: 7.14 },
            { ticker: "IBIT", quantity: 2500, price: 34.18, pctNav: 7.08 },
            { ticker: "IBKR", quantity: 1100, price: 76.00, pctNav: 6.93 },
            { ticker: "KTOS", quantity: 2650, price: 31.06, pctNav: 6.82 },
            { ticker: "CRWV", quantity: 1500, price: 51.09, pctNav: 6.35 },
            { ticker: "CRCL", quantity: 1500, price: 49.58, pctNav: 6.16 },
            { ticker: "JBLU", quantity: 19158, price: 3.80, pctNav: 6.02 },
            { ticker: "NBIS", quantity: 700, price: 103.69, pctNav: 6.01 },
            { ticker: "AVAV", quantity: 700, price: 102.89, pctNav: 5.97 },
            { ticker: "AAOI", quantity: 1250, price: 43.97, pctNav: 4.55 },
            { ticker: "VST", quantity: 400, price: 131.26, pctNav: 4.35 },
            { ticker: "USAR", quantity: 7000, price: 7.31, pctNav: 4.24 },
            { ticker: "IREN", quantity: 3000, price: 15.74, pctNav: 3.91 },
            { ticker: "XE", quantity: 4010, price: 9.43, pctNav: 3.13 },
        ],
        shorts: [
            { ticker: "MRNA", quantity: -700, price: 238.50, pctNav: 13.83 },
            { ticker: "KSS", quantity: -6000, price: 27.09, pctNav: 13.47 },
            { ticker: "PANW", quantity: -400, price: 397.76, pctNav: 13.18 },
            { ticker: "ANT", quantity: -1300, price: 110.79, pctNav: 11.93 },
            { ticker: "CIFR", quantity: -18000, price: 6.86, pctNav: 10.22 },
            { ticker: "BE", quantity: -500, price: 227.30, pctNav: 9.42 },
            { ticker: "COHR", quantity: -400, price: 265.96, pctNav: 8.82 },
            { ticker: "NET", quantity: -300, price: 333.61, pctNav: 8.29 },
            { ticker: "RGTI", quantity: -10000, price: 9.89, pctNav: 8.19 },
            { ticker: "XP", quantity: -5000, price: 16.81, pctNav: 6.96 },
            { ticker: "DOCN", quantity: -1000, price: 83.90, pctNav: 6.95 },
            { ticker: "GRRR", quantity: -10000, price: 8.07, pctNav: 6.69 },
            { ticker: "INFQ", quantity: -10000, price: 8.05, pctNav: 6.67 },
            { ticker: "LYFT", quantity: -4000, price: 17.40, pctNav: 5.77 },
            { ticker: "BFLY", quantity: -10000, price: 6.32, pctNav: 5.23 },
            { ticker: "FLNC", quantity: -10000, price: 5.84, pctNav: 4.84 },
        ],
        options: [
            { ticker: "CRWV", contract: "Mar 19 '27 · 70 Call", quantity: 20, price: 4.94, pctNav: 0.82 },
            { ticker: "NVDA", contract: "Jan 15 '27 · 150 Call", quantity: 5, price: 14.98, pctNav: 0.62 },
            { ticker: "NVDA", contract: "Mar 19 '27 · 150 Call", quantity: 2, price: 20.63, pctNav: 0.34 },
            { ticker: "DELL", contract: "Dec 18 '26 · 320 Put", quantity: 1, price: 9.43, pctNav: 0.08 },
            { ticker: "DELL", contract: "Dec 18 '26 · 400 Put", quantity: -15, price: 53.77, pctNav: 6.68 },
        ],
    },
};
