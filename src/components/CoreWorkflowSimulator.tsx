"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Search,
  Plus,
  Mic,
  Calculator,
  Phone,
  MessageCircle,
  FileText,
  Share2,
  ReceiptText,
  Wallet,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  ChevronDown,
  ChevronLeft,
  Calendar,
  LayoutGrid,
  Users,
  BarChart3,
  Settings,
  Store,
  RefreshCw,
  Save,
  User,
  NotebookPen,
  DollarSign,
  PieChart,
  Hourglass,
  Pencil,
  X,
} from "lucide-react";
import type { SiteDictionary } from "@/i18n";
import { siteConfig } from "@/config/site";

type TabId = "customer" | "transaction" | "currency" | "pdf" | "security";
type CurrencyCode = "YER" | "SAR" | "USD";
type BottomNavTab = "home" | "customers" | "expenses" | "reports" | "settings";

interface CustomerItem {
  id: number;
  name: string;
  initial: string;
  avatarBg: string;
  phone?: string;
  txCount: number;
  status: "clear" | "debt";
  lastPayment?: string;
  yer: number;
  sar: number;
  usd: number;
}

interface TxItem {
  id: number;
  type: "debt" | "payment";
  title: string;
  date: string;
  amount: number;
  currency: CurrencyCode;
  person?: string;
}

interface CoreWorkflowSimulatorProps {
  dict: SiteDictionary;
}

const CURRENCY_SYMBOL: Record<CurrencyCode, string> = {
  YER: "ر.ي",
  SAR: "ر.س",
  USD: "$",
};

