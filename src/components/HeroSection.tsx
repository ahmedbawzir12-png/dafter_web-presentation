import React from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import type { SiteDictionary } from "@/i18n";
import { siteConfig } from "@/config/site";
import { WhatsAppSubscribeButton, PlayStoreSlotButton } from "./StoreButtons";
import { HeroPhonePreview } from "./HeroPhonePreview";

interface HeroSectionProps {
  dict: SiteDictionary;
}

export function HeroSection({ dict }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-ledger-grid pt-10 pb-20 sm:pt-14 sm:pb-24">
      {/* Subtle radial accents */}
      <div className="pointer-events-none absolute top-0 right-1/4 h-96 w-96 rounded-full bg-emerald-400/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Right column (RTL text side) */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-4 py-1.5 text-xs font-bold text-emerald-800 shadow-xs sm:text-sm">
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <span>{dict.hero.badge}</span>
          </div>

          <h1 className="mt-6 text-3xl font-bold leading-[1.3] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]">
            {dict.hero.titleStart}{" "}
            <span className="bg-gradient-to-l from-emerald-600 to-blue-800 bg-clip-text text-transparent">
              {dict.hero.titleHighlight}
            </span>{" "}
            {dict.hero.titleEnd}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {dict.hero.description}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <WhatsAppSubscribeButton label={dict.hero.primaryCta} size="lg" />
            <PlayStoreSlotButton
              soonLabel={dict.hero.secondaryCta}
              liveLabel={dict.nav.playStoreReady}
              size="lg"
            />
          </div>

          {!siteConfig.playStoreUrl && (
            <p className="mt-3 text-xs font-medium text-slate-500">
              {dict.hero.playStoreSoonHint}
            </p>
          )}

          {/* Trust Pills */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
            {dict.hero.trustItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-700 shadow-xs backdrop-blur sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Left column (Interactive Phone Mockup) */}
        <div className="lg:col-span-5">
          <HeroPhonePreview />
        </div>
      </div>
    </section>
  );
}
