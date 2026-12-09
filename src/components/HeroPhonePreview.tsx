"use client";

import React, { useState } from "react";
import {
  Clock,
  CheckCircle2,
  PieChart,
  Users,
  Wallet,
  Phone,
  LayoutGrid,
  ReceiptText,
  BarChart3,
  Settings,
  Hourglass,
  Search,
} from "lucide-react";

export function HeroPhonePreview() {
  const [activeTab, setActiveTab] = useState<"customers" | "analytics">("analytics");
  const [paidOnce, setPaidOnce] = useState(false);

  const yerBalance = paidOnce ? 0 : 999;
  const sarBalance = paidOnce ? 50 : 100;
  const equivYer = Math.round(yerBalance + sarBalance * 412);
  const collectionRate = paidOnce ? 78.4 : 72.0;

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      {/* Ambient glow behind phone */}
      <div className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-emerald-500/25 via-amber-500/15 to-blue-600/20 blur-2xl" />

      {/* Top Interactive Controls Pill */}
      <div className="relative z-10 mb-3 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/95 px-3.5 py-2 shadow-sm backdrop-blur">
        <span className="text-xs font-bold text-slate-700">
          واجهة التطبيق الحقيقية
        </span>
        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setActiveTab("analytics")}
            className={`rounded-lg px-2.5 py-1 transition cursor-pointer ${
              activeTab === "analytics"
                ? "bg-[#10B981] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            التحليلات
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("customers")}
            className={`rounded-lg px-2.5 py-1 transition cursor-pointer ${
              activeTab === "customers"
                ? "bg-[#10B981] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            العملاء
          </button>
        </div>
      </div>

      {/* Smartphone Frame matching real Dafter App */}
      <div className="relative z-10 overflow-hidden rounded-[2.4rem] border-[6px] border-slate-900 bg-[#0F1624] text-slate-100 shadow-2xl">
        {/* Status bar */}
        <div className="flex items-center justify-between bg-[#132528] px-6 pt-2.5 pb-1.5 text-[11px] font-medium text-slate-300">
          <span className="tabular-nums">2:24</span>
          <div className="h-3.5 w-16 rounded-full bg-black/40" />
          <span className="tabular-nums">98%</span>
        </div>

        {/* App Header */}
        <div className="bg-gradient-to-b from-[#132528] to-[#0F1624] px-4 pt-1.5 pb-3 text-center">
          <h3 className="text-sm font-bold text-white">
            {activeTab === "analytics" ? "لوحة التحكم والتحليلات" : "العملاء"}
          </h3>
        </div>

        {/* Screen Content */}
        <div className="px-3.5 pb-3 min-h-[370px]">
          {activeTab === "analytics" ? (
            <div className="space-y-3">
              {/* Filter Chips */}
              <div className="flex items-center justify-between gap-2 text-[10px]">
                <span className="rounded-full border border-[#253247] bg-[#172030] px-2.5 py-1 font-bold text-slate-200">
                  الكل
                </span>
                <div className="flex items-center gap-1 rounded-full border border-[#253247] bg-[#172030] p-0.5 font-bold">
                  <span className="rounded-full border border-emerald-500/60 bg-emerald-500/20 px-2.5 py-0.5 text-emerald-300">
                    معادل
                  </span>
                  <span className="px-2 py-0.5 text-slate-400">ر.ي</span>
                  <span className="px-2 py-0.5 text-slate-400">ر.س</span>
                  <span className="px-2 py-0.5 text-slate-400">$</span>
                </div>
              </div>

              {/* Donut Chart Card */}
              <div className="rounded-2xl border border-[#253247] bg-[#172030] p-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                      <PieChart className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-xs font-bold text-white">مؤشر الديون والتحصيل</span>
                  </div>
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-2 py-0.5 text-[9px] font-bold text-amber-400">
                    • ديون نشطة
                  </span>
                </div>

                <div className="my-3 flex justify-center">
                  <div
                    className="relative flex h-28 w-28 items-center justify-center rounded-full"
                    style={{
                      background: `conic-gradient(#10B981 0% ${collectionRate}%, #D97706 ${collectionRate}% 100%)`,
                    }}
                  >
                    <div className="flex h-19 w-19 flex-col items-center justify-center rounded-full bg-[#172030]">
                      <span className="text-[9px] text-slate-400">نسبة السداد</span>
                      <span className="text-base font-bold text-white tabular-nums">
                        {collectionRate.toFixed(1)}%
                      </span>
                      <span className="text-[8px] text-slate-400">من المعاملات</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-[#2B394F] bg-[#1F2B3D] p-2.5">
                    <div className="flex items-center justify-between">
                      <Hourglass className="h-3.5 w-3.5 text-amber-400" />
                      <span className="text-[9px] font-bold text-amber-400 tabular-nums">
                        {Math.round(100 - collectionRate)}%
                      </span>
                    </div>
                    <div className="mt-1 text-[10px] text-slate-400">الديون المتبقية</div>
                    <div className="text-xs font-bold text-amber-400 tabular-nums">
                      {paidOnce ? "107,874" : "128,474"} ر.ي
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#2B394F] bg-[#1F2B3D] p-2.5">
                    <div className="flex items-center justify-between">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-[9px] font-bold text-emerald-400 tabular-nums">
                        {Math.round(collectionRate)}%
                      </span>
                    </div>
                    <div className="mt-1 text-[10px] text-slate-400">إجمالي المدفوعات</div>
                    <div className="text-xs font-bold text-emerald-400 tabular-nums">
                      {paidOnce ? "351,742" : "331,142"} ر.ي
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="rounded-xl border border-[#253247] bg-[#172030] p-2.5">
                  <div className="text-slate-400">إجمالي العملاء</div>
                  <div className="mt-0.5 text-sm font-bold text-white tabular-nums">11</div>
                </div>
                <div className="rounded-xl border border-[#253247] bg-[#172030] p-2.5">
                  <div className="text-slate-400">إجمالي العمليات</div>
                  <div className="mt-0.5 text-sm font-bold text-white tabular-nums">80</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              {/* Search bar */}
              <div className="flex items-center gap-2 rounded-xl border border-[#253247] bg-[#172030] px-3 py-2 text-[11px] text-slate-400">
                <Search className="h-3.5 w-3.5" />
                <span>ابحث عن عميل...</span>
              </div>

              {/* Customer Card 1 */}
              <div className="rounded-2xl border border-[#253247] bg-[#172030] p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#10B981] text-xs font-bold text-white">
                      أ
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">أحمد سالم</div>
                      <div className="text-[10px] text-slate-400">2 عملية</div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[9px] font-bold text-emerald-400">
                    <CheckCircle2 className="h-2.5 w-2.5" />
                    خالص
                  </span>
                </div>
              </div>

              {/* Customer Card 2 (Interactive Payment) */}
              <div className="rounded-2xl border border-[#253247] bg-[#172030] p-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#5B63F6] text-xs font-bold text-white">
                      م
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">محمد الصالح</div>
                      <div className="flex items-center gap-1 text-[10px] text-slate-400" dir="ltr">
                        <Phone className="h-2.5 w-2.5" />
                        +967739473030
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/15 px-2 py-0.5 text-[9px] font-bold text-amber-400">
                    <Clock className="h-2.5 w-2.5" />
                    عليه دين
                  </span>
                </div>

                <div className="mt-2.5 border-t border-[#253247] pt-2.5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setPaidOnce((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#10B981] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-500 cursor-pointer"
                  >
                    <Wallet className="h-3 w-3" />
                    {paidOnce ? "إعادة" : "سداد"}
                  </button>
                  <div className="text-left">
                    <div className="flex gap-1 justify-end">
                      <span className="rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-bold text-amber-400 tabular-nums">
                        {yerBalance} ر.ي
                      </span>
                      <span className="rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-bold text-amber-400 tabular-nums">
                        {sarBalance} ر.س
                      </span>
                    </div>
                    <div className="mt-0.5 text-[10px] text-slate-400 tabular-nums">
                      المعادل ≈ {equivYer.toLocaleString()} ر.ي
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Navigation Bar */}
        <div className="grid grid-cols-5 border-t border-[#253247] bg-[#111927] px-2 py-2 text-[9px]">
          <button
            type="button"
            onClick={() => setActiveTab("analytics")}
            className={`flex flex-col items-center gap-0.5 cursor-pointer ${
              activeTab === "analytics" ? "text-[#10B981] font-bold" : "text-slate-400"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>الرئيسية</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("customers")}
            className={`flex flex-col items-center gap-0.5 cursor-pointer ${
              activeTab === "customers" ? "text-[#10B981] font-bold" : "text-slate-400"
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>العملاء</span>
          </button>
          <div className="flex flex-col items-center gap-0.5 text-slate-400">
            <ReceiptText className="h-3.5 w-3.5" />
            <span>المصروفات</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 text-slate-400">
            <BarChart3 className="h-3.5 w-3.5" />
            <span>التقارير</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 text-slate-400">
            <Settings className="h-3.5 w-3.5" />
            <span>الإعدادات</span>
          </div>
        </div>
      </div>
    </div>
  );
}
