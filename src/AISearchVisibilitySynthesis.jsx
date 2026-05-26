import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
  Legend,
  LabelList,
} from "recharts";

// ----------------------------------------------------------------------------
// Anonymized AI search visibility data. Findings reflect a real five-property
// audit; brand names changed for privacy.
// ----------------------------------------------------------------------------
const reportData = {
  meta: {
    eyebrow: "AI Search Visibility Synthesis · Companion",
    title: "How the portfolio shows up when guests ask AI",
    intro:
      "When travelers ask ChatGPT, Claude, or Gemini where to stay, what shows up? This is a working synthesis from a five-property sample, run across three major AI engines. The findings are framed as opportunities. The portfolio has a clear and compelling path to greater AI visibility, and the patterns across properties point to where to start.",
    preparedBy: "Kate Porter",
    privacy:
      "Findings reflect a real five-property audit. Brand names have been changed for privacy. Methodology and data are unchanged.",
    properties:
      "Top Beach Vacations · Hearthstone Cabin Rentals · Bluebonnet Lodging · Atlantic Crest Vacations / Atlantic Coast Rentals · Pacific Crest Vacation Homes",
    method:
      "Ten queries per property, run across Anthropic Claude (claude-sonnet-4-5), OpenAI (gpt-4o), and Google Gemini (gemini-2.5-flash), for a total of 150 query-engine pairs. Queries sampled across four categories: discovery, inventory, comparison, and brand-direct. Brand mentions and domain citations measured via deterministic substring matching on response text.",
    runningTitle: "Compass Rentals AI Search Visibility Synthesis",
  },

  coverageByProperty: [
    { name: "Atlantic Crest", short: "Atlantic\nCrest", value: 27 },
    { name: "Bluebonnet", short: "Bluebonnet", value: 27 },
    { name: "Hearthstone", short: "Hearthstone", value: 23 },
    { name: "Pacific Crest", short: "Pacific\nCrest", value: 20 },
    { name: "Top Beach", short: "Top Beach", value: 17 },
  ],

  coverageByCategory: [
    { name: "Brand-direct (name in query)", value: 93 },
    { name: "Comparison (vs Airbnb etc.)", value: 7 },
    { name: "Inventory (amenity-specific)", value: 7 },
    { name: "Discovery (high-intent)", value: 5 },
  ],

  coverageByEngine: [
    { property: "Atlantic Crest", Anthropic: 60, OpenAI: 10, Gemini: 10 },
    { property: "Bluebonnet", Anthropic: 20, OpenAI: 40, Gemini: 20 },
    { property: "Hearthstone", Anthropic: 20, OpenAI: 30, Gemini: 20 },
    { property: "Pacific Crest", Anthropic: 20, OpenAI: 20, Gemini: 20 },
    { property: "Top Beach", Anthropic: 10, OpenAI: 20, Gemini: 20 },
  ],

  patterns: [
    {
      number: "01",
      title: "Brand-direct visibility is a foundation, not the goal",
      body: "Every brand in the portfolio is recognized when its name appears in the question. Four of five properties hit 100% on brand-direct queries; the fifth hit 67%. This is real, durable progress that many regional vacation rental brands haven't yet earned, and it's the foundation everything else builds on.",
      why: "The work to extend this recognition into discovery and comparison queries is the same work for every property. Structured data, content guides, and third-party citations. Solving it once, with a shared template approach, means every brand benefits as new content is published. The brand-direct foundation makes this faster than starting from zero.",
    },
    {
      number: "02",
      title: "Discovery queries are the unmet opportunity",
      body: "Across the portfolio, discovery query coverage averages 5%. Out of 38 high-intent discovery queries (questions like \"Best vacation rentals in the Smoky Mountains\" or \"Where to stay near the beach in San Diego\"), only two surfaced any portfolio brand. The remainder defaulted to Airbnb, Vrbo, or regional competitors.",
      why: "Discovery queries are the moment a traveler chooses where to stay, before they know the brand, before they pick a booking platform. AI engines surface answers based on authoritative, prose-rich content (long-form destination guides, \"best of\" lists, comparison articles). A coordinated content effort across the portfolio, using one template across five destination markets on a monthly cadence, would address this gap without each brand rebuilding the same playbook independently.",
    },
    {
      number: "03",
      title: "Domain citations are nearly absent",
      body: "Across all 150 query-engine pairs in the audit, only 3 included a domain citation (all on Atlantic Crest). Even when AI engines mentioned a brand by name, they almost never linked to that brand's website. This is a structured-data and authority problem, not a content problem.",
      why: "AI engines cite URLs they encounter repeatedly in trustworthy, structured contexts. The fix is twofold: on-site, implement Organization and LodgingBusiness schema across all five domains; off-site, earn mentions and links in destination publications, \"best of\" directories, and Google Business Profiles. This is one of the highest-leverage moves available because it's a quick technical lift with compounding benefits across every engine and every property.",
    },
    {
      number: "04",
      title: "Airbnb and Vrbo dominate the conversation",
      body: "Airbnb appeared in 73 responses across the portfolio audit. Vrbo appeared in 50. When a traveler asks AI for a vacation rental recommendation in any of these five markets, the answer almost always includes the OTAs, and often only the OTAs. This is the competitive landscape at the AI layer.",
      why: "The portfolio isn't just competing with regional rental companies for AI visibility. It's competing with the OTAs themselves. The good news is that OTAs are generic answers; regional rental companies can offer something they can't (local expertise, no service fees, properties not listed on Airbnb). A coordinated \"book direct vs Airbnb\" content strategy across all five brands would directly target this competitive moment, and it's exactly the kind of comparative content AI engines are looking for when they answer comparison queries.",
    },
    {
      number: "05",
      title: "Brand naming clarity is a real strategic input",
      body: "Two properties surface a structural naming question worth flagging. Top Beach Vacations has a brand name that is also a generic descriptive phrase. When Anthropic was asked \"What is Top Beach Vacations?\", it interpreted the question literally and returned a list of tropical destinations. Atlantic Crest Vacations operates under two names (Atlantic Crest Vacations and Atlantic Coast Rentals), which splits entity recognition across the engines.",
      why: "AI engines build entity graphs from consistent, repeated signals. Brand names that read as generic phrases or that operate under multiple identities take longer to establish in those graphs. This is a strategic question (possibly even a brand naming question) that any portfolio operator would want to weigh in on before investing heavily in content downstream. Worth surfacing before content production starts, not after.",
    },
  ],

  properties: [
    {
      brand: "Atlantic Crest Vacations / Atlantic Coast Rentals",
      coverage: "27% combined coverage",
      location: "Outer Banks, NC",
      domain: "atlanticcrestvacations.com",
      working:
        "The portfolio leader. Anthropic recognizes the brand in 60% of queries, including discovery, inventory, and comparison categories, which is the strongest performance in the portfolio. The brand also earned the audit's only domain citations.",
      opportunity:
        "The dual brand identity (Atlantic Crest Vacations and Atlantic Coast Rentals) splits entity recognition across engines. Choosing a primary name and using it consistently across the site, schema, and third-party profiles would consolidate the brand graph that already exists on Anthropic and extend it to OpenAI and Gemini.",
    },
    {
      brand: "Bluebonnet Lodging",
      coverage: "27% combined coverage",
      location: "Texas Hill Country",
      domain: "bluebonnetlodging.com",
      working:
        "The portfolio's strongest OpenAI performance (40% coverage). All three engines recognize the brand on direct queries, and OpenAI surfaces it on a meaningful share of discovery and inventory queries.",
      opportunity:
        "Anthropic and Gemini coverage lags considerably behind OpenAI. The brand has earned recognition in one engine's training data but not yet the others. Authoritative destination guides for Wimberley, Fredericksburg, and Dripping Springs, published on the main site rather than the blog, would build the kind of citable content all three engines can index.",
    },
    {
      brand: "Hearthstone Cabin Rentals",
      coverage: "23% combined coverage",
      location: "Smoky Mountains",
      domain: "hearthstonecabins.com",
      working:
        "All three engines recognize the brand on direct queries, and OpenAI surfaces it on the \"Smoky Mountain cabin rental companies\" discovery query, which is the kind of high-intent moment that drives new bookings.",
      opportunity:
        "The competitor Pine Hollow Cabins appears in 10 responses across the audit, twice as many as Hearthstone. Both companies operate in the same Smoky Mountain market, so this is a competitive content gap rather than a market-size issue. A \"Best Smoky Mountain cabin rental companies\" comparison page that names Hearthstone in the opening paragraph would directly address the queries where this gap shows up.",
    },
    {
      brand: "Pacific Crest Vacation Homes",
      coverage: "20% combined coverage",
      location: "San Diego",
      domain: "pacificcrestvacationhomes.com",
      working:
        "All three engines recognize the brand on direct queries with consistent confidence. The Mission Beach landing page metadata is well-targeted (separate finding from the UX audit), giving the brand a head start on neighborhood-specific discovery.",
      opportunity:
        "OpenAI confuses the brand with the unrelated Pacific Crest Trail apparel line. This is an entity-disambiguation issue that's solvable with consistent \"Pacific Crest Vacation Homes\" (full name) usage in schema, About-page copy, and third-party listings. Pairing the brand name with \"San Diego beach rental company\" in structured data signals should clarify the entity in future training cycles.",
    },
    {
      brand: "Top Beach Vacations",
      coverage: "17% combined coverage",
      location: "Florida Gulf Coast / Emerald Coast",
      domain: "topbeachvacations.com",
      working:
        "OpenAI and Gemini both correctly identify the brand on direct queries, including describing it as a vacation rental management company in the Destin/30A area.",
      opportunity:
        "The brand name is also a generic descriptive phrase (\"top beach vacations\"), which means AI engines often interpret the question literally and return a list of tropical destinations rather than recognizing it as a company. This is a real strategic question worth surfacing: a tagline or modifier (e.g., \"Top Beach Vacations Rentals\" or \"TBV Rentals\") used consistently in schema and third-party listings could meaningfully accelerate entity disambiguation. This isn't a fix that lives only in marketing. It's a brand decision that has compounding visibility consequences.",
    },
  ],

  closing: {
    title: "Where this could go from here",
    intro:
      "The audit you're reading was produced by a system that runs ten structured queries against three AI engines for each property (150 query-engine pairs in total) and outputs a structured report. The same system can run monthly across the portfolio with a single command, or weekly during peak booking seasons.",
    impacts: [
      {
        title: "Trends become visible.",
        body: "Coverage isn't a one-time number. As AI engines retrain on new web content, the audit captures that change. A property that sits at 17% today and 35% in six months is a measurable signal that content investment is working.",
      },
      {
        title: "Strategic decisions get faster feedback.",
        body: "When the portfolio rolls out a new content template across five properties, the audit shows which engines respond to it first. That feedback loop is faster and more diagnostic than waiting for organic traffic data to settle.",
      },
      {
        title: "Competitive landscape stays current.",
        body: "AI engines are surfacing different competitors in different quarters. The audit captures who's gaining ground and who's losing it across the same queries. Useful intelligence for any portfolio operator deciding where to invest.",
      },
    ],
    pullQuote:
      "AI search is becoming the new top of funnel. The portfolio has earned baseline recognition, and that's the work that's already paid off. The opportunity now is to extend that recognition into the moments where guests are still deciding where to stay.",
    signature: {
      name: "Kate Porter",
      title: "",
    },
  },
};

