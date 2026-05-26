import React from "react";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Eye,
  Snowflake,
  ShoppingCart,
  Sun,
  Flame,
  ShieldCheck,
  Zap,
  Activity,
  MessageSquare,
  Users,
  Hash,
  Target,
  ArrowUpRight,
  AlertTriangle,
  CircleDot,
  Sparkles,
  Package,
  Mountain,
  Globe,
  Droplets,
  Tag,
} from "lucide-react";

// ----------------------------------------------------------------------------
// Weekly inputs. Edit this block each week. Everything below renders from here.
// All facts are sourced from public reporting through May 2026. Directional reads
// are framed as "signal" or "observed theme."
// ----------------------------------------------------------------------------
const reportData = {
  meta: {
    title: "YETI Weekly Snapshot",
    subtitle: "Outdoor, Cooler & Drinkware Category Intelligence",
    weekOf: "Week of May 26, 2026",
    issue: "Issue 14",
  },

  // Verifiable category stats from public reporting. Sources listed in footer.
  stats: [
    {
      label: "YETI FY26 Sales Guidance",
      value: "7 to 8%",
      caption: "Raised at Q1 2026 earnings (May)",
      delta: "up",
    },
    {
      label: "Owala ESP Search Growth",
      value: "+60%",
      caption: "Fastest-growing 2 years running (ASI Central)",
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
      icon: "droplets",
      tag: "Drinkware",
      title: "Owala captures the functional-lid moment",
      body: "FreeSip drives roughly 87% of Owala revenue, and the brand finished 2025 as the fastest-growing ESP search term for the second year running. The cultural slot Stanley vacated is now Owala's to defend.",
      delta: "up",
    },
    {
      icon: "cart",
      tag: "Channel",
      title: "RTIC's 3,800-door Walmart rollout reshapes mass channel",
      body: "RTIC entered roughly 3,800 Walmart stores in early 2026 with 55 SKUs and is leaning into peak-season promotions. The premium-vs-value cooler debate now plays out on Walmart shelves, not just Amazon.",
      delta: "watch",
    },
    {
      icon: "shield",
      tag: "Margin",
      title: "Tariffs continue to pressure category margins",
      body: "Insulated stainless steel containers have faced effective tariffs as high as 47% on China-sourced product. YETI has shifted roughly 80% of production out of China, but smaller competitors face real margin compression heading into peak.",
      delta: "watch",
    },
    {
      icon: "tag",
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
        "2026 product news is centered on energy drinks and MTN Don't sparkling water, not a major drinkware push",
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
      positioning: "Accessible-price mass-retail tumbler brand, ~$250M in 2024 revenue",
      signal:
        "Entered toddler drinkware at Walmart in 2025 to 2026 with licensed designs; climbing the price ladder",
      threat: "Moderate",
      response:
        "Defend the family and gifting consideration set with curated YETI Junior or family bundle storytelling",
    },
  ],

  marketSignals: [
    {
      icon: "sun",
      title: "Cooler Season Ramp",
      trend: "up",
      bullets: [
        "Memorial Day 2026 promotions ran broadly across Amazon, Walmart, Target, Home Depot, Lowe's",
        "RTIC went aggressive on cooler and drinkware discounting heading into peak",
        "Wholesale outperformed D2C in YETI's Q1 2026, inverting the prior 5-year pattern",
      ],
    },
    {
      icon: "shield",
      title: "Tariff & Supply Chain Pressure",
      trend: "watch",
      bullets: [
        "Effective tariffs on China-sourced insulated containers reached approximately 47%",
        "YETI moved roughly 80% of production to Vietnam, Thailand, Philippines, Mexico",
        "Smaller competitors without sourcing flexibility face real margin and pricing risk",
      ],
    },
    {
      icon: "tag",
      title: "Color & Drop Culture",
      trend: "up",
      bullets: [
        "Ridgeline early-access in January then broader launch in late February 2026",
        "Owala color reveals (Rose Quartz, Beach House, Strawberry Field) drive high view counts",
        "Drops, paracord handles, and lid accessories now drive most engagement velocity",
      ],
    },
  ],

  sentiment: [
    {
      icon: "hash",
      channel: "Reddit (r/YetiCoolers, r/BuyItForLife)",
      tag: "Positive",
      summary:
        "Durability and buy-it-for-life framing remain YETI's strongest moat. Recurring threads continue to debate price vs RTIC, but reliability still wins on long-cycle purchase decisions.",
    },
    {
      icon: "activity",
      channel: "TikTok / Instagram drinkware",
      tag: "Emerging",
      summary:
        "Ridgeline unboxings, cooler hauls, and what's-in-my-bag content sit alongside heavy Owala color reveal engagement. Functional lid demos are a recurring high-view format.",
    },
    {
      icon: "message",
      channel: "TikTok creator sentiment toward Stanley",
      tag: "Negative",
      summary:
        "Why-I-stopped-buying-Stanley content, lid-leak complaints, and switch-to-Owala narratives are a persistent observed theme. Stanley fatigue is real and quantified in search data.",
    },
    {
      icon: "users",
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
      why: "RTIC's 3,800-door Walmart rollout puts a credibly cheaper alternative in front of mass shoppers exactly when YETI is leaning harder on wholesale.",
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
        "Run an H2 2026 storytelling campaign positioning YETI bags as built with Mystery Ranch DNA, designed for YETI systems, with clear cooler plus bag plus drinkware pairings.",
    },
    {
      priority: "P3",
      title: "Use Japan and DACH expansion as a margin-mix lever",
      why: "International is the cleanest growth lane (high teens to 20% expected for 2026) and is less exposed to US tariff-driven pricing pressure.",
      action:
        "Front-load wholesale door expansion and localized color drops in Japan and Germany ahead of Q4 2026, with UK as a proof site for the bags rollout.",
    },
  ],

  bottomLine:
    "YETI enters peak cooler season structurally strong but tactically pressured: tariffs are compressing margin while RTIC and Owala take share at opposite ends of the price ladder. The biggest near-term opportunity is to convert YETI's durability moat into a quarterly drop cadence and a differentiated lid story.",
};

