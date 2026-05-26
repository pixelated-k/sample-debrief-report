import React from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  Eye,
  Sparkles,
  Mountain,
  CircleDot,
} from "lucide-react";

// ----------------------------------------------------------------------------
// Weekly inputs.
// ----------------------------------------------------------------------------
const reportData = {
  meta: {
    title: "YETI Weekly Snapshot",
    subtitle: "Outdoor, Cooler & Drinkware Category Intelligence",
    weekOf: "Week of May 26, 2026",
    issue: "Issue 14",
  },

  stats: [
    {
      label: "YETI FY26 Sales Guidance",
      value: "7 to 8%",
      caption: "Raised at Q1 2026 earnings (May)",
      delta: "up",
      featured: true,
    },
    {
      label: "Owala ESP Search Growth",
      value: "+60%",
      caption: "Fastest growing 2 years running",
      delta: "up",
    },
    {
      label: "Stanley ESP Search",
      value: "-50%",
      caption: "2025 decline vs prior year",
      delta: "down",
    },
    {
      label: "RTIC Walmart Doors",
      value: "3,800",
      caption: "National rollout, early 2026",
      delta: "watch",
    },
  ],

  headlines: [
    {
      tag: "Drinkware",
      title: "Owala captures the functional-lid moment",
      body: "FreeSip drives roughly 87% of Owala revenue, and the brand finished 2025 as the fastest-growing ESP search term for the second year running. The cultural slot Stanley vacated is now Owala's to defend.",
      delta: "up",
    },
    {
      tag: "Channel",
      title: "RTIC's 3,800-door Walmart rollout reshapes mass channel",
      body: "RTIC entered roughly 3,800 Walmart stores in early 2026 with 55 SKUs and is leaning into peak-season promotions. The premium vs value cooler debate now plays out on Walmart shelves, not just Amazon.",
      delta: "watch",
    },
    {
      tag: "Margin",
      title: "Tariffs continue to pressure category margins",
      body: "Insulated stainless steel containers have faced effective tariffs as high as 47% on China-sourced product. YETI has shifted roughly 80% of production out of China, but smaller competitors face real margin compression heading into peak.",
      delta: "watch",
    },
    {
      tag: "Culture",
      title: "Color drops are the new engagement currency",
      body: "Stanley craze fatigue is real, and the category has rotated toward limited color drops, paracord handles, and lid accessories. YETI's Ridgeline early-access launch in early 2026 showed the brand can run this playbook credibly.",
      delta: "up",
    },
  ],

  competitors: [
    {
      brand: "Stanley 1913",
      positioning: "Premium lifestyle brand rooted in food and beverage culture",
      signal:
        "Post-Quencher pivot to cooler bags and global sport partnerships (Messi, Arsenal, PSG); brand heat measurably cooled in 2025",
      threat: "Moderate",
      response:
        "Hold premium drinkware narrative without chasing Stanley's lifestyle pivot, and use cooler-adjacent moments to reinforce YETI's outdoor authority",
    },
    {
      brand: "Owala",
      positioning: "Functional, Gen-Z-coded hydration anchored on the FreeSip lid",
      signal:
        "Walmart shelf visibility climbed from 62% to 92% from 2020 to 2026; color drops drive heavy social engagement",
      threat: "High",
      response:
        "Ship a differentiated, named lid system for the Rambler line and reclaim the functional drinkware conversation in back-to-school and fall",
    },
    {
      brand: "Hydro Flask",
      positioning: "Legacy hydration brand inside Helen of Troy's portfolio",
      signal:
        "Parent Home & Outdoor segment sales fell 13.7% in Q2 FY26; management cited tariff and demand softness",
      threat: "Low",
      response:
        "Monitor for clearance and price-action signals, no immediate competitive push required",
    },
    {
      brand: "Liquid Death",
      positioning: "Punk-coded beverage brand with branded drinkware as community merch",
      signal:
        "2026 product news centered on energy drinks and MTN Don't sparkling water, not a major drinkware push",
      threat: "Low",
      response:
        "Treat as cultural signal not category threat; watch for collab opportunities in adjacencies",
    },
    {
      brand: "RTIC",
      positioning: "Value cooler challenger priced roughly 30 to 40% below YETI",
      signal:
        "3,800-door Walmart entry early 2026; promoted 20% off hard, 25% off soft, 40% off drinkware for Memorial Day",
      threat: "High",
      response:
        "Build a why-YETI cooler comparison engine around ice retention, warranty, and made-where messaging seeded into peak retail moments",
    },
    {
      brand: "Brumate",
      positioning: "Design-led drinkware with novel form factors and color drops",
      signal:
        "Vibe Check drop in May 2026; 10 Years Strong milestone framing and growing share with women 25 to 40",
      threat: "Moderate",
      response:
        "Reinforce YETI's all-day outdoor utility narrative against Brumate's bar and entertaining lane",
    },
    {
      brand: "Corkcicle",
      positioning: "Design-forward gifting drinkware with licensed collabs",
      signal:
        "Continued partnership-driven drops (Disney100, Rifle Paper Co.); observed signs of brand pressure on headcount",
      threat: "Low",
      response:
        "Plays a different gifting lane; monitor for partnership ideas YETI can credibly own",
    },
    {
      brand: "Simple Modern",
      positioning: "Accessible-price mass-retail tumbler brand (~$250M in 2024 revenue)",
      signal:
        "Entered toddler drinkware at Walmart in 2025 to 2026 with licensed designs; climbing the price ladder",
      threat: "Moderate",
      response:
        "Defend the family and gifting consideration set with curated YETI Junior or family bundle storytelling",
    },
  ],

  marketSignals: [
    {
      title: "Cooler Season Ramp",
      trend: "up",
      bullets: [
        "Memorial Day 2026 promotions ran broadly across Amazon, Walmart, Target, Home Depot, Lowe's",
        "RTIC went aggressive on cooler and drinkware discounting heading into peak",
        "Wholesale outperformed D2C in YETI's Q1 2026, inverting the prior 5-year pattern",
      ],
    },
    {
      title: "Tariff & Supply Chain Pressure",
      trend: "watch",
      bullets: [
        "Effective tariffs on China-sourced insulated containers reached approximately 47%",
        "YETI moved roughly 80% of production to Vietnam, Thailand, Philippines, Mexico",
        "Smaller competitors without sourcing flexibility face real margin and pricing risk",
      ],
    },
    {
      title: "Color & Drop Culture",
      trend: "up",
      bullets: [
        "Ridgeline early-access in January, broader launch in late February 2026",
        "Owala color reveals (Rose Quartz, Beach House, Strawberry Field) drive high view counts",
        "Drops, paracord handles, and lid accessories now drive most engagement velocity",
      ],
    },
  ],

  sentiment: [
    {
      channel: "Reddit (r/YetiCoolers, r/BuyItForLife)",
      tag: "Positive",
      summary:
        "Durability and buy-it-for-life framing remain YETI's strongest moat. Recurring threads debate price vs RTIC, but reliability still wins on long-cycle purchase decisions.",
    },
    {
      channel: "TikTok & Instagram drinkware",
      tag: "Emerging",
      summary:
        "Ridgeline unboxings, cooler hauls, and what's-in-my-bag content sit alongside heavy Owala color reveal engagement. Functional lid demos are a recurring high-view format.",
    },
    {
      channel: "TikTok creator sentiment toward Stanley",
      tag: "Negative",
      summary:
        "Why-I-stopped-buying-Stanley content, lid-leak complaints, and switch-to-Owala narratives are a persistent observed theme. Stanley fatigue is real and quantified in search data.",
    },
    {
      channel: "LinkedIn retail and buyer chatter",
      tag: "Mixed",
      summary:
        "Tariff pass-through, wholesale rebalancing, and the RTIC Walmart rollout are being discussed as a category-level event. Buyers are recalibrating private-label and challenger shelf space.",
    },
  ],

  opportunities: [
    {
      priority: "P1",
      title: "Own the functional lid conversation",
      why: "Owala's ascent is built on the FreeSip lid as a single hero feature, and the Rambler line is increasingly perceived as a great vessel with a generic lid.",
      action:
        "Ship a differentiated, named lid system (one-handed, leakproof, dishwasher-safe) and market it as a standalone hero in back-to-school and fall 2026.",
    },
    {
      priority: "P1",
      title: "Defend the cooler premium against RTIC at Walmart",
      why: "RTIC's 3,800-door rollout puts a credibly cheaper alternative in front of mass shoppers exactly when YETI is leaning harder on wholesale.",
      action:
        "Build a why-YETI cooler comparison engine (ice retention, warranty, made-where messaging) and seed it into Memorial Day, July 4, and Labor Day retail moments.",
    },
    {
      priority: "P2",
      title: "Make color drops a quarterly cultural event",
      why: "Color drops are the engagement mechanic of the category in 2026, and Ridgeline showed YETI can run the early-access drop playbook credibly.",
      action:
        "Commit to a public quarterly color calendar with creator partners and waitlist mechanics, elevated above Owala and Stanley executions.",
    },
    {
      priority: "P2",
      title: "Clarify the bags narrative",
      why: "Mystery Ranch coverage has produced both bullish and phase-out rumor cycles, and Ranchero is the first true integrated product launch.",
      action:
        "Run an H2 2026 campaign positioning YETI bags as built with Mystery Ranch DNA, designed for YETI systems, with clear cooler plus bag plus drinkware pairings.",
    },
    {
      priority: "P3",
      title: "Use Japan and DACH as a margin-mix lever",
      why: "International is the cleanest growth lane (high teens to 20% expected for 2026) and is less exposed to US tariff-driven pricing pressure.",
      action:
        "Front-load wholesale door expansion and localized color drops in Japan and Germany ahead of Q4 2026, with UK as a proof site for the bags rollout.",
    },
  ],

  bottomLine:
    "YETI enters peak cooler season structurally strong but tactically pressured: tariffs are compressing margin while RTIC and Owala take share at opposite ends of the price ladder. The biggest near-term opportunity is to convert YETI's durability moat into a quarterly drop cadence and a differentiated lid story.",
};

