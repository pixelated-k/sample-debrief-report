import React from "react";

// ----------------------------------------------------------------------------
// Anonymized portfolio audit data. Findings reflect a real five-property
// audit; brand names changed for privacy.
// ----------------------------------------------------------------------------
const reportData = {
  meta: {
    eyebrow: "Portfolio Audit Synthesis · Sample",
    title: "Patterns across the portfolio, opportunities by property",
    intro:
      "A working synthesis from a five-property sample. Findings are framed as portfolio opportunities, not brand-level critiques. The sites I reviewed are doing strong work with the resources they have. The premise here is that a central marketing function can solve once what each brand is solving alone.",
    preparedBy: "Kate Porter",
    privacy:
      "Findings reflect a real five-property audit. Brand names have been changed for privacy. Methodology and data are unchanged.",
    properties:
      "Top Beach Vacations · Hearthstone Cabin Rentals · Bluebonnet Lodging · Atlantic Crest Vacations / Atlantic Coast Rentals · Pacific Crest Vacation Homes",
    method:
      "Live-site audit using a Playwright agent across mobile (375x812) and desktop (1440x900) viewports. Findings synthesized from the per-property reports, then abstracted to portfolio-level patterns.",
    runningTitle: "Compass Rentals Portfolio Audit Synthesis",
  },

  execSummary: {
    title: "What I found, in one page",
    intro:
      "Five brands, five different markets, five different tech stacks, but the most useful finding from this audit isn't any single issue. It's how often the same issue appears across properties. The patterns below are the strongest signal that this work belongs at the portfolio level, not at the property level.",
    pullQuote:
      "The properties are doing strong work with the resources they have. The opportunity is to solve once, centrally, what each brand is solving alone.",
    patterns: [
      {
        title: "Image SEO is a portfolio-wide opportunity.",
        body: "Hero images, category cards, and section icons across most properties have empty or generic alt text. Property listing images fare better, but the entry-point images that carry the most SEO weight are an easy win at scale.",
      },
      {
        title: "Page load is consistently above the three-second threshold.",
        body: "All five sites land between 5 and 17 seconds to fully interactive. Heavy script payloads, often duplicating libraries (jQuery alongside modern frameworks, multiple analytics tags). A coordinated performance pass moves all five at once.",
      },
      {
        title: "Zero-result and edge-case states are an unmet need.",
        body: "Across multiple sites, restrictive searches drop users into dead-end pages, empty templates, or 404s with no recovery path. This is consistently the highest-leverage conversion fix in the audit.",
      },
      {
        title: "Tracking stacks carry legacy debt.",
        body: "Multiple sites still load Universal Analytics IDs alongside GA4, sometimes loading the same tag twice. A portfolio-wide tag inventory would clean up measurement and marginally improve performance at the same time.",
      },
      {
        title: "Search experience varies widely across the portfolio.",
        body: "Some sites have functional search. Some have placeholder search pages exposed in production. Some have no destination search at all. Meaningful opportunity to establish a shared standard rather than rebuild five times.",
      },
    ],
    howToRead:
      "Section one covers the cross-portfolio patterns above in more depth, with context on why each one matters and what a portfolio-level intervention would look like. Section two covers each property briefly: what's working well, the top three opportunities, and a short note on context. Full per-property reports are available as appendix material.",
  },

  patterns: [
    {
      number: "01",
      title: "Image SEO across the portfolio",
      body: "Hero images, category cards, and section icons across most properties have empty or generic alt text. Examples include filenames like image5.jpg as alt values, or empty alt=\"\" attributes on prominent homepage images. Property listing images are generally better (most use the property name), but the entry-point images that carry the most SEO and accessibility weight are an easy win.",
      why: "Image SEO is a slow but compounding factor in organic discovery. A single template-level fix, automatically generating alt text from property name, location, and amenity tags during the build, would ship across all five sites simultaneously. The work is small. The compounding benefit isn't.",
    },
    {
      number: "02",
      title: "Page performance, across the board",
      body: "All five sites land between 5 and 17 seconds to network-idle. Heavy script payloads are common: jQuery alongside Vue or React, multiple analytics layers, and in one case a single script loaded a dozen times because it was attached per-component rather than once globally. Most sites also load tracking and chat widgets eagerly rather than lazily.",
      why: "Performance compounds with bounce rate, ad-spend efficiency, and mobile conversion. A coordinated performance audit across the portfolio, same playbook applied five times, would likely deliver measurable improvements without any creative or product work. Worth pairing with Pattern 04 (tracking) since they often live in the same template files.",
    },
    {
      number: "03",
      title: "Zero-result and edge-case states",
      body: "This is the highest-leverage conversion finding in the audit. On multiple sites, restrictive searches drop users into dead-end pages: empty search templates with no results and no fallback messaging, hard 404s with no redirect, or generic \"not found\" pages with only a link back to the homepage. There's no \"here are nearby properties\" recovery, no prompt to broaden the filters, and no clear next step.",
      why: "Every guest who hits a zero-result state is a guest who came with intent, found nothing, and got no help. That's the worst version of a missed booking. A standard zero-result template (\"we don't have rentals matching X, here are nearby alternatives, here's how to call us\") could be designed once and deployed everywhere.",
    },
    {
      number: "04",
      title: "Tracking stacks carry legacy debt",
      body: "Multiple sites still reference Universal Analytics IDs (sunset by Google in July 2023) alongside their GA4 properties. In at least one case the same GA4 tag loads twice on every page, double-counting sessions. Some sites carry tracking pixels that may no longer correspond to active campaigns.",
      why: "Bad measurement makes every other decision worse. A portfolio-wide tag inventory and cleanup, what's loaded, what's still in use, what's actually firing, sharpens reporting on every site at once. It also marginally improves load time, which connects back to Pattern 02.",
    },
    {
      number: "05",
      title: "Search experience varies widely",
      body: "Search behavior across the portfolio ranges from fully functional to actively broken. Some sites have a working destination-search experience. Some have a placeholder \"Search Testing\" page exposed in production. Some don't have free-text destination search at all and rely entirely on category-card navigation. Each works for some guests and fails others.",
      why: "Search is the single most consequential UX moment in the booking funnel. Establishing a shared search standard, what fields, what behaviors, what fallbacks, lets each brand keep its visual identity while inheriting a known-good experience underneath. This is exactly the kind of thing a central marketing function exists to do.",
    },
  ],

  properties: [
    {
      brand: "Top Beach Vacations",
      location: "Florida Gulf Coast / Emerald Coast",
      domain: "topbeachvacations.com",
      working:
        "Strong destination-page metadata for high-intent terms like \"Destin Vacation Rentals.\" Property listing images carry descriptive alt text. Tracking stack is comparatively clean, GA4, Meta Pixel, and Google Ads each load once.",
      opportunities: [
        {
          title: "Site search reaches a placeholder page in production.",
          body: "The /search endpoint resolves to a page titled \"Search Testing\" with no results, no fallback, and no next step. Either route the search to the existing destination-page system or restore a real search template.",
        },
        {
          title: "\"Email Us\" in the header dials the phone instead.",
          body: "The header link uses a tel: href instead of mailto:. Quick fix, immediate UX win.",
        },
        {
          title: "A template variable is leaking into image alt text.",
          body: "The Destin destination page hero renders alt text as \"{br_area_name}\" rather than the resolved area name. The template logic likely just needs to resolve the dynamic field at build time.",
        },
      ],
    },
    {
      brand: "Hearthstone Cabin Rentals",
      location: "Smoky Mountains",
      domain: "hearthstonecabins.com",
      working:
        "Strong homepage title and meta description targeting \"Gatlinburg, Pigeon Forge, Sevierville.\" Phone numbers consistently wrapped in tel: links. Accessibility toolbar is a positive trust signal. Search form correctly persists destination context to the H1 on the results page.",
      opportunities: [
        {
          title: "Gatlinburg page metadata is mismatched.",
          body: "The /gatlinburg/ landing page has a title and meta description focused on \"dog-friendly\" rentals, but the page actually displays all Gatlinburg inventory. Aligning the metadata to match the content recovers a high-intent keyword (\"Gatlinburg Cabin Rentals\") for the strongest landing page.",
        },
        {
          title: "Hero, category, and listing images are missing alt text.",
          body: "Hero images, the four homepage \"Popular Searches\" cards, and most property listing images on Gatlinburg have empty alt attributes. Template-level alt-text generation would solve this in one pass.",
        },
        {
          title: "The Font Awesome kit is returning 403 on every page.",
          body: "The icon kit is blocked, which means any icons relying on it are missing across the site. Renew or self-host the kit to restore visual elements.",
        },
      ],
    },
    {
      brand: "Bluebonnet Lodging",
      location: "Texas Hill Country",
      domain: "bluebonnetlodging.com",
      working:
        "Excellent metadata across home and destination pages, title, description, and H1 are well-aligned with search intent. Listing images carry descriptive alt text. UserWay accessibility widget is present. Tracking stack is clean (no Universal Analytics legacy debt detected).",
      opportunities: [
        {
          title: "Destination pages throw a flood of JavaScript errors.",
          body: "The Vue listing component on destination pages tries to set up intersection observers before its target elements render, throwing 60+ errors per page load. This likely affects lazy-loading behavior on listing cards and masks any other issues from view in the console.",
        },
        {
          title: "Header background video fails to load consistently.",
          body: "The video file aborts on every load. Either the asset has moved, the CDN is blocking the request, or the video is no longer needed. Worth verifying the intended visitor experience.",
        },
        {
          title: "Three management-section icons have empty alt text.",
          body: "The icons accompanying \"Maximize Owner Income,\" \"Safeguard Owner Investment,\" and \"Optimize Guest Experience\" carry meaning but have no alt attributes. Quick fix, real accessibility benefit.",
        },
      ],
    },
    {
      brand: "Atlantic Crest Vacations / Atlantic Coast Rentals",
      location: "Outer Banks, NC",
      domain: "atlanticcrestvacations.com",
      working:
        "Strong destination-page metadata for Corolla. Listing images have descriptive alt text and the Corolla hero image is a standout (\"Horses on the beach in Corolla, NC\"). No console JavaScript errors observed. The site has a clear domain-level commitment to the Outer Banks vertical.",
      opportunities: [
        {
          title: "An image filename is rendering as an H2 on the Corolla page.",
          body: "The Corolla page has an H2 heading reading \"corollanc.jpg,\" likely a CMS field where the filename was entered instead of descriptive heading text. Quick content fix on a high-traffic destination page.",
        },
        {
          title: "Homepage category cards and icons are missing alt text.",
          body: "At least 13 promotional images and category-card icons on the homepage have empty alt attributes. These are core entry-point images, not decorative.",
        },
        {
          title: "HubSpot script is being blocked on every page.",
          body: "The HubSpot tracking script returns blocked-by-ORB on every load, meaning any HubSpot-dependent features (chat, forms, analytics) aren't functioning. Worth verifying whether HubSpot is intended to be active and either fixing the integration or removing the script.",
        },
      ],
    },
    {
      brand: "Pacific Crest Vacation Homes",
      location: "San Diego",
      domain: "pacificcrestvacationhomes.com",
      working:
        "Mission Beach landing page metadata is strong and well-targeted. Tap-to-call works across all phone number instances. No horizontal scroll issues at either viewport. The brand presents consistently across viewports.",
      opportunities: [
        {
          title: "A \"License expired\" runtime error fires on every page.",
          body: "The exception is thrown by what looks like the property management platform license check, before tracking and interactive code completes initializing. This is the most likely root cause of any silently broken availability or pricing behavior, and it should be triaged before other UX work.",
        },
        {
          title: "The Pacific Beach link points to a Pacific Beach page slugged as La Jolla.",
          body: "The homepage card for Pacific Beach links to a page with the URL slug \"la-jolla-vacation-rentals,\" and the canonical URL points to a different URL tree entirely (/san-diego-rentals-1/). Aligning the slug, canonical, and link target cleans up both UX and SEO at once.",
        },
        {
          title: "Zero-result and 404 states are dead-ends.",
          body: "Plausible neighborhood URLs (Ocean Beach, La Jolla Cove) return hard 404s with no redirect or recovery. The WordPress site search returns a near-empty page when no match is found. Highest-leverage conversion fix on this property.",
        },
      ],
    },
  ],

  closing: {
    title: "Where this could go from here",
    intro:
      "The audit you're reading was produced by a Playwright agent running a structured rubric against each live site. The same system can run on a recurring cadence, monthly across the portfolio, weekly during peak seasons, with results delivered as a structured report to whoever maintains each site.",
    cases: [
      {
        title: "For brands maintained by an in-house team:",
        body: "Reports route directly to the developer or marketer responsible. New issues are flagged, resolved issues stop appearing, and the trend line is visible across months.",
      },
      {
        title: "For brands maintained by an outside agency:",
        body: "Reports become a shared artifact between the central marketing function and the agency, surfacing issues that might otherwise sit in a backlog or fall between scopes.",
      },
      {
        title: "For brands maintained by the property manager directly:",
        body: "Reports are written in plain enough language that a non-technical operator can triage what's high-impact and what can wait.",
      },
    ],
    pullQuote:
      "Five brands, five different teams, one shared system to surface what's compounding across the portfolio. That's the work I'd be excited to do here.",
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
const TEAL_LIGHT = "#D6E5E2";
const TEAL_BG = "#E8F0EE";
const INK = "#0B1717";
const MUTED = "#5C6A6B";
const BORDER = "#D9DEDC";

function Eyebrow({ children }) {
  return (
    <div
      className="text-[11px] font-semibold uppercase tracking-[0.18em]"
      style={{ color: TEAL }}
    >
      {children}
    </div>
  );
}

function PullQuote({ children }) {
  return (
    <blockquote
      className="my-8 rounded-sm border-l-4 px-6 py-5 italic"
      style={{
        background: TEAL_BG,
        borderLeftColor: TEAL,
        color: INK,
      }}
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

// ----------------------------------------------------------------------------
// Report
// ----------------------------------------------------------------------------
export default function PortfolioAuditSynthesis() {
  const { meta, execSummary, patterns, properties, closing } = reportData;

  return (
    <div className="min-h-screen bg-white font-sans antialiased" style={{ color: INK }}>
      {/* Top accent bar (matches the PDF's dark teal header band) */}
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

          <div
            className="mt-10 mb-8 h-px w-72"
            style={{ background: TEAL, opacity: 0.7 }}
          />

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
            {execSummary.title}
          </h2>
          <p className="mt-5 text-[15px] leading-[1.7]" style={{ color: MUTED }}>
            {execSummary.intro}
          </p>

          <PullQuote>{execSummary.pullQuote}</PullQuote>

          <h3 className="mt-8 text-[18px] font-semibold tracking-tight">
            Five patterns surfaced consistently:
          </h3>
          <div className="mt-5 space-y-5">
            {execSummary.patterns.map((p, i) => (
              <div key={i}>
                <div className="font-semibold text-[14.5px] leading-[1.5]">
                  {p.title}
                </div>
                <div
                  className="mt-1 text-[14px] leading-[1.65]"
                  style={{ color: MUTED }}
                >
                  {p.body}
                </div>
              </div>
            ))}
          </div>

          <h3 className="mt-10 text-[18px] font-semibold tracking-tight">
            How to read this document
          </h3>
          <p className="mt-3 text-[14px] leading-[1.65]" style={{ color: MUTED }}>
            <span className="font-semibold" style={{ color: INK }}>
              Section one
            </span>{" "}
            covers the cross-portfolio patterns above in more depth, with
            context on why each one matters and what a portfolio-level
            intervention would look like.{" "}
            <span className="font-semibold" style={{ color: INK }}>
              Section two
            </span>{" "}
            covers each property briefly: what's working well, the top three
            opportunities, and a short note on context. Full per-property
            reports are available as appendix material.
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
            Each of the five patterns below appeared on at least three of the
            five properties I reviewed. That's the signal that these are
            portfolio-shaped problems with portfolio-shaped solutions.
          </p>

          <div className="mt-10 space-y-12">
            {patterns.map((p) => (
              <div
                key={p.number}
                className="border-t pt-7"
                style={{ borderTopColor: BORDER }}
              >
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
            Opportunities by property
          </h2>
          <p className="mt-5 text-[15px] leading-[1.7]" style={{ color: MUTED }}>
            Each property below is reviewed in the same shape: a brief
            acknowledgment of what's working, then the top three opportunities.
            These are deliberately kept short. The intent is to surface the
            highest-leverage moves per brand, not to enumerate every finding.
            Full per-property reports are available as backup if anyone wants
            to dig in.
          </p>

          <div className="mt-10 space-y-12">
            {properties.map((prop, i) => (
              <div
                key={i}
                className="border-t pt-7"
                style={{ borderTopColor: BORDER }}
              >
                <h3 className="text-[22px] font-semibold tracking-tight">
                  {prop.brand}
                </h3>
                <div
                  className="mt-1 text-[13px] italic"
                  style={{ color: MUTED }}
                >
                  {prop.location} · {prop.domain}
                </div>
                <p
                  className="mt-4 text-[14.5px] leading-[1.7]"
                  style={{ color: MUTED }}
                >
                  <span className="font-semibold" style={{ color: INK }}>
                    What's working:
                  </span>{" "}
                  {prop.working}
                </p>
                <div className="mt-5 text-[13px] font-semibold uppercase tracking-[0.14em]">
                  Top opportunities
                </div>
                <div className="mt-3 space-y-4">
                  {prop.opportunities.map((o, j) => (
                    <div key={j}>
                      <div className="font-semibold text-[14.5px] leading-[1.5]">
                        {o.title}
                      </div>
                      <div
                        className="mt-1 text-[14px] leading-[1.65]"
                        style={{ color: MUTED }}
                      >
                        {o.body}
                      </div>
                    </div>
                  ))}
                </div>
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
            {closing.cases.map((c, i) => (
              <div key={i}>
                <div className="font-semibold text-[14.5px] leading-[1.5]">
                  {c.title}
                </div>
                <div
                  className="mt-1 text-[14px] leading-[1.65]"
                  style={{ color: MUTED }}
                >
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
