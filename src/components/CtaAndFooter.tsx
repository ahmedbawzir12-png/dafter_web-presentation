import React from "react";
import Image from "next/image";
import { Mail, Phone, Shield } from "lucide-react";
import type { SiteDictionary } from "@/i18n";
import { siteConfig, getWhatsAppSubscribeUrl } from "@/config/site";
import { WhatsAppSubscribeButton, PlayStoreSlotButton } from "./StoreButtons";

interface CtaAndFooterProps {
  dict: SiteDictionary;
}

export function CtaAndFooter({ dict }: CtaAndFooterProps) {
  return (
    <>
      {/* Final Conversion Banner */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-900 via-[#0F172A] to-emerald-950 px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />

            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="text-2xl font-bold leading-snug sm:text-4xl">
                {dict.finalCta.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {dict.finalCta.description}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <WhatsAppSubscribeButton label={dict.finalCta.whatsappBtn} size="lg" />
                <PlayStoreSlotButton
                  soonLabel={dict.finalCta.playSoonBtn}
                  liveLabel={dict.finalCta.playLiveBtn}
                  size="lg"
                  theme="dark"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 p-1.5 shadow-sm">
                <Image
                  src="/images/logo2.png"
                  alt={dict.nav.brand}
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="text-base font-bold text-slate-900">
                  {dict.nav.brand}
                </div>
                <div className="text-xs text-slate-500">{dict.footer.tagline}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-600 sm:text-sm">
              <a
                href={siteConfig.privacyPolicyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-emerald-600"
              >
                <Shield className="h-4 w-4 text-emerald-600" />
                <span>{dict.footer.privacy}</span>
              </a>
              <a
                href={getWhatsAppSubscribeUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-emerald-600"
              >
                <Phone className="h-4 w-4 text-emerald-600" />
                <span dir="ltr">{siteConfig.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="inline-flex items-center gap-1.5 hover:text-emerald-600"
              >
                <Mail className="h-4 w-4 text-blue-700" />
                <span>{siteConfig.supportEmail}</span>
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-500">
            {dict.footer.copyright}
          </div>
        </div>
      </footer>
    </>
  );
}