// ----------------------------------------------------------------------------
// Visual helpers — refined indicator pattern: small dot + uppercase ink text,
// no saturated pill backgrounds.
// ----------------------------------------------------------------------------
const toneStyles = {
  up: { dot: "bg-[#5F7355]", text: "text-[#4A5C42]", Icon: ArrowUpRight, label: "Up" },
  down: { dot: "bg-[#A23E2A]", text: "text-[#7A2E1F]", Icon: ArrowDownRight, label: "Down" },
  watch: { dot: "bg-[#A88240]", text: "text-[#6F5326]", Icon: Eye, label: "Watch" },
  stable: { dot: "bg-[#8A847E]", text: "text-[#5A5450]", Icon: ArrowRight, label: "Stable" },
};

function TrendMark({ trend, withIcon = false }) {
  const v = toneStyles[trend] || toneStyles.stable;
  return (
    <span className={`inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] ${v.text}`}>
      {withIcon ? (
        <v.Icon className="h-3 w-3" strokeWidth={2.25} />
      ) : (
        <span className={`h-1.5 w-1.5 rounded-full ${v.dot}`} />
      )}
      {v.label}
    </span>
  );
}

function ThreatMark({ level }) {
  const map = {
    Low: { dot: "bg-[#5F7355]", text: "text-[#4A5C42]" },
    Moderate: { dot: "bg-[#A88240]", text: "text-[#6F5326]" },
    High: { dot: "bg-[#B5462C]", text: "text-[#8A2E1A]" },
  };
  const v = map[level] || map.Moderate;
  return (
    <span className={`inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] ${v.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${v.dot}`} />
      {level}
    </span>
  );
}

