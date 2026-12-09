"use client";

import React from "react";
import { MessageCircle, Smartphone, ExternalLink, Clock } from "lucide-react";
import { siteConfig, getWhatsAppSubscribeUrl } from "@/config/site";

interface WhatsAppButtonProps {
  label: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "dark" | "outline";
  className?: string;
}

export function WhatsAppSubscribeButton({
  label,
  size = "md",
  variant = "primary",
  className = "",
}: WhatsAppButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm gap-2",
    md: "px-5 py-3 text-sm sm:text-base gap-2.5",
    lg: "px-7 py-4 text-base font-bold gap-3",
  }[size];

  const variantClasses = {
    primary:
      "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/25 hover:shadow-emerald-500/35 border border-emerald-500/30",
    dark: "bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20 border border-slate-700",
    outline:
      "bg-white/90 hover:bg-emerald-50 text-emerald-700 border border-emerald-200 hover:border-emerald-300 shadow-sm",
  }[variant];

  return (
    <a
      href={getWhatsAppSubscribeUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center rounded-2xl font-semibold transition-all duration-200 active:scale-[0.98] ${sizeClasses} ${variantClasses} ${className}`}
    >
      <MessageCircle className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
      <span>{label}</span>
    </a>
  );
}

interface PlayStoreButtonProps {
  soonLabel: string;
  liveLabel: string;
  size?: "md" | "lg";
  theme?: "light" | "dark";
  className?: string;
}

export function PlayStoreSlotButton({
  soonLabel,
  liveLabel,
  size = "md",
  theme = "light",
  className = "",
}: PlayStoreButtonProps) {
  const isLive = Boolean(siteConfig.playStoreUrl);
  const sizeClasses =
    size === "lg"
      ? "px-6 py-4 text-base gap-3"
      : "px-5 py-3 text-sm sm:text-base gap-2.5";

  if (isLive && siteConfig.playStoreUrl) {
    return (
      <a
        href={siteConfig.playStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center justify-center rounded-2xl font-semibold transition-all duration-200 active:scale-[0.98] ${sizeClasses} ${
          theme === "dark"
            ? "bg-white text-slate-900 hover:bg-slate-100"
            : "bg-slate-900 text-white hover:bg-slate-800 shadow-md"
        } ${className}`}
      >
        <Smartphone className="h-5 w-5 text-emerald-500" />
        <span>{liveLabel}</span>
        <ExternalLink className="h-4 w-4 opacity-70 transition-transform group-hover:-translate-x-0.5" />
      </a>
    );
  }

  return (
    <div
      title="سيتم تفعيل رابط Google Play هنا فور اعتماد التطبيق في المتجر"
      className={`inline-flex items-center justify-center rounded-2xl border font-semibold select-none ${sizeClasses} ${
        theme === "dark"
          ? "border-white/20 bg-white/10 text-white/90"
          : "border-slate-200 bg-white/90 text-slate-700 shadow-sm"
      } ${className}`}
    >
      <Smartphone className="h-5 w-5 text-blue-700" />
      <span>{soonLabel}</span>
      <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-800 border border-blue-200">
        <Clock className="h-3 w-3" />
        قريباً
      </span>
    </div>
  );
}
