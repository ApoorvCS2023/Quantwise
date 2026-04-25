"use client";

import { useState } from "react";
import {
  Sparkles,
  Search,
  SlidersHorizontal,
  Plus,
  Coffee,
  Bus,
  ShoppingBag,
  Zap,
  Music,
  GraduationCap,
  Utensils,
  Wifi,
  Bot,
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

/* ── Color palette ── */
const COLORS = {
  pink: "#FF2E93",
  cyan: "#08F7FE",
  purple: "#9D4EDD",
  orange: "#FF5E00",
  lime: "#39FF14",
};

/* ── Transaction data ── */
const TRANSACTIONS = [
  { id: 1, icon: Coffee, label: "Starbucks Reserve", category: "Food & Dining", amount: -5.75, date: "Today", color: COLORS.pink },
  { id: 2, icon: Bus, label: "Campus Shuttle Pass", category: "Transit", amount: -30.00, date: "Today", color: COLORS.cyan },
  { id: 3, icon: ShoppingBag, label: "Amazon Essentials", category: "Shopping", amount: -42.99, date: "Yesterday", color: COLORS.purple },
  { id: 4, icon: Utensils, label: "Chipotle Bowl", category: "Food & Dining", amount: -11.50, date: "Yesterday", color: COLORS.pink },
  { id: 5, icon: Zap, label: "Electric Bill Split", category: "Utilities", amount: -34.00, date: "Apr 21", color: COLORS.orange },
  { id: 6, icon: Music, label: "Spotify Premium", category: "Subscriptions", amount: -9.99, date: "Apr 20", color: COLORS.purple },
  { id: 7, icon: GraduationCap, label: "Coursera Course", category: "Education", amount: -29.00, date: "Apr 19", color: COLORS.cyan },
  { id: 8, icon: Wifi, label: "Internet Bill", category: "Utilities", amount: -45.00, date: "Apr 18", color: COLORS.orange },
];

const TOTAL_SPENDING = TRANSACTIONS.reduce((s, t) => s + Math.abs(t.amount), 0);

/* ── Donut chart data ── */
const SPEND_BREAKDOWN = [
  { name: "Food & Dining", value: 420, color: COLORS.pink },
  { name: "Transit", value: 135, color: COLORS.cyan },
  { name: "Essentials", value: 280, color: COLORS.purple },
  { name: "Entertainment", value: 95, color: COLORS.orange },
  { name: "Savings", value: 250, color: COLORS.lime },
];
const TOTAL_BREAKDOWN = SPEND_BREAKDOWN.reduce((s, d) => s + d.value, 0);

/* ── AI Insights ── */
const INSIGHTS = [
  {
    id: 1,
    text: "Move unused entertainment budget to high-yield savings for an extra",
    highlight: "5.2% return",
    action: "Optimize",
    color: COLORS.cyan,
  },
  {
    id: 2,
    text: "Your food spending pattern suggests switching meal days could save",
    highlight: "$85/month",
    action: "Analyze",
    color: COLORS.lime,
  },
];

/* ── Activity log ── */
const ACTIVITY_LOG = [
  { id: 1, text: "Automated categorization — 3 transactions sorted", time: "2 min ago", color: COLORS.cyan },
  { id: 2, text: "Anomalous spend flagged — $42.99 at Amazon", time: "1 hr ago", color: COLORS.orange },
  { id: 3, text: "Budget threshold alert — Food at 84%", time: "3 hrs ago", color: COLORS.pink },
];

/* ── Donut tooltip ── */
function DonutTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; payload: { color: string } }>;
}) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="bg-[#0B0F19]/90 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-2.5 shadow-2xl">
      <p className="text-[10px] text-white/40 mb-0.5">{d.name}</p>
      <p className="text-sm font-bold" style={{ color: d.payload.color }}>
        ${d.value.toLocaleString()}
      </p>
    </div>
  );
}

/* ══════════════════════════════════════════
   Quantum Analytics Dashboard
   ══════════════════════════════════════════ */