function SentimentMark({ tag }) {
  const map = {
    Positive: { dot: "bg-[#5F7355]", text: "text-[#4A5C42]" },
    Mixed: { dot: "bg-[#A88240]", text: "text-[#6F5326]" },
    Negative: { dot: "bg-[#B5462C]", text: "text-[#8A2E1A]" },
    Emerging: { dot: "bg-[#5B6B7C]", text: "text-[#3F4C5A]" },
  };
  const v = map[tag] || map.Mixed;
  return (
    <span className={`inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] ${v.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${v.dot}`} />
      {tag}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const map = {
    P1: "bg-[#B5462C] text-white",
    P2: "bg-[#1C1A17] text-white",
    P3: "bg-transparent text-[#5A5450] border border-[#C7BFAF]",
  };
  return (
    <span className={`inline-flex h-7 w-9 items-center justify-center rounded text-[11px] font-semibold tracking-[0.1em] ${map[priority]}`}>
      {priority}
    </span>
  );
}

function SectionHeader({ kicker, title }) {
  return (
    <div className="mb-7">
      <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A2E1A]">
        {kicker}
      </div>
      <h2 className="mt-2 text-[28px] font-semibold leading-[1.1] tracking-tight text-[#1C1A17] sm:text-[32px]">
        {title}
      </h2>
      <div className="mt-5 h-px w-full bg-[#1C1A17]/10" />
    </div>
  );
}

