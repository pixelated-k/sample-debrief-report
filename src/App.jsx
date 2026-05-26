import { useState } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate, useLocation } from "react-router-dom";
import YetiWeeklySnapshot from "./YetiWeeklySnapshot";
import YetiSnapshotLight from "./YetiSnapshotLight";
import PortfolioAuditSynthesis from "./PortfolioAuditSynthesis";
import AISearchVisibilitySynthesis from "./AISearchVisibilitySynthesis";

function YetiPage() {
  const [active, setActive] = useState("light");
  const isDark = active === "dark";
  const Current = isDark ? YetiWeeklySnapshot : YetiSnapshotLight;

  return (
    <div className="min-h-screen">
      <div
        className={`sticky top-0 z-50 border-b backdrop-blur ${
          isDark ? "border-white/10 bg-[#0E141A]/85" : "border-[#1C1A17]/10 bg-[#FAF7F2]/90"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
          <div
            className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${
              isDark ? "text-slate-400" : "text-[#5A5450]"
            }`}
          >
            YETI Weekly Snapshot · Sample
          </div>
          <div
            className={`flex gap-1 rounded-full border p-1 ${
              isDark ? "border-white/10 bg-white/5" : "border-[#1C1A17]/10 bg-white"
            }`}
          >
            {[
              { id: "light", label: "Light" },
              { id: "dark", label: "Dark" },
            ].map((r) => (
              <button
                key={r.id}
                onClick={() => setActive(r.id)}
                className={`rounded-full px-3 py-1 text-[12px] font-medium transition ${
                  active === r.id
                    ? isDark
                      ? "bg-white text-slate-900"
                      : "bg-[#1C1A17] text-white"
                    : isDark
                    ? "text-slate-300 hover:text-white"
                    : "text-[#4A463F] hover:text-[#1C1A17]"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <Current />
    </div>
  );
}

function Landing() {
  const cards = [
    {
      to: "/yeti",
      eyebrow: "Marketing Intelligence",
      title: "YETI Weekly Snapshot",
      body: "A weekly competitive intelligence brief for YETI. Headlines, competitor watch, market signals, and prioritized opportunities.",
    },
    {
      to: "/audit",
      eyebrow: "Portfolio Audit",
      title: "Patterns across the portfolio, opportunities by property",
      body: "A working synthesis from a five-property sample. Portfolio-shaped patterns with portfolio-shaped solutions.",
    },
    {
      to: "/ai-visibility",
      eyebrow: "AI Search Visibility",
      title: "How the portfolio shows up when guests ask AI",
      body: "A companion audit of how a five-property portfolio appears across ChatGPT, Claude, and Gemini.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] font-sans text-[#1C1A17] antialiased">
      <div className="mx-auto max-w-3xl px-6 py-20 sm:px-8 sm:py-28">
        <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A2E1A]">
          Kate Porter · Sample Work
        </div>
        <h1 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-tight sm:text-[52px]">
          Three sample briefs
        </h1>
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#5A5450]">
          A small collection of marketing intelligence and audit work. Each
          brief is hosted on its own page and linkable independently.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-5">
          {cards.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="group block rounded-md border border-[#1C1A17]/10 bg-white p-6 transition hover:border-[#1C1A17]/30 sm:p-7"
            >
              <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A2E1A]">
                {c.eyebrow}
              </div>
              <h2 className="mt-2 text-[22px] font-semibold leading-snug tracking-tight">
                {c.title}
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#5A5450]">
                {c.body}
              </p>
              <div className="mt-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8A2E1A]">
                Open the brief →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/yeti" element={<YetiPage />} />
        <Route path="/audit" element={<PortfolioAuditSynthesis />} />
        <Route path="/ai-visibility" element={<AISearchVisibilitySynthesis />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