// ----------------------------------------------------------------------------
// Visual helpers
// ----------------------------------------------------------------------------
const iconMap = {
  sun: Sun,
  cart: ShoppingCart,
  shield: ShieldCheck,
  zap: Zap,
  snow: Snowflake,
  flame: Flame,
  hash: Hash,
  users: Users,
  message: MessageSquare,
  activity: Activity,
  mountain: Mountain,
  globe: Globe,
  droplets: Droplets,
  tag: Tag,
};

function getIcon(key, className = "h-5 w-5") {
  const Cmp = iconMap[key] || CircleDot;
  return <Cmp className={className} />;
}

function TrendChip({ trend }) {
  const map = {
    up: {
      label: "Up",
      cls: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
      Icon: TrendingUp,
    },
    down: {
      label: "Down",
      cls: "bg-rose-500/10 text-rose-300 border-rose-500/30",
      Icon: TrendingDown,
    },
    stable: {
      label: "Stable",
      cls: "bg-slate-400/10 text-slate-300 border-slate-400/30",
      Icon: Minus,
    },
    watch: {
      label: "Watch",
      cls: "bg-amber-500/10 text-amber-300 border-amber-500/30",
      Icon: Eye,
    },
  };
  const v = map[trend] || map.stable;
  const { Icon } = v;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide uppercase ${v.cls}`}
    >
      <Icon className="h-3 w-3" />
      {v.label}
    </span>
  );
}

function ThreatPill({ level }) {
  const map = {
    Low: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
    Moderate: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    High: "bg-[#E26A4C]/15 text-[#F4A88E] border-[#E26A4C]/40",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${map[level]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {level}
    </span>
  );
}

function SentimentTag({ tag }) {
  const map = {
    Positive: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
    Mixed: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    Negative: "bg-rose-500/10 text-rose-300 border-rose-500/30",
    Emerging: "bg-sky-500/10 text-sky-300 border-sky-500/30",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${map[tag]}`}
    >
      {tag}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const map = {
    P1: "bg-[#E26A4C] text-white",
    P2: "bg-[#D9C5A6] text-[#1A1410]",
    P3: "bg-slate-700 text-slate-100 border border-slate-600",
  };
  return (
    <span
      className={`inline-flex h-7 w-9 items-center justify-center rounded-md text-[11px] font-bold tracking-wider ${map[priority]}`}
    >
      {priority}
    </span>
  );
}

