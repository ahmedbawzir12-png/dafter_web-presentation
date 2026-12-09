import React from "react";
import {
  WifiOff,
  Coins,
  BellRing,
  Mic,
  DatabaseBackup,
  ShieldCheck,
} from "lucide-react";
import type { SiteDictionary } from "@/i18n";

interface FeaturesBentoSectionProps {
  dict: SiteDictionary;
}

const iconMap: Record<string, React.ReactNode> = {
  "offline-sync": <WifiOff className="h-6 w-6 text-emerald-600" />,
  "multi-currency": <Coins className="h-6 w-6 text-blue-700" />,
  delayed: <BellRing className="h-6 w-6 text-red-600" />,
  voice: <Mic className="h-6 w-6 text-indigo-600" />,
  backup: <DatabaseBackup className="h-6 w-6 text-emerald-700" />,
  lock: <ShieldCheck className="h-6 w-6 text-slate-800" />,
};

export function FeaturesBentoSection({ dict }: FeaturesBentoSectionProps) {
  return (
    <section id="features" className="py-20 sm:py-24 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full bg-emerald-50 border border-emerald-200 px-4 py-1 text-xs font-bold text-emerald-800">
            {dict.features.eyebrow}
          </span>
          <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-4xl">
            {dict.features.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            {dict.features.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dict.features.items.map((item, idx) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                idx === 0 ? "sm:col-span-2 lg:col-span-1 border-emerald-200/80" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 border border-slate-200/80 transition-transform duration-200 group-hover:scale-105">
                  {iconMap[item.id]}
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600">
                  {item.badge}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>

              {item.highlight && (
                <div className="mt-4 inline-flex items-center rounded-xl bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-200/70">
                  {item.highlight}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
