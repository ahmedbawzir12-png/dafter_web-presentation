import React from "react";
import { Check, Sparkles } from "lucide-react";
import type { SiteDictionary } from "@/i18n";
import { WhatsAppSubscribeButton } from "./StoreButtons";

interface PlansComparisonProps {
  dict: SiteDictionary;
}

export function PlansComparison({ dict }: PlansComparisonProps) {
  const { trial, pro } = dict.plans;

  return (
    <section id="plans" className="py-20 sm:py-24 bg-white border-y border-slate-200/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full bg-blue-50 border border-blue-200 px-4 py-1 text-xs font-bold text-blue-800">
            {dict.plans.eyebrow}
          </span>
          <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-4xl">
            {dict.plans.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">{dict.plans.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Free Trial Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/70 p-7 sm:p-8">
            <div>
              <span className="inline-flex rounded-full bg-white px-3.5 py-1 text-xs font-bold text-slate-700 border border-slate-200">
                {trial.badge}
              </span>
              <div className="mt-4 flex items-baseline justify-between gap-2">
                <h3 className="text-xl font-bold text-slate-900">{trial.title}</h3>
                <span className="text-sm font-bold text-emerald-700">
                  {trial.priceLabel}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{trial.description}</p>

              <ul className="mt-6 space-y-3">
                {trial.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-600">
              {trial.note}
            </div>
          </div>

          {/* Full Cloud Account Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-emerald-500 bg-slate-900 p-7 text-white shadow-2xl shadow-emerald-900/15 sm:p-8">
            <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-3.5 py-1 text-xs font-bold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                {pro.badge}
              </span>

              <div className="mt-4 flex items-baseline justify-between gap-2">
                <h3 className="text-xl font-bold text-white">{pro.title}</h3>
                <span className="text-sm font-bold text-emerald-400">
                  {pro.priceLabel}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-300">{pro.description}</p>

              <ul className="mt-6 space-y-3">
                {pro.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-100">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-8">
              <WhatsAppSubscribeButton
                label={pro.cta}
                size="lg"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