// ----------------------------------------------------------------------------
// Main component
// ----------------------------------------------------------------------------
export default function YetiSnapshotLight() {
  const {
    meta,
    stats,
    headlines,
    competitors,
    marketSignals,
    sentiment,
    opportunities,
    bottomLine,
  } = reportData;

  const featuredStat = stats.find((s) => s.featured) || stats[0];
  const otherStats = stats.filter((s) => s !== featuredStat);

  return (
    <div className="min-h-screen bg-[#FAF7F2] font-sans text-[#1C1A17] antialiased">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-10 sm:py-16">
        {/* Header */}
        <header>
          <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A2E1A]">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-[#B5462C] text-white">
              <Mountain className="h-3 w-3" strokeWidth={2.25} />
            </span>
            <span>{meta.issue}</span>
            <span className="h-px w-4 bg-[#8A2E1A]/40" />
            <span>{meta.weekOf}</span>
          </div>
          <h1 className="mt-5 text-[40px] font-semibold leading-[1.04] tracking-[-0.01em] text-[#1C1A17] sm:text-[56px]">
            {meta.title}
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#5A5450] sm:text-[18px]">
            {meta.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.18em] text-[#5A5450]">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Sparkles className="h-3 w-3 text-[#B5462C]" strokeWidth={2.25} />
              Marketing Intelligence Brief
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <CircleDot className="h-3 w-3 text-[#5F7355]" strokeWidth={2.25} />
              Internal Use
            </span>
          </div>
        </header>

        {/* Stat strip — asymmetric, no card chrome */}
        <section className="mt-14">
          <div className="h-px w-full bg-[#1C1A17]/12" />
          <div className="grid grid-cols-1 gap-10 py-8 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5A5450]">
                {featuredStat.label}
              </div>
              <div className="mt-3 flex items-baseline gap-3">
                <div className="text-[56px] font-semibold leading-none tracking-[-0.02em] text-[#1C1A17]">
                  {featuredStat.value}
                </div>
                <TrendMark trend={featuredStat.delta} withIcon />
              </div>
              <div className="mt-3 text-[13px] leading-snug text-[#5A5450]">
                {featuredStat.caption}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6 lg:col-span-3">
              {otherStats.map((s, i) => (
                <div key={i}>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5A5450]">
                    {s.label}
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <div className="text-[28px] font-semibold leading-none tracking-tight text-[#1C1A17]">
                      {s.value}
                    </div>
                    <TrendMark trend={s.delta} />
                  </div>
                  <div className="mt-2 text-[12px] leading-snug text-[#5A5450]">
                    {s.caption}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="h-px w-full bg-[#1C1A17]/12" />
        </section>

        {/* 1. Headline News */}
        <section className="mt-16">
          <SectionHeader kicker="01 · Headlines" title="Headline News" />
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
            {headlines.map((h, i) => (
              <article key={i} className="flex flex-col">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A2E1A]">
                    {h.tag}
                  </div>
                  <TrendMark trend={h.delta} />
                </div>
                <h3 className="mt-3 text-[20px] font-semibold leading-[1.2] tracking-tight text-[#1C1A17]">
                  {h.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4A463F]">
                  {h.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 2. Competitor Watch */}
        <section className="mt-20">
          <SectionHeader kicker="02 · Competitive Landscape" title="Competitor Watch" />
          <div className="overflow-hidden rounded-md border border-[#1C1A17]/10 bg-white">
            <div className="hidden md:block">
              <table className="min-w-full text-left text-[14px]">
                <thead className="border-b border-[#1C1A17]/10 text-[10px] uppercase tracking-[0.18em] text-[#5A5450]">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Brand</th>
                    <th className="px-5 py-4 font-semibold">Positioning</th>
                    <th className="px-5 py-4 font-semibold">Current Signal</th>
                    <th className="px-5 py-4 font-semibold">Threat</th>
                    <th className="px-5 py-4 font-semibold">Suggested YETI Response</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1C1A17]/8">
                  {competitors.map((c, i) => (
                    <tr key={i} className="transition hover:bg-[#FAF7F2]/60">
                      <td className="px-5 py-5 align-top">
                        <div className="font-semibold tracking-tight text-[#1C1A17]">
                          {c.brand}
                        </div>
                      </td>
                      <td className="px-5 py-5 align-top text-[#4A463F]">
                        {c.positioning}
                      </td>
                      <td className="px-5 py-5 align-top text-[#5A5450]">
                        {c.signal}
                      </td>
                      <td className="px-5 py-5 align-top">
                        <ThreatMark level={c.threat} />
                      </td>
                      <td className="px-5 py-5 align-top text-[#4A463F]">
                        {c.response}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 gap-3 p-3 md:hidden">
              {competitors.map((c, i) => (
                <div key={i} className="rounded border border-[#1C1A17]/10 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <div className="text-base font-semibold tracking-tight text-[#1C1A17]">
                      {c.brand}
                    </div>
                    <ThreatMark level={c.threat} />
                  </div>
                  <div className="mt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5A5450]">
                    Positioning
                  </div>
                  <div className="text-sm text-[#4A463F]">{c.positioning}</div>
                  <div className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5A5450]">
                    Signal
                  </div>
                  <div className="text-sm text-[#4A463F]">{c.signal}</div>
                  <div className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5A5450]">
                    YETI Response
                  </div>
                  <div className="text-sm text-[#4A463F]">{c.response}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Market & Trend Signals */}
        <section className="mt-20">
          <SectionHeader kicker="03 · Market Pulse" title="Market & Trend Signals" />
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
            {marketSignals.map((m, i) => (
              <article key={i} className="border-t border-[#1C1A17]/15 pt-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-[#1C1A17]">
                    {m.title}
                  </h3>
                  <TrendMark trend={m.trend} />
                </div>
                <ul className="mt-4 space-y-3">
                  {m.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3 text-[14px] leading-relaxed text-[#4A463F]">
                      <span className="mt-[10px] inline-block h-[2px] w-3 flex-shrink-0 bg-[#B5462C]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Social & Sentiment Pulse */}
        <section className="mt-20">
          <SectionHeader kicker="04 · Voice of Market" title="Social & Sentiment Pulse" />
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
            {sentiment.map((s, i) => (
              <article key={i} className="border-t border-[#1C1A17]/15 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#1C1A17]">
                    {s.channel}
                  </h3>
                  <SentimentMark tag={s.tag} />
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4A463F]">
                  {s.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Opportunities */}
        <section className="mt-20">
          <SectionHeader kicker="05 · Action Plan" title="Opportunities for YETI" />
          <div className="overflow-hidden rounded-md border border-[#1C1A17]/10 bg-white">
            <ul className="divide-y divide-[#1C1A17]/10">
              {opportunities.map((o, i) => (
                <li
                  key={i}
                  className="grid grid-cols-1 gap-5 p-6 transition hover:bg-[#FAF7F2]/60 md:grid-cols-12 md:items-start md:gap-8"
                >
                  <div className="flex items-center gap-3 md:col-span-3">
                    <PriorityBadge priority={o.priority} />
                    <div className="text-[15px] font-semibold leading-snug tracking-tight text-[#1C1A17]">
                      {o.title}
                    </div>
                  </div>
                  <div className="md:col-span-5">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5A5450]">
                      Why it matters
                    </div>
                    <div className="mt-2 text-[14px] leading-relaxed text-[#4A463F]">
                      {o.why}
                    </div>
                  </div>
                  <div className="md:col-span-4">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A2E1A]">
                      Suggested action
                    </div>
                    <div className="mt-2 text-[14px] leading-relaxed text-[#4A463F]">
                      {o.action}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bottom Line */}
        <section className="mt-14">
          <div className="border-l-2 border-[#B5462C] pl-6 sm:pl-8">
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A2E1A]">
              Bottom Line
            </div>
            <p className="mt-3 max-w-3xl text-[20px] leading-[1.45] tracking-tight text-[#1C1A17] sm:text-[22px]">
              {bottomLine}
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-[#1C1A17]/10 pt-6 text-[10px] uppercase tracking-[0.18em] text-[#5A5450] sm:flex-row sm:items-center">
          <div>
            Sources: YETI Q1 2026 earnings · ASI Central · Modern Retail · Supply Chain Dive · Retail Dive · SGB Media · Adweek · MetricsCart
          </div>
          <div>Prepared for portfolio · {meta.weekOf}</div>
        </footer>
      </div>
    </div>
  );
}
