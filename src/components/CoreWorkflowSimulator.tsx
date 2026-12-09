"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  UserPlus,
  Users,
  Mic,
  PlusCircle,
  ArrowLeftRight,
  FileText,
  MessageCircle,
  ShieldCheck,
  Fingerprint,
  Lock,
  Unlock,
  CheckCircle2,
  Printer,
  TrendingUp,
} from "lucide-react";
import type { SiteDictionary } from "@/i18n";
import { siteConfig } from "@/config/site";

type TabId = "customer" | "transaction" | "currency" | "pdf" | "security";
type CurrencyCode = "YER" | "SAR" | "USD";

interface DemoTx {
  id: number;
  type: "debt" | "payment";
  amount: number;
  currency: CurrencyCode;
  desc: string;
  person: string;
  date: string;
}

interface CoreWorkflowSimulatorProps {
  dict: SiteDictionary;
}

export function CoreWorkflowSimulator({ dict }: CoreWorkflowSimulatorProps) {
  const [activeTab, setActiveTab] = useState<TabId>("customer");

  // ── 01: Customer & Sub-persons State ─────────────────────────────────
  const [customerName, setCustomerName] = useState("شركة النور للتجارة");
  const [customerPhone, setCustomerPhone] = useState("771234567");
  const [creditLimit, setCreditLimit] = useState("150000");
  const [repaymentDay, setRepaymentDay] = useState("25 من كل شهر");
  const [subPersons, setSubPersons] = useState<string[]>(["محمد (الابن)", "خالد (المندوب)"]);
  const [newSubPerson, setNewSubPerson] = useState("");
  const [customerSavedMsg, setCustomerSavedMsg] = useState(false);

  // ── 02: Transaction + Voice Input State ──────────────────────────────
  const [txType, setTxType] = useState<"debt" | "payment">("debt");
  const [txAmount, setTxAmount] = useState("15000");
  const [txDesc, setTxDesc] = useState("مواد غذائية ومشروبات");
  const [txPerson, setTxPerson] = useState("محمد (الابن)");
  const [isListening, setIsListening] = useState(false);
  const [txHistory, setTxHistory] = useState<DemoTx[]>([
    {
      id: 1,
      type: "debt",
      amount: 35000,
      currency: "YER",
      desc: "فاتورة بضاعة رقم 104",
      person: "خالد (المندوب)",
      date: "اليوم • 09:15 ص",
    },
    {
      id: 2,
      type: "payment",
      amount: 10000,
      currency: "YER",
      desc: "سداد نقدي دفعة أولى",
      person: "محمد (الابن)",
      date: "أمس • 04:30 م",
    },
  ]);

  // ── 03: Multi-Currency Settlement State ──────────────────────────────
  const [payCurrency, setPayCurrency] = useState<CurrencyCode>("SAR");
  const [payAmount, setPayAmount] = useState("100");
  const [sarRate, setSarRate] = useState<number>(siteConfig.defaultRates.sarToYer);
  const [usdRate, setUsdRate] = useState<number>(siteConfig.defaultRates.usdToYer);

  const initialYer = 25000;
  const initialSar = 200;
  const initialUsd = 50;

  const parsedPay = Math.max(0, Number(payAmount) || 0);
  const payEquivYer =
    payCurrency === "YER"
      ? parsedPay
      : payCurrency === "SAR"
      ? parsedPay * sarRate
      : parsedPay * usdRate;

  const totalInitialEquiv = initialYer + initialSar * sarRate + initialUsd * usdRate;
  const remainingTotalEquiv = Math.max(0, totalInitialEquiv - payEquivYer);

  const remYer = payCurrency === "YER" ? Math.max(0, initialYer - parsedPay) : initialYer;
  const remSar = payCurrency === "SAR" ? Math.max(0, initialSar - parsedPay) : initialSar;
  const remUsd = payCurrency === "USD" ? Math.max(0, initialUsd - parsedPay) : initialUsd;

  // ── 04: PDF / WhatsApp Preview Toggle ────────────────────────────────
  const [pdfViewMode, setPdfViewMode] = useState<"pdf" | "whatsapp">("pdf");

  // ── 05: Period Filter & Security State ───────────────────────────────
  const [period, setPeriod] = useState<"all" | "today" | "week" | "month">("today");
  const [appLocked, setAppLocked] = useState(true);

  const periodStats = {
    all: { rate: 72.6, collected: "330,000 ر.ي", remaining: "124,274 ر.ي", expenses: "42,500 ر.ي" },
    today: { rate: 84.0, collected: "42,000 ر.ي", remaining: "8,000 ر.ي", expenses: "3,500 ر.ي" },
    week: { rate: 76.5, collected: "118,500 ر.ي", remaining: "36,400 ر.ي", expenses: "14,200 ر.ي" },
    month: { rate: 74.2, collected: "265,000 ر.ي", remaining: "92,150 ر.ي", expenses: "31,000 ر.ي" },
  }[period];

  const activeTabInfo =
    dict.howItWorks.tabs.find((t) => t.id === activeTab) ?? dict.howItWorks.tabs[0];

  const handleAddSubPerson = () => {
    const clean = newSubPerson.trim();
    if (!clean) return;
    setSubPersons((prev) => [...prev, clean]);
    setNewSubPerson("");
    setCustomerSavedMsg(true);
    setTimeout(() => setCustomerSavedMsg(false), 2000);
  };

  const handleSimulateVoice = () => {
    setIsListening(true);
    setTimeout(() => {
      setTxType("debt");
      setTxDesc("أرز وسكر وزيت طبخ (إدخال صوتي)");
      setTxAmount("18500");
      setIsListening(false);
    }, 1100);
  };

  const handleAddTx = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(txAmount);
    if (!val || val <= 0) return;
    setTxHistory((prev) => [
      {
        id: Date.now(),
        type: txType,
        amount: val,
        currency: "YER",
        desc: txDesc.trim() || (txType === "debt" ? "عملية دين" : "سند سداد"),
        person: txPerson,
        date: "الآن",
      },
      ...prev.slice(0, 3),
    ]);
  };

  return (
    <section id="guide" className="py-20 sm:py-24 bg-white border-y border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-bold text-blue-800 border border-blue-200">
            {dict.howItWorks.eyebrow}
          </span>
          <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-4xl">
            {dict.howItWorks.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            {dict.howItWorks.subtitle}
          </p>
        </div>

        {/* Main Split Interactive Showcase */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Right Side (RTL): 5 Step Selector Cards */}
          <div className="space-y-3 lg:col-span-5">
            {dict.howItWorks.tabs.map((tab) => {
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full rounded-2xl border p-4 text-right transition-all duration-200 cursor-pointer ${
                    selected
                      ? "border-emerald-500 bg-emerald-50/70 shadow-md shadow-emerald-600/10"
                      : "border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold tabular-nums ${
                        selected
                          ? "bg-emerald-600 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      }`}
                    >
                      {tab.step}
                    </span>
                    <div className="flex-1">
                      <h3
                        className={`text-base font-bold ${
                          selected ? "text-emerald-950" : "text-slate-900"
                        }`}
                      >
                        {tab.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {tab.shortDesc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Bullets for Active Step */}
            <div className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-white shadow-lg">
              <div className="text-xs font-bold text-emerald-400">
                تفاصيل الخطوة {activeTabInfo.step}
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
                {activeTabInfo.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Left Side (RTL): Interactive Live Simulator */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-xl">
              {/* Simulator Top Window Bar */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span className="text-sm font-bold text-slate-800">
                    {activeTabInfo.title}
                  </span>
                </div>
                <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                  محاكي تفاعلي مباشر
                </span>
              </div>

              <div className="p-5 sm:p-6">
                {/* ── TAB 01: CUSTOMER & SUB-PERSONS ── */}
                {activeTab === "customer" && (
                  <div className="space-y-5">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-600">
                          اسم العميل أو المحل
                        </label>
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-600">
                          رقم الهاتف (للتذكير بالواتساب)
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-600">
                          حد الائتمان (ر.ي)
                        </label>
                        <input
                          type="number"
                          value={creditLimit}
                          onChange={(e) => setCreditLimit(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 tabular-nums focus:border-emerald-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-600">
                          موعد السداد الدوري
                        </label>
                        <input
                          type="text"
                          value={repaymentDay}
                          onChange={(e) => setRepaymentDay(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Add Sub-Person */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                        <Users className="h-4 w-4 text-emerald-600" />
                        <span>الأشخاص التابعون لحساب العميل (يظهرون في الفواتير)</span>
                      </div>
                      <div className="mt-3 flex gap-2">
                        <input
                          type="text"
                          value={newSubPerson}
                          onChange={(e) => setNewSubPerson(e.target.value)}
                          placeholder="مثال: سعيد (السائق)"
                          className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleAddSubPerson}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-bold text-white transition cursor-pointer"
                        >
                          <UserPlus className="h-4 w-4" />
                          <span>إضافة تابع</span>
                        </button>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {subPersons.map((p) => (
                          <span
                            key={p}
                            className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                      {customerSavedMsg && (
                        <p className="mt-2 text-xs font-bold text-emerald-600">
                          ✓ تمت إضافة الشخص التابع وتحديث ملف العميل
                        </p>
                      )}
                    </div>

                    {/* Live Preview of Created Customer Card */}
                    <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm">
                      <div className="text-[11px] font-bold text-emerald-700 mb-2">
                        معاينة بطاقة العميل الناتجة داخل التطبيق:
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-base font-bold text-white">
                            {customerName.trim().charAt(0) || "ع"}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-slate-900">
                              {customerName || "عميل جديد"}
                            </div>
                            <div className="text-xs text-slate-500">
                              {subPersons.length} أشخاص تابعين • موعد السداد: {repaymentDay}
                            </div>
                          </div>
                        </div>
                        <div className="text-left">
                          <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-900 tabular-nums">
                            الحد: {Number(creditLimit || 0).toLocaleString("en-US")} ر.ي
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── TAB 02: TRANSACTION + VOICE INPUT ── */}
                {activeTab === "transaction" && (
                  <div className="space-y-5">
                    <form
                      onSubmit={handleAddTx}
                      className="rounded-2xl border border-slate-200 bg-white p-4 space-y-4"
                    >
                      <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
                        <button
                          type="button"
                          onClick={() => setTxType("debt")}
                          className={`rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                            txType === "debt"
                              ? "bg-blue-800 text-white shadow-sm"
                              : "text-slate-600"
                          }`}
                        >
                          تسجيل دين جديد (+)
                        </button>
                        <button
                          type="button"
                          onClick={() => setTxType("payment")}
                          className={`rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                            txType === "payment"
                              ? "bg-emerald-600 text-white shadow-sm"
                              : "text-slate-600"
                          }`}
                        >
                          سند سداد (-)
                        </button>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-bold text-slate-600">
                            المبلغ (ر.ي)
                          </label>
                          <input
                            type="number"
                            value={txAmount}
                            onChange={(e) => setTxAmount(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold tabular-nums focus:border-emerald-500 focus:bg-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-bold text-slate-600">
                            الشخص المستلم / المسدّد
                          </label>
                          <select
                            value={txPerson}
                            onChange={(e) => setTxPerson(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold focus:border-emerald-500 focus:bg-white focus:outline-none"
                          >
                            {subPersons.map((p) => (
                              <option key={p} value={p}>
                                {p}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-600">
                          البيان / تفاصيل البضاعة (أو استخدم الميكروفون)
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={txDesc}
                            onChange={(e) => setTxDesc(e.target.value)}
                            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={handleSimulateVoice}
                            className={`relative inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition cursor-pointer ${
                              isListening
                                ? "bg-red-600 text-white"
                                : "bg-blue-50 text-blue-800 border border-blue-200 hover:bg-blue-100"
                            }`}
                          >
                            {isListening && (
                              <span className="animate-pulse-ring absolute inset-0 rounded-xl bg-red-400" />
                            )}
                            <Mic className="h-4 w-4 relative z-10" />
                            <span className="relative z-10">
                              {isListening ? "جاري الاستماع..." : "إدخال صوتي"}
                            </span>
                          </button>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 py-2.5 text-sm font-bold text-white shadow-md transition cursor-pointer"
                      >
                        <PlusCircle className="h-4 w-4" />
                        <span>حفظ العملية في السجل</span>
                      </button>
                    </form>

                    {/* Recent Ledger Feed */}
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-500">
                        سجل العمليات المباشر:
                      </div>
                      {txHistory.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3"
                        >
                          <div>
                            <div className="text-sm font-bold text-slate-900">
                              {item.desc}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              بواسطة: {item.person} • {item.date}
                            </div>
                          </div>
                          <span
                            className={`rounded-lg px-2.5 py-1 text-xs font-bold tabular-nums ${
                              item.type === "payment"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-blue-50 text-blue-900 border border-blue-200"
                            }`}
                          >
                            {item.type === "payment" ? "-" : "+"}
                            {item.amount.toLocaleString("en-US")} ر.ي
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── TAB 03: MULTI-CURRENCY SETTLEMENT ── */}
                {activeTab === "currency" && (
                  <div className="space-y-5">
                    {/* Customer 3-Currency Snapshot */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-600">
                          رصيد العميل الحالي بالعملات الثلاث (قبل وبعد السداد)
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 tabular-nums">
                          العملة الأساسية: ر.ي
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-3 gap-2.5 text-center">
                        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3">
                          <div className="text-[11px] font-semibold text-slate-600">
                            ريال يمني
                          </div>
                          <div className="mt-1 text-sm font-bold text-blue-900 tabular-nums sm:text-base">
                            {remYer.toLocaleString("en-US")} ر.ي
                          </div>
                        </div>
                        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3">
                          <div className="text-[11px] font-semibold text-slate-600">
                            ريال سعودي
                          </div>
                          <div className="mt-1 text-sm font-bold text-blue-900 tabular-nums sm:text-base">
                            {remSar.toLocaleString("en-US")} ر.س
                          </div>
                        </div>
                        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3">
                          <div className="text-[11px] font-semibold text-slate-600">
                            دولار أمريكي
                          </div>
                          <div className="mt-1 text-sm font-bold text-blue-900 tabular-nums sm:text-base">
                            $ {remUsd.toLocaleString("en-US")}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Settlement & Exchange Rate Box */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                        <ArrowLeftRight className="h-4 w-4 text-emerald-600" />
                        <span>جرّب استلام دفعة سداد بأي عملة:</span>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-bold text-slate-600">
                            عملة السداد
                          </label>
                          <div className="grid grid-cols-3 gap-1.5">
                            {(["YER", "SAR", "USD"] as CurrencyCode[]).map((c) => (
                              <button
                                key={c}
                                type="button"
                                onClick={() => setPayCurrency(c)}
                                className={`rounded-xl py-2 text-xs font-bold border transition cursor-pointer ${
                                  payCurrency === c
                                    ? "border-emerald-600 bg-emerald-600 text-white"
                                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                                }`}
                              >
                                {c === "YER" ? "ر.ي" : c === "SAR" ? "ر.س" : "$"}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-bold text-slate-600">
                            المبلغ المدفوع
                          </label>
                          <input
                            type="number"
                            value={payAmount}
                            onChange={(e) => setPayAmount(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold tabular-nums focus:border-emerald-500 focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] font-semibold text-slate-500">
                            سعر صرف السعودي (ر.ي)
                          </label>
                          <input
                            type="number"
                            value={sarRate}
                            onChange={(e) => setSarRate(Math.max(1, Number(e.target.value) || 1))}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold tabular-nums"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] font-semibold text-slate-500">
                            سعر صرف الدولار (ر.ي)
                          </label>
                          <input
                            type="number"
                            value={usdRate}
                            onChange={(e) => setUsdRate(Math.max(1, Number(e.target.value) || 1))}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold tabular-nums"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs">
                        <div>
                          <span className="text-slate-600">قيمة السداد بالمعادل: </span>
                          <strong className="text-emerald-700 tabular-nums">
                            {payEquivYer.toLocaleString("en-US")} ر.ي
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-600">إجمالي الدين المتبقي ≈ </span>
                          <strong className="text-slate-900 tabular-nums">
                            {remainingTotalEquiv.toLocaleString("en-US")} ر.ي
                          </strong>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── TAB 04: PDF STATEMENT & WHATSAPP REMINDER ── */}
                {activeTab === "pdf" && (
                  <div className="space-y-4">
                    <div className="flex gap-2 rounded-xl bg-white p-1 border border-slate-200">
                      <button
                        type="button"
                        onClick={() => setPdfViewMode("pdf")}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                          pdfViewMode === "pdf"
                            ? "bg-slate-900 text-white"
                            : "text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <FileText className="h-4 w-4" />
                        <span>معاينة كشف حساب PDF</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPdfViewMode("whatsapp")}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                          pdfViewMode === "whatsapp"
                            ? "bg-emerald-600 text-white"
                            : "text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>معاينة رسالة واتساب</span>
                      </button>
                    </div>

                    {pdfViewMode === "pdf" ? (
                      <div className="rounded-2xl border border-slate-300 bg-white p-5 shadow-md">
                        {/* A4 Header */}
                        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                          <div className="flex items-center gap-3">
                            <Image
                              src="/images/logo_pdf.png"
                              alt="شعار كشف الحساب"
                              width={40}
                              height={40}
                              className="h-10 w-10 rounded-lg object-contain"
                            />
                            <div>
                              <div className="text-sm font-bold text-slate-900">
                                بقالة الخير التجارية
                              </div>
                              <div className="text-[11px] text-slate-500">
                                كشف حساب عميل تفصيلي • 2026/12/09
                              </div>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">
                            <Printer className="h-3.5 w-3.5" />
                            PDF جاهز
                          </span>
                        </div>

                        <div className="my-3 flex flex-wrap justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs">
                          <span>
                            العميل: <strong>روضة الوادي</strong>
                          </span>
                          <span className="tabular-nums">
                            الرصيد المتبقي: <strong className="text-blue-900">1,200 ر.ي + $33.33</strong>
                          </span>
                        </div>

                        <table className="w-full text-right text-xs">
                          <thead>
                            <tr className="border-b border-slate-200 text-slate-500">
                              <th className="py-2 font-semibold">التاريخ</th>
                              <th className="py-2 font-semibold">البيان</th>
                              <th className="py-2 font-semibold">النوع</th>
                              <th className="py-2 font-semibold text-left">المبلغ</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 tabular-nums">
                            <tr>
                              <td className="py-2">12/01</td>
                              <td className="py-2">مشتريات بضاعة عامة</td>
                              <td className="py-2 text-blue-800 font-semibold">دين</td>
                              <td className="py-2 text-left font-bold">$ 100.00</td>
                            </tr>
                            <tr>
                              <td className="py-2">12/04</td>
                              <td className="py-2">سند قبض نقدي</td>
                              <td className="py-2 text-emerald-700 font-semibold">سداد</td>
                              <td className="py-2 text-left font-bold text-emerald-700">- $ 66.67</td>
                            </tr>
                            <tr>
                              <td className="py-2">12/06</td>
                              <td className="py-2">مشروبات ومستلزمات</td>
                              <td className="py-2 text-blue-800 font-semibold">دين</td>
                              <td className="py-2 text-left font-bold">1,200 ر.ي</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-emerald-200 bg-[#E7F8EE] p-5">
                        <div className="mx-auto max-w-md rounded-2xl bg-white p-4 shadow-sm text-sm leading-relaxed text-slate-800">
                          <div className="text-xs font-bold text-emerald-700 mb-2">
                            رسالة واتساب جاهزة بضغطة زر:
                          </div>
                          <p>
                            السلام عليكم <strong>روضة الوادي</strong>، تحية طيبة من{" "}
                            <strong>بقالة الخير التجارية</strong>.
                            <br />
                            نود تذكيركم بأن الرصيد المتبقي عليكم حتى تاريخه هو:
                            <br />• <strong>1,200 ر.ي</strong>
                            <br />• <strong>$ 33.33</strong>
                            <br />
                            المعادل التقريبي: <strong>51,195 ر.ي</strong>.
                            <br />
                            شاكرين لكم حسن تعاملكم.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ── TAB 05: ANALYTICS, EXPENSES & APP LOCK ── */}
                {activeTab === "security" && (
                  <div className="space-y-4">
                    {/* Period Filters */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
                          <TrendingUp className="h-4 w-4 text-emerald-600" />
                          فلتر التحليلات والمصروفات
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {(
                            [
                              ["all", "الكل"],
                              ["today", "هذا اليوم"],
                              ["week", "هذا الأسبوع"],
                              ["month", "هذا الشهر"],
                            ] as const
                          ).map(([key, label]) => (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setPeriod(key)}
                              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                                period === key
                                  ? "bg-slate-900 text-white"
                                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-2.5 text-center tabular-nums">
                        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5">
                          <div className="text-[11px] text-slate-600">نسبة التحصيل</div>
                          <div className="mt-0.5 text-sm font-bold text-emerald-700">
                            {periodStats.rate}%
                          </div>
                        </div>
                        <div className="rounded-xl bg-red-50 border border-red-200 p-2.5">
                          <div className="text-[11px] text-slate-600">الديون المتبقية</div>
                          <div className="mt-0.5 text-sm font-bold text-red-700">
                            {periodStats.remaining}
                          </div>
                        </div>
                        <div className="rounded-xl bg-slate-100 border border-slate-200 p-2.5">
                          <div className="text-[11px] text-slate-600">المصروفات</div>
                          <div className="mt-0.5 text-sm font-bold text-slate-900">
                            {periodStats.expenses}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Interactive App Lock Simulator */}
                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-900 p-4 text-white">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                            appLocked ? "bg-amber-500/20 text-amber-400" : "bg-emerald-500/20 text-emerald-400"
                          }`}
                        >
                          {appLocked ? <Lock className="h-5 w-5" /> : <Unlock className="h-5 w-5" />}
                        </div>
                        <div>
                          <div className="text-sm font-bold flex items-center gap-1.5">
                            <ShieldCheck className="h-4 w-4 text-emerald-400" />
                            قفل التطبيق بالبصمة والنمط
                          </div>
                          <div className="text-xs text-slate-300">
                            {appLocked
                              ? "الدفتر مقفل تلقائياً — اضغط للفتح بالبصمة"
                              : "تم التحقق من الهوية بنجاح — بياناتك محمية"}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAppLocked((v) => !v)}
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-bold text-white transition cursor-pointer"
                      >
                        <Fingerprint className="h-4 w-4" />
                        <span>{appLocked ? "تجربة فتح بالبصمة" : "إعادة القفل"}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
