import { useState } from "react";
import YetiWeeklySnapshot from "./YetiWeeklySnapshot";
import YetiSnapshotLight from "./YetiSnapshotLight";

const reports = [
  { id: "light", label: "Light", Component: YetiSnapshotLight, theme: "light" },
  { id: "dark", label: "Dark", Component: YetiWeeklySnapshot, theme: "dark" },
];

export default function App() {
  const [active, setActive] = useState("light");
  const current = reports.find((r) => r.id === active);
  const Current = current.Component;
  const isDark = current.theme === "dark";

  return (
    <div className="min-h-screen">
      <div
        className={`sticky top-0 z-50 border-b backdrop-blur ${
          isDark
            ? "border-white/10 bg-[#0E141A]/85"
            : "border-[#1C1A17]/10 bg-[#FAF7F2]/90"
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
              isDark
                ? "border-white/10 bg-white/5"
                : "border-[#1C1A17]/10 bg-white"
            }`}
          >
            {reports.map((r) => (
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
