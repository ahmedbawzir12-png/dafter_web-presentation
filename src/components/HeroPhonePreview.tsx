"use client";

import React, { useState } from "react";
import {
  Sun,
  Moon,
  Clock,
  ReceiptText,
  PieChart,
  Users,
  Wallet,
  CheckCircle2,
} from "lucide-react";

export function HeroPhonePreview() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<"customers" | "analytics">("customers");
  const [paidOnce, setPaidOnce] = useState(false);

  const yerBalance = paidOnce ? 0 : 1200;
  const usdBalance = paidOnce ? 13.33 : 33.33;
  const equivYer = Math.round(yerBalance + usdBalance * 1500);
  const collectionRate = paidOnce ? 78.4 : 72.6;

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      {/* Ambient glow behind phone */}
      <div
        className={`pointer-events-none absolute -inset-4 rounded-[3rem] blur-2xl transition-colors duration-500 ${
          darkMode
            ? "bg-gradient-to-tr from-emerald-500/25 via-amber-500/15 to-blue-600/20"
            : "bg-gradient-to-tr from-emerald-500/25 via-blue-600/15 to-emerald-300/20"
        }`}
      />

      {/* Top Interactive Controls Pill */}
      <div className="relative z-10 mb-3 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/90 px-3.5 py-2 shadow-sm backdrop-blur">
        <span className="text-xs font-bold text-slate-600">
          معاينة تفاعلية حية
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDarkMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
              darkMode
                ? "bg-slate-900 text-amber-400"
                : "bg-blue-50 text-blue-800 border border-blue-200"
            }`}
          >
            {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span>{darkMode ? "وضع نهاري" : "وضع ليلي"}</span>
          </button>
        </div>
      </div>

      {/* Smartphone Frame */}
      <div
        className={`relative z-10 overflow-hidden rounded-[2.4rem] border-[6px] transition-colors duration-300 shadow-2xl ${
          darkMode
            ? "border-slate-800 bg-[#0B1220] text-slate-100"
            : "border-slate-900 bg-[#EEF2F7] text-slate-900"
        }`}
      >
        {/* Status bar + Notch */}
        <div className="flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold opacity-75">
          <span>10:45</span>
          <div className="h-4 w-20 rounded-full bg-black/25" />
          <span>4G</span>
        </div>

        {/* App Header */}
        <div className="px-4 pt-1 pb-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] opacity-70">دفتر الديون</p>
              <h3 className="text-base font-bold">بقالة الخير التجارية</h3>
            </div>
            <div className="flex items-center gap-1 rounded-xl bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              متزامن
            </div>
          </div>

          {/* Screen Switcher Tabs inside Mockup */}
          <div
            className={`mt-3 grid grid-cols-2 gap-1.5 rounded-xl p-1 text-xs font-bold ${
              darkMode ? "bg-slate-800/90" : "bg-white shadow-sm"
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveTab("customers")}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 transition cursor-pointer ${
                activeTab === "customers"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : darkMode
                  ? "text-slate-300 hover:text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              العملاء
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("analytics")}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 transition cursor-pointer ${
                activeTab === "analytics"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : darkMode
                  ? "text-slate-300 hover:text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <PieChart className="h-3.5 w-3.5" />
              التحصيل
            </button>
          </div>
        </div>

        {/* Screen Body */}
        <div className="space-y-3 px-3.5 pb-4 min-h-[340px]">
          {activeTab === "customers" ? (
            <>
              {/* Featured Customer Card matching real Dafter UI */}
              <div
                className={`rounded-2xl border p-3.5 transition-all duration-300 ${
                  darkMode
                    ? "border-slate-800 bg-[#151F32]"
                    : "border-slate-200/80 bg-white shadow-sm"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-base font-bold text-white shadow-sm">
                      ر
                      <span
                        className={`absolute -bottom-0.5 -left-0.5 h-3 w-3 rounded-full border-2 ${
                          darkMode
                            ? "border-[#151F32] bg-amber-400"
                            : "border-white bg-blue-800"
                        }`}
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold">روضة الوادي</div>
                      <div className="mt-0.5 flex items-center gap-1 text-[11px] opacity-65">
                        <ReceiptText className="h-3 w-3" />
                        <span>{paidOnce ? "4 عمليات" : "3 عمليات"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Status badge: Dark -> Gold, Light -> Deep Blue */}
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold ${
                      darkMode
                        ? "border-amber-500/40 bg-amber-500/15 text-amber-400"
                        : "border-blue-200 bg-blue-50 text-blue-800"
                    }`}
                  >
                    <Clock className="h-3 w-3" />
                    عليه دين
                  </span>
                </div>

                <div
                  className={`my-3 h-px ${
                    darkMode ? "bg-slate-800" : "bg-slate-100"
                  }`}
                />

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setPaidOnce((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-emerald-600/25 transition active:scale-95 cursor-pointer"
                  >
                    <Wallet className="h-3.5 w-3.5" />
                    <span>{paidOnce ? "إعادة مثال" : "سداد 20$"}</span>
                  </button>

                  <div className="text-left">
                    <div className="flex flex-wrap justify-end gap-1.5 tabular-nums">
                      {yerBalance > 0 && (
                        <span
                          className={`rounded-lg border px-2 py-0.5 text-[11px] font-bold ${
                            darkMode
                              ? "border-amber-500/35 bg-amber-500/10 text-amber-400"
                              : "border-blue-200 bg-blue-50 text-blue-900"
                          }`}
                        >
                          {yerBalance.toLocaleString("en-US")} ر.ي
                        </span>
                      )}
                      <span
                        className={`rounded-lg border px-2 py-0.5 text-[11px] font-bold ${
                          darkMode
                            ? "border-amber-500/35 bg-amber-500/10 text-amber-400"
                            : "border-blue-200 bg-blue-50 text-blue-900"
                        }`}
                      >
                        $ {usdBalance.toFixed(2)}
                      </span>
                    </div>
                    <div className="mt-1 text-[10px] opacity-65 tabular-nums">
                      المعادل ≈ {equivYer.toLocaleString("en-US")} ر.ي
                    </div>
                  </div>
                </div>

                {paidOnce && (
                  <div className="mt-2.5 flex items-center gap-1.5 rounded-xl bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-500">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>تم قيد سداد $20.00 وتحديث الرصيد تلقائياً</span>
                  </div>
                )}
              </div>

              {/* Second Customer Card */}
              <div
                className={`rounded-2xl border p-3 transition-colors ${
                  darkMode
                    ? "border-slate-800 bg-[#151F32]/85"
                    : "border-slate-200/80 bg-white/95 shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-sm font-bold text-white">
                      م
                    </div>
                    <div>
                      <div className="text-xs font-bold">مخبز البركة</div>
                      <div className="text-[10px] opacity-65">آخر سداد: اليوم</div>
                    </div>
                  </div>
                  <span
                    className={`rounded-lg border px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                      darkMode
                        ? "border-amber-500/35 bg-amber-500/10 text-amber-400"
                        : "border-blue-200 bg-blue-50 text-blue-900"
                    }`}
                  >
                    450 ر.س
                  </span>
                </div>
              </div>
            </>
          ) : (
            /* Analytics Screen Preview matching Dafter UI */
            <div
              className={`rounded-2xl border p-4 transition-colors ${
                darkMode
                  ? "border-slate-800 bg-[#151F32]"
                  : "border-slate-200/80 bg-white shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold">مؤشر الديون والتحصيل</div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    darkMode
                      ? "bg-amber-500/15 text-amber-400"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  ● ديون نشطة
                </span>
              </div>

              {/* Donut Ring */}
              <div className="my-4 flex justify-center">
                <div
                  className="relative flex h-28 w-28 items-center justify-center rounded-full"
                  style={{
                    background: `conic-gradient(#10B981 0% ${collectionRate}%, ${
                      darkMode ? "#F59E0B" : "#DC2626"
                    } ${collectionRate}% 100%)`,
                  }}
                >
                  <div
                    className={`flex h-20 w-20 flex-col items-center justify-center rounded-full ${
                      darkMode ? "bg-[#151F32]" : "bg-white"
                    }`}
                  >
                    <span className="text-[9px] opacity-65">نسبة السداد</span>
                    <span className="text-base font-bold tabular-nums">
                      {collectionRate}%
                    </span>
                  </div>
                </div>
              </div>

              <div
                className={`flex items-center justify-between rounded-xl border p-2.5 text-xs ${
                  darkMode
                    ? "border-slate-800 bg-slate-900/50"
                    : "border-slate-100 bg-slate-50"
                }`}
              >
                <span className="opacity-75">الديون المتبقية</span>
                <span
                  className={`font-bold tabular-nums ${
                    darkMode ? "text-amber-400" : "text-red-700"
                  }`}
                >
                  {paidOnce ? "94,274 ر.ي" : "124,274 ر.ي"}
                </span>
              </div>
            </div>
          )}

          {/* Bottom hint */}
          <p className="text-center text-[10px] opacity-60">
            جرّب الضغط على «سداد 20$» أو تبديل الوضع الليلي والنهاري
          </p>
        </div>
      </div>
    </div>
  );
}