export default function BudgetPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTx = TRANSACTIONS.filter(
    (t) =>
      t.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen px-4 sm:px-6 pt-10 pb-28">
      {/* ── Page Header ── */}
      <header className="max-w-[1400px] mx-auto mb-6">
        <div className="flex items-center gap-3 mb-1">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-lg blur-md opacity-40 pointer-events-none"
              style={{ backgroundColor: COLORS.purple }}
            />
            <div
              className="relative h-9 w-9 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${COLORS.purple}20` }}
            >
              <Bot size={18} style={{ color: COLORS.purple }} />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Quantum Analytics</h1>
            <p className="text-[11px] text-white/30">AI-powered financial intelligence</p>
          </div>
        </div>
      </header>

      {/* ═══ 12-Column Grid ═══ */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5">

        {/* ╔══════════════════════════════════════╗
           ║  LEFT COLUMN — Smart Transactions    ║
           ║  Span 8 columns                      ║
           ╚══════════════════════════════════════╝ */}
        <div className="lg:col-span-8">
          <div className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-2xl p-5 sm:p-6">

            {/* ── Card Header ── */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h2
                  className="text-lg font-bold"
                  style={{
                    color: COLORS.cyan,
                    filter: `drop-shadow(0 0 8px rgba(8,247,254,0.6))`,
                  }}
                >
                  Smart Transactions
                </h2>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-xs text-white/30">Total Spending</span>
                  <span
                    className="text-2xl font-extrabold tracking-tight"
                    style={{ color: COLORS.purple }}
                  >
                    ${TOTAL_SPENDING.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-2.5">
                {/* Search bar */}
                <div className="relative">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25"
                  />
                  <input
                    id="tx-search"
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="
                      h-9 w-40 sm:w-48 rounded-lg bg-black/20 border border-white/[0.06]
                      pl-8 pr-3 text-xs text-white placeholder:text-white/20
                      focus:outline-none focus:border-white/15 focus:bg-black/30
                      transition-all duration-200
                    "
                  />
                </div>

                {/* Filter button */}
                <button
                  id="filter-btn"
                  className="h-9 w-9 rounded-lg bg-black/20 border border-white/[0.06] flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-black/30 transition-all"
                >
                  <SlidersHorizontal size={14} />
                </button>

                {/* Add Transaction */}
                <button
                  id="add-tx-btn"
                  className="
                    h-9 rounded-full px-4 sm:px-5
                    flex items-center gap-1.5
                    text-xs font-bold text-[#0B0F19]
                    transition-all duration-200
                    hover:scale-[1.04] active:scale-[0.97]
                  "
                  style={{
                    backgroundColor: COLORS.cyan,
                    boxShadow: `0 0 15px ${COLORS.cyan}`,
                  }}
                >
                  <Plus size={14} strokeWidth={3} />
                  <span className="hidden sm:inline">Add Transaction</span>
                </button>
              </div>
            </div>

            {/* ── Transaction Table ── */}
            <div className="space-y-0">
              {/* Header row */}
              <div className="hidden sm:grid grid-cols-12 gap-3 px-3 py-2 text-[10px] uppercase tracking-widest text-white/20">
                <span className="col-span-5">Description</span>
                <span className="col-span-3">Category</span>
                <span className="col-span-2">Date</span>
                <span className="col-span-2 text-right">Amount</span>
              </div>

              {filteredTx.map((tx) => {
                const TxIcon = tx.icon;
                return (
                  <div
                    key={tx.id}
                    id={`tx-row-${tx.id}`}
                    className="
                      grid grid-cols-12 gap-3 items-center
                      px-3 py-3.5 border-b border-white/5
                      transition-all duration-150
                      hover:bg-white/[0.02] rounded-lg
                      group
                    "
                  >
                    {/* Description */}
                    <div className="col-span-12 sm:col-span-5 flex items-center gap-3">
                      <div
                        className="h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                        style={{ backgroundColor: `${tx.color}12` }}
                      >
                        <TxIcon size={16} style={{ color: tx.color }} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{tx.label}</p>
                        <p className="text-[10px] text-white/25 sm:hidden">{tx.category} • {tx.date}</p>
                      </div>
                    </div>

                    {/* Category */}
                    <div className="hidden sm:flex col-span-3 items-center">
                      <span
                        className="text-[10px] font-medium px-2.5 py-1 rounded-full"
                        style={{
                          backgroundColor: `${tx.color}10`,
                          color: `${tx.color}CC`,
                        }}
                      >
                        {tx.category}
                      </span>
                    </div>

                    {/* Date */}
                    <div className="hidden sm:block col-span-2">
                      <span className="text-xs text-white/25">{tx.date}</span>
                    </div>

                    {/* Amount */}
                    <div className="hidden sm:block col-span-2 text-right">
                      <span className="text-sm font-semibold text-white/90">
                        −${Math.abs(tx.amount).toFixed(2)}
                      </span>
                    </div>
                  </div>
                );
              })}

              {filteredTx.length === 0 && (
                <div className="py-12 text-center">
                  <p className="text-sm text-white/20">No transactions match your search.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ╔══════════════════════════════════════╗
           ║  RIGHT COLUMN — AI Stack             ║
           ║  Span 4 columns                      ║
           ╚══════════════════════════════════════╝ */}
        <div className="lg:col-span-4 space-y-5">

          {/* ── Card 1: Compute & Spend (Donut Chart) ── */}
          <div
            id="spend-analysis"
            className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-2xl p-5 holo-card overflow-hidden"
          >
            {/* Ambient glow */}
            <div
              aria-hidden="true"
              className="absolute -top-8 -right-8 h-32 w-32 rounded-full opacity-15 blur-3xl pointer-events-none"
              style={{ background: `radial-gradient(circle, ${COLORS.purple}, transparent 70%)` }}
            />

            <h3
              className="text-sm font-bold mb-4"
              style={{
                color: COLORS.purple,
                filter: `drop-shadow(0 0 6px rgba(157,78,221,0.5))`,
              }}
            >
              Compute &amp; Spend
            </h3>

            <div className="flex items-center gap-4">
              {/* Donut */}
              <div className="w-32 h-32 flex-shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={SPEND_BREAKDOWN}
                      cx="50%"
                      cy="50%"
                      innerRadius={30}
                      outerRadius={55}
                      paddingAngle={3}
                      dataKey="value"
                      stroke="none"
                      cornerRadius={4}
                      animationDuration={1200}
                    >
                      {SPEND_BREAKDOWN.map((entry, i) => (
                        <Cell key={`cell-${i}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<DonutTooltip />} cursor={false} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legend */}
              <div className="flex-1 space-y-2">
                {SPEND_BREAKDOWN.map((item) => {
                  const pct = Math.round((item.value / TOTAL_BREAKDOWN) * 100);
                  return (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="h-2 w-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-[10px] text-white/45 truncate">
                          {item.name}
                        </span>
                      </div>
                      <span
                        className="text-[10px] font-bold flex-shrink-0 ml-2"
                        style={{ color: item.color }}
                      >
                        {pct}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── Card 2: Predictive AI ── */}
          <div
            id="predictive-ai"
            className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-2xl p-5 relative overflow-hidden"
          >
            {/* Animated border accent */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[1px] pointer-events-none"
              style={{
                background: `linear-gradient(90deg, transparent, ${COLORS.cyan}, ${COLORS.purple}, transparent)`,
              }}
            />

            <div className="flex items-center gap-2 mb-4">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-lg blur-md opacity-30 pointer-events-none animate-pulse-glow"
                  style={{ backgroundColor: COLORS.cyan }}
                />
                <div
                  className="relative h-7 w-7 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${COLORS.cyan}15` }}
                >
                  <Sparkles size={14} style={{ color: COLORS.cyan }} />
                </div>
              </div>
              <h3
                className="text-sm font-bold"
                style={{
                  color: COLORS.cyan,
                  filter: `drop-shadow(0 0 6px rgba(8,247,254,0.4))`,
                }}
              >
                Predictive AI
              </h3>
            </div>

            <div className="space-y-3">
              {INSIGHTS.map((insight) => (
                <div
                  key={insight.id}
                  className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-3.5 group transition-all duration-200 hover:bg-white/[0.06]"
                >
                  <div className="flex items-start gap-2.5">
                    <Sparkles
                      size={14}
                      className="mt-0.5 flex-shrink-0"
                      style={{ color: insight.color }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] text-white/50 leading-relaxed">
                        {insight.text}{" "}
                        <strong style={{ color: insight.color }}>
                          {insight.highlight}
                        </strong>
                      </p>
                      <button
                        className="
                          mt-2.5 inline-flex items-center gap-1
                          text-[10px] font-semibold py-1 px-3 rounded-full
                          transition-all duration-200
                          hover:scale-[1.05] active:scale-[0.95]
                        "
                        style={{
                          backgroundColor: `${insight.color}15`,
                          color: insight.color,
                          boxShadow: `0 0 10px ${insight.color}20`,
                        }}
                      >
                        {insight.action}
                        <ArrowRight size={10} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Card 3: AI Activity Log ── */}
          <div
            id="ai-activity-log"
            className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-2xl p-5 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 right-0 h-[1px] pointer-events-none"
              style={{
                background: `linear-gradient(90deg, transparent, ${COLORS.purple}40, transparent)`,
              }}
            />

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div
                  className="h-7 w-7 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${COLORS.purple}15` }}
                >
                  <ShieldCheck size={14} style={{ color: COLORS.purple }} />
                </div>
                <h3
                  className="text-sm font-bold"
                  style={{
                    color: COLORS.purple,
                    filter: `drop-shadow(0 0 6px rgba(157,78,221,0.4))`,
                  }}
                >
                  AI Activity Log
                </h3>
              </div>
              <span className="text-[9px] text-white/20 uppercase tracking-wider">
                Live
              </span>
            </div>

            {/* Timeline */}
            <div
              className="relative pl-5"
              style={{ borderLeft: `2px solid ${COLORS.purple}25` }}
            >
              {ACTIVITY_LOG.map((event, i) => (
                <div
                  key={event.id}
                  className={`relative pb-${i < ACTIVITY_LOG.length - 1 ? "5" : "0"} group`}
                >
                  {/* Neon dot */}
                  <div
                    className="absolute -left-[calc(0.625rem+1px)] top-1 h-3 w-3 rounded-full border-2 border-[#0B0F19] transition-transform duration-200 group-hover:scale-125"
                    style={{
                      backgroundColor: event.color,
                      boxShadow: `0 0 8px ${event.color}60`,
                    }}
                  />

                  <div>
                    <p className="text-[11px] text-white/55 leading-relaxed">
                      {event.text}
                    </p>
                    <p className="text-[9px] text-white/20 mt-1">
                      {event.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* View all link */}
            <button className="mt-4 text-[10px] text-white/25 hover:text-white/45 transition-colors flex items-center gap-1">
              View full log <ArrowRight size={9} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