// ----------------------------------------------------------------------------
// Visual primitives
// ----------------------------------------------------------------------------
const TEAL = "#0F4548";
const TEAL_MID = "#2D6A6E";
const TEAL_LIGHT = "#A8C7C5";
const TEAL_BG = "#E8F0EE";
const INK = "#0B1717";
const MUTED = "#5C6A6B";
const BORDER = "#D9DEDC";

function Eyebrow({ children }) {
  return (
    <div className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: TEAL }}>
      {children}
    </div>
  );
}

function PullQuote({ children }) {
  return (
    <blockquote
      className="my-8 rounded-sm border-l-4 px-6 py-5 italic"
      style={{ background: TEAL_BG, borderLeftColor: TEAL, color: INK }}
    >
      <p className="text-[17px] leading-[1.55]">"{children}"</p>
    </blockquote>
  );
}

function FootRule({ label }) {
  return (
    <div
      className="mt-16 flex items-center justify-between border-t pt-4 text-[10px] uppercase tracking-[0.18em]"
      style={{ color: MUTED, borderTopColor: BORDER }}
    >
      <span>{label}</span>
      <span>Prepared by Kate Porter</span>
    </div>
  );
}

function ChartCaption({ children }) {
  return (
    <p className="mt-3 text-[12.5px] leading-[1.6] italic" style={{ color: MUTED }}>
      {children}
    </p>
  );
}