export function CoreWorkflowSimulator({ dict }: CoreWorkflowSimulatorProps) {
  const [activeTab, setActiveTab] = useState<TabId>("customer");

  // ── 01: Customers List + Add Customer Bottom Sheet ───────────────────
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddCustomerSheet, setShowAddCustomerSheet] = useState(false);
  const [newCustName, setNewCustName] = useState("");
  const [newCustPhone, setNewCustPhone] = useState("");
  const [newCustLimit, setNewCustLimit] = useState("");
  const [customers, setCustomers] = useState<CustomerItem[]>([
    {
      id: 1,
      name: "أحمد سالم",
      initial: "أ",
      avatarBg: "bg-[#10B981]",
      txCount: 2,
      status: "clear",
      yer: 0,
      sar: 0,
      usd: 0,
    },
    {
      id: 2,
      name: "عبد الله علي",
      initial: "ع",
      avatarBg: "bg-[#5B63F6]",
      phone: "739464676",
      txCount: 3,
      status: "debt",
      lastPayment: "5,000 ر.ي (12/05)",
      yer: 6200,
      sar: 0,
      usd: 0,
    },
    {
      id: 3,
      name: "محمد الصالح",
      initial: "م",
      avatarBg: "bg-[#5B63F6]",
      phone: "+967739473030",
      txCount: 32,
      status: "debt",
      lastPayment: "162,116 ر.ي (11/30)",
      yer: 999,
      sar: 100,
      usd: 0,
    },
  ]);

  // ── 02: Customer Details + Add Transaction Sheet ─────────────────────
  const [txFilter, setTxFilter] = useState<"ALL" | CurrencyCode>("ALL");
  const [showAddTxSheet, setShowAddTxSheet] = useState(true);
  const [txCurrency, setTxCurrency] = useState<CurrencyCode>("SAR");
  const [txAmount, setTxAmount] = useState("150");
  const [txDesc, setTxDesc] = useState("فاتورة مواد غذائية");
  const [txPerson, setTxPerson] = useState("اسامة بوعسكر");
  const [txNote, setTxNote] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [txList, setTxList] = useState<TxItem[]>([
    {
      id: 1,
      type: "debt",
      title: "غطاء مكيف",
      date: "2026-12-03",
      amount: 1,
      currency: "YER",
    },
    {
      id: 2,
      type: "debt",
      title: "مكيف",
      date: "2026-12-01",
      amount: 1000,
      currency: "YER",
    },
    {
      id: 3,
      type: "payment",
      title: "إيصال سداد",
      date: "2026-11-30",
      amount: 162116,
      currency: "YER",
      person: "اسامة بوعسكر",
    },
    {
      id: 4,
      type: "payment",
      title: "إيصال سداد",
      date: "2026-11-25",
      amount: 2001,
      currency: "YER",
    },
  ]);

  // ── 03: Payment (تسجيل سداد) Bottom Sheet ────────────────────────────
  const [payDebtCurrency, setPayDebtCurrency] = useState<CurrencyCode>("SAR");
  const [receivedOtherCurrency, setReceivedOtherCurrency] = useState(false);
  const [payAmount, setPayAmount] = useState("50");
  const [paySavedToast, setPaySavedToast] = useState(false);

  // ── 04: PDF / WhatsApp View ──────────────────────────────────────────
  const [pdfViewMode, setPdfViewMode] = useState<"pdf" | "whatsapp">("pdf");

  // ── 05: Dashboard Analytics & Settings ───────────────────────────────
  const [homeOrSettings, setHomeOrSettings] = useState<"home" | "settings">("home");
  const [dashCurrency, setDashCurrency] = useState<"equiv" | CurrencyCode>("equiv");
  const [dashPeriod, setDashPeriod] = useState<"all" | "month" | "today">("all");
  const [sarRate, setSarRate] = useState<number>(412);
  const [usdRate, setUsdRate] = useState<number>(1500);
  const [ratesSaved, setRatesSaved] = useState(false);

  const activeTabInfo =
    dict.howItWorks.tabs.find((t) => t.id === activeTab) ?? dict.howItWorks.tabs[0];

  const dashStats = {
    all: { rate: 72.0, paid: "331,142", remaining: "128,474", clients: 11, debtors: 10, txs: 80 },
    month: { rate: 76.4, paid: "184,200", remaining: "56,900", clients: 9, debtors: 7, txs: 41 },
    today: { rate: 84.0, paid: "42,000", remaining: "8,000", clients: 4, debtors: 2, txs: 7 },
  }[dashPeriod];

  const filteredCustomers = customers.filter((c) =>
    c.name.includes(searchQuery.trim())
  );

  const mohammedEquiv = Math.round(999 + 100 * sarRate);

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newCustName.trim();
    if (!clean) return;
    setCustomers((prev) => [
      {
        id: Date.now(),
        name: clean,
        initial: clean[0] ?? "ع",
        avatarBg: "bg-[#5B63F6]",
        phone: newCustPhone.trim() || "770000000",
        txCount: 0,
        status: "clear",
        yer: 0,
        sar: 0,
        usd: 0,
      },
      ...prev,
    ]);
    setNewCustName("");
    setNewCustPhone("");
    setNewCustLimit("");
    setShowAddCustomerSheet(false);
  };

  const handleVoiceSimulate = () => {
    setIsListening(true);
    setTimeout(() => {
      setTxDesc("أكياس أرز وسكر (إدخال صوتي)");
      setTxAmount("250");
      setIsListening(false);
    }, 950);
  };

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(txAmount);
    if (!val || val <= 0) return;
    setTxList((prev) => [
      {
        id: Date.now(),
        type: "debt",
        title: txDesc.trim() || "عملية جديدة",
        date: "2026-12-09",
        amount: val,
        currency: txCurrency,
        person: txPerson !== "بدون تحديد شخص" ? txPerson : undefined,
      },
      ...prev,
    ]);
    setShowAddTxSheet(false);
  };

  const handleSavePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setPaySavedToast(true);
    setTimeout(() => setPaySavedToast(false), 2200);
  };

  // Determine active bottom nav highlight for realistic frame
  const currentBottomNav: BottomNavTab =
    activeTab === "customer"
      ? "customers"
      : activeTab === "security"
      ? homeOrSettings === "settings"
        ? "settings"
        : "home"
      : "customers";

  return (
    <section id="guide" className="py-20 sm:py-24 bg-white border-y border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-800 border border-emerald-200">
            {dict.howItWorks.eyebrow}
          </span>
          <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-4xl">
            {dict.howItWorks.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            {dict.howItWorks.subtitle}
          </p>
        </div>

        {/* Main Split Showcase */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Right Column (RTL): 5 Real-App Flow Tabs */}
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
                        className={`text-sm font-bold sm:text-base ${
                          selected ? "text-slate-900" : "text-slate-800"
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

            {/* Selected Step Bullets */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="text-xs font-bold text-emerald-700 mb-3">
                ماذا تعرض هذه الشاشة في التطبيق الحقيقي؟
              </div>
              <ul className="space-y-2.5">
                {activeTabInfo.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Left Column (RTL): Authentic Smartphone Simulator matching real Dafter App UI */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full max-w-[400px]">
              {/* Ambient glow */}
              <div className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-emerald-500/20 via-slate-900/15 to-amber-500/15 blur-2xl" />

              {/* Phone Shell */}
              <div className="relative z-10 overflow-hidden rounded-[2.5rem] border-[6px] border-slate-900 bg-[#0F1624] text-slate-100 shadow-2xl">
                {/* Android-style Status Bar */}
                <div className="flex items-center justify-between bg-[#132528] px-6 pt-2.5 pb-1.5 text-[11px] font-medium text-slate-300">
                  <span className="tabular-nums">2:24</span>
                  <div className="h-3.5 w-16 rounded-full bg-black/40" />
                  <span className="tabular-nums">98%</span>
                </div>

                {/* ────────────────────────────────────────────────────────── */}
                {/* TAB 1: العملاء + نافذة إضافة عميل جديد                  */}
                {/* ────────────────────────────────────────────────────────── */}
                {activeTab === "customer" && (
                  <div className="relative flex h-[600px] flex-col bg-[#0F1624]">
                    {/* App Header */}
                    <div className="bg-gradient-to-b from-[#132528] to-[#0F1624] px-4 pt-2 pb-3 text-center">
                      <h3 className="text-base font-bold text-white">العملاء</h3>
                    </div>

                    {/* Search Bar */}
                    <div className="px-4 pb-3">
                      <div className="flex items-center gap-2 rounded-xl border border-[#253247] bg-[#172030] px-3 py-2.5 text-xs text-slate-400">
                        <Search className="h-4 w-4 text-slate-400" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="ابحث عن عميل..."
                          className="w-full bg-transparent text-xs text-white placeholder:text-slate-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Customers Cards */}
                    <div className="flex-1 space-y-3 overflow-y-auto px-4 pb-16">
                      {filteredCustomers.map((c) => (
                        <div
                          key={c.id}
                          className="rounded-2xl border border-[#253247] bg-[#172030] p-3.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <div className="relative">
                                <div
                                  className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white ${c.avatarBg}`}
                                >
                                  {c.initial}
                                </div>
                                <span
                                  className={`absolute -bottom-0.5 -left-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#172030] ${
                                    c.status === "clear" ? "bg-emerald-400" : "bg-amber-400"
                                  }`}
                                />
                              </div>
                              <div>
                                <div className="text-sm font-bold text-white">{c.name}</div>
                                <div className="mt-0.5 flex items-center gap-2 text-[10px] text-slate-400">
                                  {c.phone && (
                                    <span className="inline-flex items-center gap-1" dir="ltr">
                                      <Phone className="h-2.5 w-2.5" />
                                      {c.phone}
                                    </span>
                                  )}
                                  <span>{c.txCount} عملية</span>
                                </div>
                              </div>
                            </div>

                            {c.status === "clear" ? (
                              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                                <CheckCircle2 className="h-3 w-3" />
                                خالص
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-400">
                                <Clock className="h-3 w-3" />
                                عليه دين
                              </span>
                            )}
                          </div>

                          <div className="mt-3 border-t border-[#253247] pt-2.5 flex items-center justify-between gap-2">
                            {c.status === "clear" ? (
                              <>
                                <span className="text-[11px] font-semibold text-emerald-400">
                                  الحساب سليم ومكتمل
                                </span>
                                <span className="text-xs font-bold text-slate-300 tabular-nums">
                                  الرصيد: <span className="text-emerald-400">0 ر.ي</span>
                                </span>
                              </>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => setActiveTab("currency")}
                                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#10B981] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-500 cursor-pointer"
                                >
                                  <Wallet className="h-3.5 w-3.5" />
                                  سداد
                                </button>
                                <div className="text-left">
                                  {c.lastPayment && (
                                    <div className="text-[10px] text-slate-400">
                                      آخر سداد: {c.lastPayment}
                                    </div>
                                  )}
                                  {c.sar > 0 ? (
                                    <div className="mt-1 flex flex-wrap justify-end gap-1">
                                      <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-bold text-amber-400 tabular-nums">
                                        {c.yer} ر.ي
                                      </span>
                                      <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-bold text-amber-400 tabular-nums">
                                        {c.sar} ر.س
                                      </span>
                                      <div className="w-full text-[10px] text-slate-400 tabular-nums">
                                        المعادل ≈ {mohammedEquiv.toLocaleString()} ر.ي
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="text-xs font-bold text-slate-300 tabular-nums">
                                      الرصيد عليه:{" "}
                                      <span className="text-amber-400">
                                        {c.yer.toLocaleString()} ر.ي
                                      </span>
                                    </div>
                                  )}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Floating + Button */}
                    <button
                      type="button"
                      onClick={() => setShowAddCustomerSheet(true)}
                      aria-label="إضافة عميل جديد"
                      className="absolute bottom-16 left-4 z-20 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10B981] text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-500 cursor-pointer"
                    >
                      <Plus className="h-6 w-6" />
                    </button>

                    {/* Add Customer Bottom Sheet */}
                    {showAddCustomerSheet && (
                      <div className="absolute inset-0 z-30 flex items-end bg-black/60 backdrop-blur-[1px]">
                        <form
                          onSubmit={handleAddCustomer}
                          className="w-full rounded-t-3xl border-t border-[#2B394F] bg-[#172030] p-4 shadow-2xl"
                        >
                          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-600" />
                          <div className="flex items-center justify-between mb-1">
                            <span className="w-6" />
                            <h4 className="text-sm font-bold text-white">إضافة عميل جديد</h4>
                            <button
                              type="button"
                              onClick={() => setShowAddCustomerSheet(false)}
                              className="text-slate-400 hover:text-white cursor-pointer"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="text-center text-[11px] text-slate-400 mb-3">
                            أدخل بيانات العميل الجديد
                          </p>

                          <div className="space-y-2.5">
                            <div className="flex items-center gap-2 rounded-xl border border-[#2B394F] bg-[#1F2B3D] px-3 py-2.5">
                              <User className="h-4 w-4 text-slate-400" />
                              <input
                                type="text"
                                value={newCustName}
                                onChange={(e) => setNewCustName(e.target.value)}
                                placeholder="اسم العميل"
                                className="w-full bg-transparent text-xs text-white placeholder:text-slate-400 focus:outline-none"
                              />
                              <Mic className="h-4 w-4 text-slate-400" />
                            </div>
                            <div className="flex items-center gap-2 rounded-xl border border-[#2B394F] bg-[#1F2B3D] px-3 py-2.5">
                              <Phone className="h-4 w-4 text-slate-400" />
                              <input
                                type="text"
                                value={newCustPhone}
                                onChange={(e) => setNewCustPhone(e.target.value)}
                                placeholder="رقم الهاتف"
                                className="w-full bg-transparent text-xs text-white placeholder:text-slate-400 focus:outline-none"
                              />
                            </div>
                            <div className="flex items-center gap-2 rounded-xl border border-[#2B394F] bg-[#1F2B3D] px-3 py-2.5">
                              <Clock className="h-4 w-4 text-slate-400" />
                              <input
                                type="text"
                                value={newCustLimit}
                                onChange={(e) => setNewCustLimit(e.target.value)}
                                placeholder="سقف الدين (اختياري)"
                                className="w-full bg-transparent text-xs text-white placeholder:text-slate-400 focus:outline-none"
                              />
                            </div>
                            <button
                              type="submit"
                              className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#10B981] py-2.5 text-xs font-bold text-white hover:bg-emerald-500 cursor-pointer"
                            >
                              <Plus className="h-4 w-4" />
                              إضافة العميل
                            </button>
                          </div>
                        </form>
                      </div>
                    )}
                  </div>
                )}

                {/* ────────────────────────────────────────────────────────── */}
                {/* TAB 2: تفاصيل العميل + إضافة عملية جديدة                */}
                {/* ────────────────────────────────────────────────────────── */}
                {activeTab === "transaction" && (
                  <div className="relative flex h-[600px] flex-col bg-[#0F1624]">
                    {/* Top Bar */}
                    <div className="flex items-center justify-between bg-[#132528] px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <ArrowRight className="h-4 w-4 text-slate-200" />
                        <span className="text-sm font-bold text-white">تفاصيل العميل</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-emerald-400">
                        <Wallet className="h-4 w-4" />
                        <ReceiptText className="h-4 w-4" />
                        <Share2 className="h-4 w-4" />
                        <FileText className="h-4 w-4" />
                      </div>
                    </div>

                    {/* Customer Header Card */}
                    <div className="mx-3 mt-2.5 rounded-2xl border border-[#253247] bg-[#172030] p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-600 text-sm font-bold text-white">
                            م
                          </div>
                          <div>
                            <div className="text-sm font-bold text-white">محمد الصالح</div>
                            <div className="text-[10px] text-slate-400" dir="ltr">
                              +967739473030
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400">
                            <MessageCircle className="h-3.5 w-3.5" />
                          </span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600/20 text-emerald-400">
                            <Phone className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px]">
                        <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-emerald-300">
                          الأشخاص المرتبطون 2/4
                        </span>
                        <span className="rounded-lg border border-[#2B394F] bg-[#1F2B3D] px-2 py-1 text-slate-300">
                          تحديد سقف الدين
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between border-t border-[#253247] pt-2">
                        <div className="flex gap-1.5">
                          <span className="rounded-md border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 text-[10px] font-bold text-rose-400 tabular-nums">
                            999 ر.ي
                          </span>
                          <span className="rounded-md border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 text-[10px] font-bold text-rose-400 tabular-nums">
                            100 ر.س
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-rose-400 tabular-nums">
                          المعادل ≈ {mohammedEquiv.toLocaleString()} ر.ي
                        </span>
                      </div>
                    </div>

                    {/* Currency Filter Pills */}
                    <div className="mt-2.5 flex items-center gap-1.5 px-3 overflow-x-auto">
                      {(
                        [
                          { id: "ALL", label: "الكل" },
                          { id: "YER", label: "يمني (ر.ي)" },
                          { id: "SAR", label: "سعودي (ر.س)" },
                          { id: "USD", label: "دولار ($)" },
                        ] as const
                      ).map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setTxFilter(f.id)}
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition cursor-pointer ${
                            txFilter === f.id
                              ? "bg-[#10B981] text-white"
                              : "border border-[#253247] bg-[#172030] text-slate-300"
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>

                    {/* Transactions List */}
                    <div className="mt-2.5 flex-1 space-y-2 overflow-y-auto px-3 pb-16">
                      {txList
                        .filter((t) => txFilter === "ALL" || t.currency === txFilter)
                        .map((tx) => (
                          <div
                            key={tx.id}
                            className={`flex items-center justify-between rounded-2xl border p-3 ${
                              tx.type === "payment"
                                ? "border-emerald-500/30 bg-emerald-950/50"
                                : "border-[#253247] bg-[#172030]"
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <div
                                className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                                  tx.type === "payment"
                                    ? "bg-emerald-500/20 text-emerald-400"
                                    : "bg-rose-500/20 text-rose-400"
                                }`}
                              >
                                {tx.type === "payment" ? (
                                  <Wallet className="h-4 w-4" />
                                ) : (
                                  <ReceiptText className="h-4 w-4" />
                                )}
                              </div>
                              <div>
                                <div
                                  className={`text-xs font-bold ${
                                    tx.type === "payment" ? "text-emerald-300" : "text-white"
                                  }`}
                                >
                                  {tx.title}
                                </div>
                                <div className="text-[10px] text-slate-400 tabular-nums">
                                  {tx.date}
                                </div>
                                {tx.person && (
                                  <span className="mt-1 inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] text-emerald-300">
                                    <User className="h-2.5 w-2.5" />
                                    {tx.person}
                                  </span>
                                )}
                              </div>
                            </div>

                            <div
                              className={`text-xs font-bold tabular-nums ${
                                tx.type === "payment" ? "text-emerald-400" : "text-rose-400"
                              }`}
                              dir="ltr"
                            >
                              {tx.type === "payment" ? "-" : "+"}{" "}
                              {tx.amount.toLocaleString()} {CURRENCY_SYMBOL[tx.currency]}
                            </div>
                          </div>
                        ))}
                    </div>

                    {/* Bottom Dual Buttons */}
                    <div className="absolute bottom-3 inset-x-3 z-20 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setShowAddTxSheet(true)}
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-[#10B981] py-2.5 text-xs font-bold text-white shadow-lg cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                        إضافة عملية
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("currency")}
                        className="flex items-center justify-center gap-1.5 rounded-xl border border-[#10B981] bg-[#0F1624] py-2.5 text-xs font-bold text-emerald-400 cursor-pointer"
                      >
                        <ReceiptText className="h-4 w-4" />
                        إيصال سداد
                      </button>
                    </div>

                    {/* Add Transaction Bottom Sheet */}
                    {showAddTxSheet && (
                      <div className="absolute inset-0 z-30 flex items-end bg-black/60 backdrop-blur-[1px]">
                        <form
                          onSubmit={handleAddTransaction}
                          className="w-full rounded-t-3xl border-t border-[#2B394F] bg-[#172030] p-4 shadow-2xl"
                        >
                          <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-slate-600" />
                          <div className="flex items-center justify-between rounded-2xl bg-emerald-950/80 border border-emerald-500/30 px-3.5 py-2.5 mb-3">
                            <div className="flex items-center gap-2.5">
                              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                                <Plus className="h-4 w-4" />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-white">
                                  إضافة عملية جديدة
                                </div>
                                <div className="text-[10px] text-emerald-300">محمد الصالح</div>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setShowAddTxSheet(false)}
                              className="text-slate-400 hover:text-white cursor-pointer"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>

                          {/* Currency Tabs */}
                          <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#2B394F] bg-[#0F1624] p-1 mb-2.5">
                            {(["YER", "SAR", "USD"] as CurrencyCode[]).map((c) => (
                              <button
                                key={c}
                                type="button"
                                onClick={() => setTxCurrency(c)}
                                className={`rounded-lg py-1.5 text-xs font-bold transition cursor-pointer ${
                                  txCurrency === c
                                    ? "bg-[#10B981] text-white"
                                    : "text-slate-300 hover:text-white"
                                }`}
                              >
                                {CURRENCY_SYMBOL[c]}
                              </button>
                            ))}
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#2B394F] bg-[#1F2B3D] px-3 py-2">
                                <DollarSign className="h-4 w-4 text-emerald-400" />
                                <input
                                  type="number"
                                  value={txAmount}
                                  onChange={(e) => setTxAmount(e.target.value)}
                                  placeholder="المبلغ"
                                  className="w-full bg-transparent text-xs font-bold text-white tabular-nums focus:outline-none"
                                />
                              </div>
                              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                                <Calculator className="h-4 w-4" />
                              </div>
                            </div>

                            <div className="flex items-center gap-2 rounded-xl border border-[#2B394F] bg-[#1F2B3D] px-3 py-2">
                              <FileText className="h-4 w-4 text-indigo-400" />
                              <input
                                type="text"
                                value={txDesc}
                                onChange={(e) => setTxDesc(e.target.value)}
                                placeholder="تفاصيل / وصف العملية"
                                className="w-full bg-transparent text-xs text-white focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={handleVoiceSimulate}
                                title="محاكاة الإدخال الصوتي"
                                className={`rounded-lg p-1 cursor-pointer ${
                                  isListening
                                    ? "bg-rose-500 text-white animate-pulse"
                                    : "text-slate-300 hover:text-emerald-400"
                                }`}
                              >
                                <Mic className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <div className="flex items-center justify-between rounded-xl border border-[#2B394F] bg-[#1F2B3D] px-3 py-2">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-emerald-400" />
                                <select
                                  value={txPerson}
                                  onChange={(e) => setTxPerson(e.target.value)}
                                  className="bg-transparent text-xs text-slate-200 focus:outline-none"
                                >
                                  <option value="اسامة بوعسكر" className="bg-[#172030]">
                                    اسامة بوعسكر
                                  </option>
                                  <option value="بدون تحديد شخص" className="bg-[#172030]">
                                    بدون تحديد شخص (اختياري)
                                  </option>
                                </select>
                              </div>
                              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                            </div>

                            <div className="flex items-center gap-2 rounded-xl border border-[#2B394F] bg-[#1F2B3D] px-3 py-2">
                              <NotebookPen className="h-4 w-4 text-emerald-400" />
                              <input
                                type="text"
                                value={txNote}
                                onChange={(e) => setTxNote(e.target.value)}
                                placeholder="الملاحظة (اختياري)"
                                className="w-full bg-transparent text-xs text-white focus:outline-none"
                              />
                            </div>

                            <button
                              type="submit"
                              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#10B981] py-2.5 text-xs font-bold text-white hover:bg-emerald-500 cursor-pointer"
                            >
                              <Check className="h-4 w-4" />
                              إضافة العملية
                            </button>
                          </div>
                        </form>
                      </div>
                    )}
                  </div>
                )}

                {/* ────────────────────────────────────────────────────────── */}
                {/* TAB 3: تسجيل سداد وتعدد العملات                           */}
                {/* ────────────────────────────────────────────────────────── */}
                {activeTab === "currency" && (
                  <div className="relative flex h-[600px] flex-col bg-[#0F1624]">
                    {/* Dimmed background customer details */}
                    <div className="px-4 py-3 opacity-35">
                      <div className="text-sm font-bold text-white">تفاصيل العميل</div>
                      <div className="mt-2 text-xs text-slate-400">محمد الصالح</div>
                    </div>

                    {/* Payment Bottom Sheet */}
                    <div className="mt-auto rounded-t-3xl border-t border-[#2B394F] bg-[#172030] p-4 shadow-2xl">
                      <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-600" />

                      {/* Gradient Header Banner matching screenshot 5 */}
                      <div className="flex items-center justify-between rounded-2xl bg-gradient-to-l from-[#1E3A8A]/80 via-[#0F4C5C]/80 to-[#065F46]/80 p-3.5 border border-emerald-500/20">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                            <ReceiptText className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-white">تسجيل سداد</div>
                            <div className="text-[11px] font-semibold text-rose-300 tabular-nums">
                              {payDebtCurrency === "SAR"
                                ? "الدين (سعودي): 100 ر.س"
                                : payDebtCurrency === "YER"
                                ? "الدين (يمني): 999 ر.ي"
                                : "الدين (دولار): 0 $"}
                            </div>
                          </div>
                        </div>
                        <span className="rounded-full bg-rose-700/80 px-2.5 py-0.5 text-[10px] font-bold text-white">
                          عليه دين
                        </span>
                      </div>

                      <div className="mt-3 text-[11px] font-semibold text-slate-300">
                        عملة الدين المراد سداده
                      </div>
                      <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-xl border border-[#2B394F] bg-[#0F1624] p-1">
                        {(["YER", "SAR", "USD"] as CurrencyCode[]).map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setPayDebtCurrency(c)}
                            className={`rounded-lg py-1.5 text-xs font-bold transition cursor-pointer ${
                              payDebtCurrency === c
                                ? "bg-[#10B981] text-white"
                                : "text-slate-300"
                            }`}
                          >
                            {CURRENCY_SYMBOL[c]}
                          </button>
                        ))}
                      </div>

                      {/* Received in another currency checkbox card */}
                      <button
                        type="button"
                        onClick={() => setReceivedOtherCurrency((v) => !v)}
                        className="mt-3 flex w-full items-center justify-between rounded-xl border border-[#2B394F] bg-[#1F2B3D] p-3 text-right cursor-pointer"
                      >
                        <div>
                          <div className="text-xs font-bold text-white">
                            استلمت المبلغ بعملة أخرى
                          </div>
                          <div className="mt-0.5 text-[10px] text-slate-400">
                            مثال: سداد دين بالدولار عبر استلام ريال يمني أو سعودي
                          </div>
                        </div>
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                            receivedOtherCurrency
                              ? "border-emerald-500 bg-emerald-500 text-white"
                              : "border-slate-400"
                          }`}
                        >
                          {receivedOtherCurrency && <Check className="h-3.5 w-3.5" />}
                        </span>
                      </button>

                      {receivedOtherCurrency && (
                        <div className="mt-2 rounded-xl border border-emerald-500/30 bg-emerald-950/40 px-3 py-2 text-[11px] text-emerald-300 tabular-nums">
                          سعر الصرف المعتمد: 1 ر.س = {sarRate} ر.ي • المعادل:{" "}
                          {((Number(payAmount) || 0) * sarRate).toLocaleString()} ر.ي
                        </div>
                      )}

                      <form onSubmit={handleSavePayment} className="mt-3 space-y-2.5">
                        <div className="flex items-center gap-2 rounded-xl border border-[#2B394F] bg-[#1F2B3D] px-3 py-2.5">
                          <Wallet className="h-4 w-4 text-blue-400" />
                          <input
                            type="number"
                            value={payAmount}
                            onChange={(e) => setPayAmount(e.target.value)}
                            placeholder="مبلغ السداد"
                            className="w-full bg-transparent text-xs font-bold text-white tabular-nums focus:outline-none"
                          />
                        </div>

                        <div className="flex items-center justify-between rounded-xl border border-[#2B394F] bg-[#1F2B3D] px-3 py-2.5">
                          <div className="flex items-center gap-2 text-xs text-slate-300">
                            <User className="h-4 w-4 text-emerald-400" />
                            <span>بدون تحديد شخص</span>
                          </div>
                          <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                        </div>

                        <button
                          type="submit"
                          className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#10B981] py-3 text-xs font-bold text-white hover:bg-emerald-500 cursor-pointer"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          تسجيل السداد
                        </button>

                        {paySavedToast && (
                          <div className="rounded-xl bg-emerald-500/20 border border-emerald-500/40 py-2 text-center text-xs font-bold text-emerald-300">
                            تم تسجيل سند السداد وتحديث الرصيد بنجاح ✓
                          </div>
                        )}
                      </form>
                    </div>
                  </div>
                )}

                {/* ────────────────────────────────────────────────────────── */}
                {/* TAB 4: كشف حساب PDF والواتساب                           */}
                {/* ────────────────────────────────────────────────────────── */}
                {activeTab === "pdf" && (
                  <div className="flex h-[600px] flex-col bg-[#0F1624]">
                    <div className="flex items-center justify-between bg-[#132528] px-4 py-3">
                      <span className="text-sm font-bold text-white">
                        كشف الحساب والمشاركة
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPdfViewMode("pdf")}
                          className={`rounded-lg px-2.5 py-1 text-[10px] font-bold cursor-pointer ${
                            pdfViewMode === "pdf"
                              ? "bg-[#10B981] text-white"
                              : "bg-[#1F2B3D] text-slate-300"
                          }`}
                        >
                          PDF
                        </button>
                        <button
                          type="button"
                          onClick={() => setPdfViewMode("whatsapp")}
                          className={`rounded-lg px-2.5 py-1 text-[10px] font-bold cursor-pointer ${
                            pdfViewMode === "whatsapp"
                              ? "bg-[#10B981] text-white"
                              : "bg-[#1F2B3D] text-slate-300"
                          }`}
                        >
                          واتساب
                        </button>
                      </div>
                    </div>

                    <div className="flex-1 p-4 overflow-y-auto">
                      {pdfViewMode === "pdf" ? (
                        <div className="rounded-2xl bg-white p-4 text-slate-900 shadow-lg">
                          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                            <div className="flex items-center gap-2">
                              <Image
                                src="/images/logo_pdf.png"
                                alt="شعار الكشف"
                                width={30}
                                height={30}
                                className="rounded-lg"
                              />
                              <div>
                                <div className="text-xs font-bold text-slate-900">
                                  بقالة الخير التجارية
                                </div>
                                <div className="text-[10px] text-slate-500">
                                  كشف حساب عميل • {siteConfig.appName}
                                </div>
                              </div>
                            </div>
                            <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                              PDF رسمي
                            </span>
                          </div>

                          <div className="mt-3 rounded-xl bg-slate-50 p-2.5 text-[11px] flex justify-between">
                            <span className="font-bold">العميل: محمد الصالح</span>
                            <span className="text-slate-500 tabular-nums" dir="ltr">
                              +967739473030
                            </span>
                          </div>

                          <table className="mt-3 w-full text-[10px]">
                            <thead>
                              <tr className="border-b border-slate-200 text-slate-500">
                                <th className="py-1.5 text-right">التفاصيل</th>
                                <th className="py-1.5 text-center">التاريخ</th>
                                <th className="py-1.5 text-left">المبلغ</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              <tr>
                                <td className="py-2 font-semibold">غطاء مكيف</td>
                                <td className="py-2 text-center text-slate-500">12-03</td>
                                <td className="py-2 text-left font-bold text-rose-600">+1 ر.ي</td>
                              </tr>
                              <tr>
                                <td className="py-2 font-semibold">مكيف</td>
                                <td className="py-2 text-center text-slate-500">12-01</td>
                                <td className="py-2 text-left font-bold text-rose-600">+1,000 ر.ي</td>
                              </tr>
                              <tr>
                                <td className="py-2 font-semibold">إيصال سداد (اسامة)</td>
                                <td className="py-2 text-center text-slate-500">11-30</td>
                                <td className="py-2 text-left font-bold text-emerald-600">
                                  -162,116 ر.ي
                                </td>
                              </tr>
                            </tbody>
                          </table>

                          <div className="mt-3 rounded-xl bg-slate-900 p-3 text-white flex items-center justify-between text-xs">
                            <span>المتبقي الحالي</span>
                            <span className="font-bold text-amber-400 tabular-nums">
                              999 ر.ي • 100 ر.س
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-2xl border border-[#253247] bg-[#172030] p-4 space-y-3">
                          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                            <MessageCircle className="h-4 w-4" />
                            رسالة تذكير جاهزة عبر واتساب
                          </div>
                          <div className="rounded-xl bg-[#0B141A] p-3.5 text-xs leading-relaxed text-slate-200 border border-emerald-500/20">
                            <p className="font-bold text-white">السلام عليكم الأخ محمد الصالح،</p>
                            <p className="mt-1.5">
                              نود تذكيركم برصيدكم الحالي لدى <strong>بقالة الخير التجارية</strong>:
                            </p>
                            <p className="mt-1.5 text-amber-400 font-bold tabular-nums">
                              • 999 ر.ي • 100 ر.س (المعادل ≈ {mohammedEquiv.toLocaleString()} ر.ي)
                            </p>
                            <p className="mt-2 text-slate-400 text-[11px]">
                              مرفق لكم كشف الحساب التفصيلي بصيغة PDF. شكراً لتعاملكم.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* ────────────────────────────────────────────────────────── */}
                {/* TAB 5: لوحة التحكم والتحليلات + الإعدادات                */}
                {/* ────────────────────────────────────────────────────────── */}
                {activeTab === "security" && (
                  <div className="flex h-[600px] flex-col bg-[#0F1624]">
                    {homeOrSettings === "home" ? (
                      <>
                        {/* Header */}
                        <div className="bg-gradient-to-b from-[#132528] to-[#0F1624] px-4 pt-2 pb-3 text-center">
                          <h3 className="text-base font-bold text-white">
                            لوحة التحكم والتحليلات
                          </h3>
                        </div>

                        <div className="flex-1 overflow-y-auto px-4 pb-16 space-y-3">
                          {/* Filter Row */}
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setDashPeriod((p) =>
                                  p === "all" ? "month" : p === "month" ? "today" : "all"
                                )
                              }
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#253247] bg-[#172030] px-3 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                            >
                              <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                              <span>
                                {dashPeriod === "all"
                                  ? "الكل"
                                  : dashPeriod === "month"
                                  ? "هذا الشهر"
                                  : "اليوم"}
                              </span>
                              <ChevronDown className="h-3 w-3 text-slate-400" />
                            </button>

                            <div className="flex flex-1 items-center justify-between rounded-full border border-[#253247] bg-[#172030] p-1 text-[10px] font-bold">
                              {(
                                [
                                  { id: "equiv", label: "معادل" },
                                  { id: "YER", label: "ر.ي" },
                                  { id: "SAR", label: "ر.س" },
                                  { id: "USD", label: "$" },
                                ] as const
                              ).map((c) => (
                                <button
                                  key={c.id}
                                  type="button"
                                  onClick={() => setDashCurrency(c.id)}
                                  className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                                    dashCurrency === c.id
                                      ? "border border-emerald-500/60 bg-emerald-500/20 text-emerald-300"
                                      : "text-slate-400"
                                  }`}
                                >
                                  {c.label}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Main Donut Card */}
                          <div className="rounded-3xl border border-[#253247] bg-[#172030] p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                                  <PieChart className="h-4 w-4" />
                                </span>
                                <span className="text-sm font-bold text-white">
                                  مؤشر الديون والتحصيل
                                </span>
                              </div>
                              <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-400">
                                • ديون نشطة
                              </span>
                            </div>

                            {/* Donut Ring */}
                            <div className="my-4 flex justify-center">
                              <div
                                className="relative flex h-36 w-36 items-center justify-center rounded-full"
                                style={{
                                  background: `conic-gradient(#10B981 0% ${dashStats.rate}%, #D97706 ${dashStats.rate}% 100%)`,
                                }}
                              >
                                <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#172030]">
                                  <span className="text-[10px] text-slate-400">نسبة السداد</span>
                                  <span className="text-xl font-bold text-white tabular-nums">
                                    {dashStats.rate.toFixed(1)}%
                                  </span>
                                  <span className="text-[10px] text-slate-400">من المعاملات</span>
                                </div>
                              </div>
                            </div>

                            {/* Paid & Remaining Subcards */}
                            <div className="grid grid-cols-2 gap-2.5">
                              <div className="rounded-2xl border border-[#2B394F] bg-[#1F2B3D] p-3">
                                <div className="flex items-center justify-between">
                                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                                    <Hourglass className="h-3.5 w-3.5" />
                                  </span>
                                  <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-400 tabular-nums">
                                    {Math.round(100 - dashStats.rate)}%
                                  </span>
                                </div>
                                <div className="mt-2 text-[11px] text-slate-400">
                                  الديون المتبقية
                                </div>
                                <div className="mt-0.5 text-sm font-bold text-amber-400 tabular-nums">
                                  {dashStats.remaining} ر.ي
                                </div>
                              </div>

                              <div className="rounded-2xl border border-[#2B394F] bg-[#1F2B3D] p-3">
                                <div className="flex items-center justify-between">
                                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                  </span>
                                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-400 tabular-nums">
                                    {Math.round(dashStats.rate)}%
                                  </span>
                                </div>
                                <div className="mt-2 text-[11px] text-slate-400">
                                  إجمالي المدفوعات
                                </div>
                                <div className="mt-0.5 text-sm font-bold text-emerald-400 tabular-nums">
                                  {dashStats.paid} ر.ي
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Bottom 2 Summary Cards */}
                          <div className="grid grid-cols-2 gap-2.5">
                            <div className="flex items-center justify-between rounded-2xl border border-[#253247] bg-[#172030] p-3">
                              <div className="flex items-center gap-2">
                                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400">
                                  <Users className="h-4 w-4" />
                                </span>
                                <div>
                                  <div className="text-[10px] text-slate-400">إجمالي العملاء</div>
                                  <div className="text-sm font-bold text-white tabular-nums">
                                    {dashStats.clients}
                                  </div>
                                  <div className="text-[10px] text-indigo-400 tabular-nums">
                                    {dashStats.debtors} مديون
                                  </div>
                                </div>
                              </div>
                              <ChevronLeft className="h-4 w-4 text-slate-500" />
                            </div>

                            <div className="flex items-center justify-between rounded-2xl border border-[#253247] bg-[#172030] p-3">
                              <div className="flex items-center gap-2">
                                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400">
                                  <ReceiptText className="h-4 w-4" />
                                </span>
                                <div>
                                  <div className="text-[10px] text-slate-400">إجمالي العمليات</div>
                                  <div className="text-sm font-bold text-white tabular-nums">
                                    {dashStats.txs}
                                  </div>
                                  <div className="text-[10px] text-sky-400">سجل كامل</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      /* Settings Screen matching screenshot 6 */
                      <>
                        <div className="bg-gradient-to-b from-[#132528] to-[#0F1624] px-4 pt-2 pb-3 text-center">
                          <h3 className="text-base font-bold text-white">
                            الإعدادات والملف التعريفي
                          </h3>
                        </div>

                        <div className="flex-1 overflow-y-auto px-4 pb-16 space-y-3">
                          <div className="flex items-center justify-between rounded-2xl border border-[#253247] bg-[#172030] p-3.5">
                            <div className="flex items-center gap-3">
                              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10B981] text-white">
                                <Store className="h-5 w-5" />
                              </span>
                              <div>
                                <div className="text-[10px] text-slate-400">
                                  اسم المنشأة / المحل
                                </div>
                                <div className="text-xs font-bold text-white">
                                  بقالة الخير التجارية
                                </div>
                              </div>
                            </div>
                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1F2B3D] text-emerald-400">
                              <Pencil className="h-3.5 w-3.5" />
                            </span>
                          </div>

                          <div className="rounded-2xl border border-[#253247] bg-[#172030] p-3.5">
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-300 mb-3">
                              <RefreshCw className="h-3.5 w-3.5 text-emerald-400" />
                              العملات وأسعار الصرف
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div className="rounded-xl border border-[#2B394F] bg-[#1F2B3D] p-2.5">
                                <div className="text-[10px] text-slate-400">1 ر.س = كم ر.ي</div>
                                <input
                                  type="number"
                                  value={sarRate}
                                  onChange={(e) => setSarRate(Number(e.target.value) || 0)}
                                  className="mt-1 w-full bg-transparent text-sm font-bold text-white tabular-nums focus:outline-none"
                                />
                              </div>
                              <div className="rounded-xl border border-[#2B394F] bg-[#1F2B3D] p-2.5">
                                <div className="text-[10px] text-slate-400">1 دولار = كم ر.ي</div>
                                <input
                                  type="number"
                                  value={usdRate}
                                  onChange={(e) => setUsdRate(Number(e.target.value) || 0)}
                                  className="mt-1 w-full bg-transparent text-sm font-bold text-white tabular-nums focus:outline-none"
                                />
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setRatesSaved(true);
                                setTimeout(() => setRatesSaved(false), 1800);
                              }}
                              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#10B981] py-2.5 text-xs font-bold text-white hover:bg-emerald-500 cursor-pointer"
                            >
                              <Save className="h-3.5 w-3.5" />
                              {ratesSaved ? "تم حفظ أسعار الصرف ✓" : "حفظ أسعار الصرف"}
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Authentic 5-Tab Bottom Navigation Bar (hidden on Tab 2/3 detail views just like app) */}
                {(activeTab === "customer" || activeTab === "security") && (
                  <div className="grid grid-cols-5 border-t border-[#253247] bg-[#111927] px-2 py-2 text-[10px]">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("security");
                        setHomeOrSettings("home");
                      }}
                      className={`flex flex-col items-center gap-1 cursor-pointer ${
                        currentBottomNav === "home" ? "text-[#10B981] font-bold" : "text-slate-400"
                      }`}
                    >
                      <LayoutGrid className="h-4 w-4" />
                      <span>الرئيسية</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("customer")}
                      className={`flex flex-col items-center gap-1 cursor-pointer ${
                        currentBottomNav === "customers"
                          ? "text-[#10B981] font-bold"
                          : "text-slate-400"
                      }`}
                    >
                      <Users className="h-4 w-4" />
                      <span>العملاء</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("transaction")}
                      className="flex flex-col items-center gap-1 text-slate-400 cursor-pointer"
                    >
                      <ReceiptText className="h-4 w-4" />
                      <span>المصروفات</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("pdf")}
                      className="flex flex-col items-center gap-1 text-slate-400 cursor-pointer"
                    >
                      <BarChart3 className="h-4 w-4" />
                      <span>التقارير</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("security");
                        setHomeOrSettings("settings");
                      }}
                      className={`flex flex-col items-center gap-1 cursor-pointer ${
                        currentBottomNav === "settings"
                          ? "text-[#10B981] font-bold"
                          : "text-slate-400"
                      }`}
                    >
                      <Settings className="h-4 w-4" />
                      <span>الإعدادات</span>
                    </button>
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
