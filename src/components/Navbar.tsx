"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import type { SiteDictionary } from "@/i18n";
import { WhatsAppSubscribeButton } from "./StoreButtons";

interface NavbarProps {
  dict: SiteDictionary;
}

export function Navbar({ dict }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#guide", label: dict.nav.guide },
    { href: "#features", label: dict.nav.features },
    { href: "#plans", label: dict.nav.plans },
    { href: "#faq", label: dict.nav.faq },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-sm"
          : "bg-[#F8FAFC]/80 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-1.5 shadow-md shadow-emerald-600/20 transition-transform duration-200 group-hover:scale-105">
            <Image
              src="/images/logo2.png"
              alt={dict.nav.brand}
              width={40}
              height={40}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div>
            <div className="text-base font-bold leading-tight text-slate-900 sm:text-lg">
              {dict.nav.brand}
            </div>
            <div className="text-[11px] font-medium text-slate-500">
              {dict.nav.subtitle}
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition-colors hover:text-emerald-600"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <WhatsAppSubscribeButton label={dict.nav.subscribeCta} size="sm" />
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="فتح القائمة"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-emerald-600"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <WhatsAppSubscribeButton
                label={dict.nav.subscribeCta}
                size="md"
                className="w-full"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