function SectionHeader({ kicker, title, icon: Icon }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4 border-b border-white/10 pb-3">
      <div className="flex items-center gap-3">
        {Icon ? (
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#E26A4C]/10 text-[#F4A88E] ring-1 ring-[#E26A4C]/30">
            <Icon className="h-4 w-4" />
          </span>
        ) : null}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F4A88E]">
            {kicker}
          </div>
          <h2 className="text-xl font-semibold text-white">{title}</h2>
        </div>
      </div>
    </div>
  );
}

function StatCard({ stat }) {
  const tone = {
    up: "text-emerald-300",
    down: "text-rose-300",
    watch: "text-amber-300",
    stable: "text-slate-300",
  }[stat.delta || "stable"];
  return (
    <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-4 shadow-lg shadow-black/20">
      <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
        {stat.label}
      </div>
      <div className={`mt-2 text-2xl font-semibold leading-none ${tone}`}>
        {stat.value}
      </div>
      <div className="mt-2 text-[11px] leading-snug text-slate-500">
        {stat.caption}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// Main component
// ----------------------------------------------------------------------------
export default function YetiWeeklySnapshot() {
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

  return (
    <div className="min-h-screen bg-[#0E141A] font-sans text-slate-200 antialiased">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
        {/* Header */}
        <header className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#13202A] via-[#0E141A] to-[#0E141A] p-6 shadow-2xl sm:p-8">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#E26A4C]/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-emerald-500/5 blur-3xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E26A4C] text-white shadow-lg shadow-[#E26A4C]/30">
                <Mountain className="h-6 w-6" />
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F4A88E]">
                  {meta.issue} · {meta.weekOf}
                </div>
                <h1 className="mt-1 text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  {meta.title}
                </h1>
                <p className="mt-1 max-w-xl text-sm text-slate-400">
                  {meta.subtitle}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-slate-300">
                <Sparkles className="h-3 w-3 text-[#F4A88E]" />
                Marketing Intelligence Brief
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-slate-300">
                <CircleDot className="h-3 w-3 text-emerald-400" />
                Internal Use
              </span>
            </div>
          </div>
        </header>

        {/* Stat strip */}
        <section className="mt-6">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {stats.map((s, i) => (
              <StatCard key={i} stat={s} />
            ))}
          </div>
        </section>

        {/* 1. Headline News */}
        <section className="mt-10">
          <SectionHeader kicker="01 · Headlines" title="Headline News" icon={Flame} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {headlines.map((h, i) => (
              <article
                key={i}
                className="group relative flex flex-col rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 shadow-lg shadow-black/20 transition hover:border-[#E26A4C]/40"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E26A4C]/15 text-[#F4A88E] ring-1 ring-[#E26A4C]/30">
                    {getIcon(h.icon, "h-4 w-4")}
                  </span>
                  <TrendChip trend={h.delta} />
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  {h.tag}
                </div>
                <h3 className="mt-1 text-base font-semibold leading-snug text-white">
                  {h.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-400">
                  {h.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 2. Competitor Watch */}
        <section className="mt-12">
          <SectionHeader
            kicker="02 · Competitive Landscape"
            title="Competitor Watch"
            icon={Target}
          />
          <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] shadow-lg shadow-black/20">
            {/* Desktop / tablet table */}
            <div className="hidden md:block">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-white/[0.03] text-[11px] uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Brand</th>
                    <th className="px-5 py-3 font-semibold">Positioning</th>
                    <th className="px-5 py-3 font-semibold">Current Signal</th>
                    <th className="px-5 py-3 font-semibold">Threat</th>
                    <th className="px-5 py-3 font-semibold">Suggested YETI Response</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {competitors.map((c, i) => (
                    <tr key={i} className="transition hover:bg-white/[0.03]">
                      <td className="px-5 py-4 align-top">
                        <div className="font-semibold text-white">{c.brand}</div>
                      </td>
                      <td className="px-5 py-4 align-top text-slate-300">
                        {c.positioning}
                      </td>
                      <td className="px-5 py-4 align-top text-slate-400">
                        {c.signal}
                      </td>
                      <td className="px-5 py-4 align-top">
                        <ThreatPill level={c.threat} />
                      </td>
                      <td className="px-5 py-4 align-top text-slate-300">
                        {c.response}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="grid grid-cols-1 gap-3 p-3 md:hidden">
              {competitors.map((c, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="text-base font-semibold text-white">
                      {c.brand}
                    </div>
                    <ThreatPill level={c.threat} />
                  </div>
                  <div className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Positioning
                  </div>
                  <div className="text-sm text-slate-300">{c.positioning}</div>
                  <div className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Signal
                  </div>
                  <div className="text-sm text-slate-300">{c.signal}</div>
                  <div className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    YETI Response
                  </div>
                  <div className="text-sm text-slate-300">{c.response}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Market & Trend Signals */}
        <section className="mt-12">
          <SectionHeader
            kicker="03 · Market Pulse"
            title="Market & Trend Signals"
            icon={Activity}
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {marketSignals.map((m, i) => (
              <article
                key={i}
                className="flex flex-col rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 shadow-lg shadow-black/20"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-200 ring-1 ring-white/10">
                    {getIcon(m.icon, "h-4 w-4")}
                  </span>
                  <TrendChip trend={m.trend} />
                </div>
                <h3 className="text-base font-semibold text-white">{m.title}</h3>
                <ul className="mt-3 space-y-2">
                  {m.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="flex gap-2 text-[13px] leading-relaxed text-slate-400"
                    >
                      <span className="mt-2 inline-block h-1 w-1 flex-shrink-0 rounded-full bg-[#E26A4C]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Social & Sentiment Pulse */}
        <section className="mt-12">
          <SectionHeader
            kicker="04 · Voice of Market"
            title="Social & Sentiment Pulse"
            icon={MessageSquare}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {sentiment.map((s, i) => (
              <article
                key={i}
                className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5 shadow-lg shadow-black/20"
              >
                <div className="flex-shrink-0">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-slate-200 ring-1 ring-white/10">
                    {getIcon(s.icon, "h-4 w-4")}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[13px] font-semibold uppercase tracking-wide text-slate-300">
                      {s.channel}
                    </h3>
                    <SentimentTag tag={s.tag} />
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-400">
                    {s.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Opportunities */}
        <section className="mt-12">
          <SectionHeader
            kicker="05 · Action Plan"
            title="Opportunities for YETI"
            icon={ArrowUpRight}
          />
          <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] shadow-lg shadow-black/20">
            <ul className="divide-y divide-white/5">
              {opportunities.map((o, i) => (
                <li
                  key={i}
                  className="grid grid-cols-1 gap-4 p-5 transition hover:bg-white/[0.03] md:grid-cols-12 md:items-start"
                >
                  <div className="flex items-center gap-3 md:col-span-3">
                    <PriorityBadge priority={o.priority} />
                    <div className="text-sm font-semibold leading-snug text-white">
                      {o.title}
                    </div>
                  </div>
                  <div className="md:col-span-5">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Why it matters
                    </div>
                    <div className="mt-1 text-[13px] leading-relaxed text-slate-300">
                      {o.why}
                    </div>
                  </div>
                  <div className="md:col-span-4">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4A88E]">
                      Suggested action
                    </div>
                    <div className="mt-1 text-[13px] leading-relaxed text-slate-300">
                      {o.action}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bottom Line */}
        <section className="mt-10">
          <div className="relative overflow-hidden rounded-2xl border border-[#E26A4C]/40 bg-gradient-to-br from-[#1F140E] via-[#0E141A] to-[#0E141A] p-6 shadow-2xl sm:p-8">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#E26A4C]/25 blur-3xl" />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex-shrink-0">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E26A4C] text-white shadow-lg shadow-[#E26A4C]/40">
                  <Package className="h-5 w-5" />
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F4A88E]">
                  Bottom Line
                </div>
                <p className="mt-1 text-base leading-relaxed text-white sm:text-lg">
                  {bottomLine}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-5 text-[11px] uppercase tracking-wider text-slate-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-3 w-3 text-slate-500" />
            Sources: YETI Q1 2026 earnings, ASI Central, Modern Retail, Supply Chain Dive, Retail Dive, SGB Media, Adweek, MetricsCart. Signals reflect observed themes.
          </div>
          <div>Prepared for portfolio · {meta.weekOf}</div>
        </footer>
      </div>
    </div>
  );
}