// ----------------------------------------------------------------------------
// Charts
// ----------------------------------------------------------------------------
function CoverageByPropertyChart({ data }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 24, right: 16, left: 0, bottom: 16 }}>
          <CartesianGrid stroke={BORDER} vertical={false} />
          <XAxis
            dataKey="short"
            stroke={MUTED}
            tick={{ fontSize: 11, fill: MUTED }}
            axisLine={{ stroke: BORDER }}
            tickLine={false}
            interval={0}
          />
          <YAxis
            stroke={MUTED}
            tick={{ fontSize: 11, fill: MUTED }}
            axisLine={{ stroke: BORDER }}
            tickLine={false}
            domain={[0, 40]}
            label={{
              value: "Combined AI visibility (% of queries)",
              angle: -90,
              position: "insideLeft",
              fill: MUTED,
              fontSize: 11,
              style: { textAnchor: "middle" },
            }}
          />
          <Bar dataKey="value" fill={TEAL} radius={[2, 2, 0, 0]}>
            <LabelList
              dataKey="value"
              position="top"
              formatter={(v) => `${v}%`}
              style={{ fill: INK, fontSize: 12, fontWeight: 600 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function CoverageByCategoryChart({ data }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 16, right: 56, left: 80, bottom: 16 }}
        >
          <CartesianGrid stroke={BORDER} horizontal={false} />
          <XAxis
            type="number"
            stroke={MUTED}
            tick={{ fontSize: 11, fill: MUTED }}
            axisLine={{ stroke: BORDER }}
            tickLine={false}
            domain={[0, 100]}
            label={{
              value: "Average coverage across the portfolio",
              position: "insideBottom",
              offset: -8,
              fill: MUTED,
              fontSize: 11,
            }}
          />
          <YAxis
            type="category"
            dataKey="name"
            stroke={MUTED}
            tick={{ fontSize: 11, fill: MUTED }}
            axisLine={{ stroke: BORDER }}
            tickLine={false}
            width={170}
          />
          <Bar dataKey="value" radius={[0, 2, 2, 0]}>
            {data.map((entry, i) => (
              <Cell key={i} fill={i === 0 ? TEAL : TEAL_LIGHT} />
            ))}
            <LabelList
              dataKey="value"
              position="right"
              formatter={(v) => `${v}%`}
              style={{ fill: INK, fontSize: 12, fontWeight: 600 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function CoverageByEngineChart({ data }) {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 24, right: 16, left: 0, bottom: 16 }}>
          <CartesianGrid stroke={BORDER} vertical={false} />
          <XAxis
            dataKey="property"
            stroke={MUTED}
            tick={{ fontSize: 11, fill: MUTED }}
            axisLine={{ stroke: BORDER }}
            tickLine={false}
            interval={0}
          />
          <YAxis
            stroke={MUTED}
            tick={{ fontSize: 11, fill: MUTED }}
            axisLine={{ stroke: BORDER }}
            tickLine={false}
            domain={[0, 70]}
            label={{
              value: "Coverage (% of queries)",
              angle: -90,
              position: "insideLeft",
              fill: MUTED,
              fontSize: 11,
              style: { textAnchor: "middle" },
            }}
          />
          <Legend
            iconType="square"
            wrapperStyle={{ fontSize: 11, color: MUTED, paddingBottom: 8 }}
          />
          <Bar dataKey="Anthropic" fill={TEAL} radius={[2, 2, 0, 0]} />
          <Bar dataKey="OpenAI" fill={TEAL_MID} radius={[2, 2, 0, 0]} />
          <Bar dataKey="Gemini" fill={TEAL_LIGHT} radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ----------------------------------------------------------------------------
// Report
// ----------------------------------------------------------------------------
export default function AISearchVisibilitySynthesis() {
  const {
    meta,
    coverageByProperty,
    coverageByCategory,
    coverageByEngine,
    patterns,
    properties,
    closing,
  } = reportData;

  return (
    <div className="min-h-screen bg-white font-sans antialiased" style={{ color: INK }}>
      <div className="h-12 w-full" style={{ background: TEAL }} />

      <div className="mx-auto max-w-3xl px-6 py-14 sm:px-8 sm:py-20">
        {/* Cover */}
        <header>
          <Eyebrow>{meta.eyebrow}</Eyebrow>
          <h1 className="mt-6 text-[36px] font-semibold leading-[1.1] tracking-tight sm:text-[44px]">
            {meta.title}
          </h1>
          <p className="mt-5 text-[16px] leading-[1.6]" style={{ color: MUTED }}>
            {meta.intro}
          </p>

          <div className="mt-10 mb-8 h-px w-72" style={{ background: TEAL, opacity: 0.7 }} />

          <div className="space-y-5 text-[14px] leading-[1.55]">
            <div>
              <Eyebrow>Prepared by</Eyebrow>
              <div className="mt-1 font-semibold">{meta.preparedBy}</div>
            </div>
            <div>
              <Eyebrow>Privacy notice</Eyebrow>
              <div className="mt-1 italic" style={{ color: MUTED }}>
                {meta.privacy}
              </div>
            </div>
            <div>
              <Eyebrow>Properties in this sample</Eyebrow>
              <div className="mt-1" style={{ color: MUTED }}>
                {meta.properties}
              </div>
            </div>
            <div>
              <Eyebrow>Method</Eyebrow>
              <div className="mt-1" style={{ color: MUTED }}>
                {meta.method}
              </div>
            </div>
          </div>
          <FootRule label={meta.runningTitle} />
        </header>

        {/* Executive Summary */}
        <section className="mt-20">
          <Eyebrow>Executive Summary</Eyebrow>
          <h2 className="mt-3 text-[32px] font-semibold leading-[1.15] tracking-tight">
            The headline finding, in one chart
          </h2>
          <p className="mt-5 text-[15px] leading-[1.7]" style={{ color: MUTED }}>
            The clearest signal from the audit is that combined AI visibility
            (across all three engines, all query types) sits between 17% and
            27% across the portfolio. Every brand has meaningful room to grow,
            and the patterns across properties point to the same set of
            opportunities.
          </p>

          <h3 className="mt-8 text-[14px] font-semibold">
            AI search visibility by property (combined coverage across 3
            engines, 10 queries each)
          </h3>
          <div className="mt-3">
            <CoverageByPropertyChart data={coverageByProperty} />
          </div>
          <ChartCaption>
            Combined coverage = brand mentions ÷ total queries. Atlantic Crest
            leads the portfolio at 27%, driven primarily by stronger Anthropic
            recognition. Top Beach trails at 17%. The gap is partly a content
            challenge, partly a structural one (the brand name is a generic
            phrase, which complicates entity recognition).
          </ChartCaption>

          <PullQuote>
            The portfolio is appearing reliably when travelers already know the
            brand name. The opportunity is to show up earlier in the journey,
            when travelers are still discovering where to stay.
          </PullQuote>

          <FootRule label={meta.runningTitle} />
        </section>

        {/* The Pattern That Matters Most */}
        <section className="mt-20">
          <Eyebrow>The pattern that matters most</Eyebrow>
          <h2 className="mt-3 text-[32px] font-semibold leading-[1.15] tracking-tight">
            Where the visibility actually lives
          </h2>
          <p className="mt-5 text-[15px] leading-[1.7]" style={{ color: MUTED }}>
            Looking at the 17 to 27% headline numbers in isolation is
            misleading. The more useful view is where in the guest journey
            those mentions land. When the brand name is in the question
            ("What is Hearthstone Cabin Rentals?"), AI engines almost always
            respond with relevant information. When the brand name isn't in
            the question ("Where to stay in Gatlinburg?"), the brand is almost
            never surfaced.
          </p>

          <h3 className="mt-8 text-[14px] font-semibold">
            Coverage by query category. Portfolio average across all 5
            properties.
          </h3>
          <div className="mt-3">
            <CoverageByCategoryChart data={coverageByCategory} />
          </div>
          <ChartCaption>
            Brand-direct queries (where the brand name is in the question
            itself) are essentially solved at 93%. The three categories that
            drive new bookings (discovery, inventory, and comparison) sit
            between 5% and 7%. This is the most actionable finding in the
            audit.
          </ChartCaption>

          <h3 className="mt-8 text-[18px] font-semibold tracking-tight">
            What this means in practice
          </h3>
          <p className="mt-3 text-[14.5px] leading-[1.7]" style={{ color: MUTED }}>
            When a traveler asks "What is Hearthstone Cabin Rentals?", all
            three engines correctly identify it as a Smoky Mountain rental
            company. That's a strong foundation. But when that same traveler
            asks "Best vacation rentals in the Smoky Mountains?", which is the
            question that actually drives a new booking, Hearthstone doesn't
            appear, and the engines recommend Pine Hollow Cabins, Airbnb, or
            Vrbo instead. Same engines. Same brand. Different question.
          </p>
          <p className="mt-3 text-[14.5px] leading-[1.7]" style={{ color: MUTED }}>
            This pattern repeats across the portfolio. Every brand has earned
            baseline recognition, and that's the win to celebrate. The
            opportunity is to extend that recognition into the discovery and
            comparison moments where guests are still deciding where to stay.
          </p>

          <FootRule label={meta.runningTitle} />
        </section>

        {/* Engine Variance */}
        <section className="mt-20">
          <Eyebrow>Engine variance</Eyebrow>
          <h2 className="mt-3 text-[32px] font-semibold leading-[1.15] tracking-tight">
            Different engines, different stories
          </h2>
          <p className="mt-5 text-[15px] leading-[1.7]" style={{ color: MUTED }}>
            One pattern worth flagging early: there is no single "best" AI
            engine for portfolio visibility. Each engine surfaces different
            brands at different rates, and the variance is property-specific.
          </p>

          <h3 className="mt-8 text-[14px] font-semibold">
            Coverage by AI engine, by property
          </h3>
          <div className="mt-3">
            <CoverageByEngineChart data={coverageByEngine} />
          </div>
          <ChartCaption>
            Atlantic Crest performs notably well on Anthropic (60%) but lags on
            OpenAI and Gemini. Bluebonnet Lodging is the inverse, with its
            strongest engine being OpenAI (40%). The implication: any
            visibility strategy should be calibrated per property and per
            engine, not portfolio-wide.
          </ChartCaption>

          <h3 className="mt-8 text-[18px] font-semibold tracking-tight">
            What this tells us
          </h3>
          <p className="mt-3 text-[14.5px] leading-[1.7]" style={{ color: MUTED }}>
            AI engines are not a monolith. Each one builds its knowledge from
            different training data, different web sources, and different
            signals. A property that ranks well on Anthropic may be invisible
            on OpenAI, and vice versa.
          </p>
          <p className="mt-3 text-[14.5px] leading-[1.7]" style={{ color: MUTED }}>
            This is actually good news for the portfolio. It means that the
            path to better visibility isn't a single technical fix. It's a
            content and authority strategy that compounds across all three
            engines as new web sources are indexed. And because each engine
            retrains on a different cadence, improvements made today begin to
            show up at different rates over the next 3 to 9 months.
          </p>

          <FootRule label={meta.runningTitle} />
        </section>

        {/* Section One: Patterns */}
        <section className="mt-20">
          <Eyebrow>Section One</Eyebrow>
          <h2 className="mt-3 text-[32px] font-semibold leading-[1.15] tracking-tight">
            Patterns across the portfolio
          </h2>
          <p className="mt-5 text-[15px] leading-[1.7]" style={{ color: MUTED }}>
            Each of the five patterns below appeared on at least four of the
            five properties. These are portfolio-shaped opportunities with
            portfolio-shaped solutions.
          </p>

          <div className="mt-10 space-y-12">
            {patterns.map((p) => (
              <div key={p.number} className="border-t pt-7" style={{ borderTopColor: BORDER }}>
                <Eyebrow>Pattern {p.number}</Eyebrow>
                <h3 className="mt-2 text-[22px] font-semibold leading-snug tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.7]" style={{ color: MUTED }}>
                  {p.body}
                </p>
                <p className="mt-3 text-[14.5px] leading-[1.7]" style={{ color: MUTED }}>
                  <span className="font-semibold" style={{ color: INK }}>
                    Why it matters at the portfolio level:
                  </span>{" "}
                  {p.why}
                </p>
              </div>
            ))}
          </div>

          <FootRule label={meta.runningTitle} />
        </section>

        {/* Section Two: Properties */}
        <section className="mt-20">
          <Eyebrow>Section Two</Eyebrow>
          <h2 className="mt-3 text-[32px] font-semibold leading-[1.15] tracking-tight">
            Per-property at a glance
          </h2>
          <p className="mt-5 text-[15px] leading-[1.7]" style={{ color: MUTED }}>
            Each property below is summarized in the same shape: combined
            coverage across the three engines, the standout finding, and the
            highest-leverage opportunity. Full per-property reports are
            available as backup material.
          </p>

          <div className="mt-10 space-y-12">
            {properties.map((prop, i) => (
              <div key={i} className="border-t pt-7" style={{ borderTopColor: BORDER }}>
                <h3 className="text-[22px] font-semibold tracking-tight">
                  {prop.brand}{" "}
                  <span className="text-[15px] font-normal" style={{ color: MUTED }}>
                    · {prop.coverage}
                  </span>
                </h3>
                <div className="mt-1 text-[13px] italic" style={{ color: MUTED }}>
                  {prop.location} · {prop.domain}
                </div>
                <p className="mt-4 text-[14.5px] leading-[1.7]" style={{ color: MUTED }}>
                  <span className="font-semibold" style={{ color: INK }}>
                    What's working:
                  </span>{" "}
                  {prop.working}
                </p>
                <p className="mt-3 text-[14.5px] leading-[1.7]" style={{ color: MUTED }}>
                  <span className="font-semibold" style={{ color: INK }}>
                    Highest-leverage opportunity:
                  </span>{" "}
                  {prop.opportunity}
                </p>
              </div>
            ))}
          </div>

          <FootRule label={meta.runningTitle} />
        </section>

        {/* Closing */}
        <section className="mt-20">
          <Eyebrow>How this becomes ongoing practice</Eyebrow>
          <h2 className="mt-3 text-[32px] font-semibold leading-[1.15] tracking-tight">
            {closing.title}
          </h2>
          <p className="mt-5 text-[15px] leading-[1.7]" style={{ color: MUTED }}>
            {closing.intro}
          </p>

          <p className="mt-6 text-[14.5px] font-semibold">What that means in practice:</p>
          <div className="mt-5 space-y-5">
            {closing.impacts.map((c, i) => (
              <div key={i}>
                <div className="font-semibold text-[14.5px] leading-[1.5]">{c.title}</div>
                <div className="mt-1 text-[14px] leading-[1.65]" style={{ color: MUTED }}>
                  {c.body}
                </div>
              </div>
            ))}
          </div>

          <PullQuote>{closing.pullQuote}</PullQuote>

          <div className="mt-10 mb-6 h-px w-72" style={{ background: TEAL, opacity: 0.7 }} />
          <div className="font-semibold text-[15px]">{closing.signature.name}</div>

          <FootRule label={meta.runningTitle} />
        </section>
      </div>
    </div>
  );
}
