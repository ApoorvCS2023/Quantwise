"use client";

import { useState } from "react";
import {
  Shield,
  TrendingUp,
  Plane,
  BrainCircuit,
  ArrowRight,
  Activity,
  Zap,
} from "lucide-react";
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
} from "recharts";

/* ── Color Palette ── */
const COLORS = {
  navy: "#1A1F36",
  cyan: "#08F7FE",
  purple: "#9D4EDD",
  pink: "#FF2E93",
};

/* ── Metrics Data ── */
const METRICS = [
  { label: "Total Vault Balance", value: "$12,450.00" },
  { label: "Active Goals", value: "3" },
  { label: "Monthly Yield", value: "+$42.50" },
  { label: "AI Optimization", value: "Active" },
];

/* ── Vault Chart Data ── */
const VAULT_DATA = [
  { name: "Cyan", value: 85, fill: COLORS.cyan },
  { name: "Purple", value: 60, fill: COLORS.purple },
  { name: "Pink", value: 45, fill: COLORS.pink },
];

/* ── AI Routing Nodes ── */
const ROUTING_NODES = [
  { id: 1, source: "Checking", dest: "Emergency Fund", amount: "$50", frequency: "Weekly" },
  { id: 2, source: "Checking", dest: "Investments", amount: "$100", frequency: "Bi-Weekly" },
  { id: 3, source: "Checking", dest: "Vacation", amount: "$25", frequency: "Weekly" },
];

/* ── Goal Telemetry ── */
const GOALS = [
  { id: 1, name: "Emergency", icon: Shield, current: 8, total: 10 },
  { id: 2, name: "Investments", icon: TrendingUp, current: 5, total: 10 },
  { id: 3, name: "Vacation", icon: Plane, current: 3, total: 10 },
];

/* ══════════════════════════════════════════
   Holographic Save Dashboard
   ══════════════════════════════════════════ */
export default function SavePage() {
  const [sliderValue, setSliderValue] = useState(50);

  return (
    <div className="min-h-screen bg-[#1A1F36] text-white overflow-hidden p-6 pb-32 relative">
      {/* ── 1. Ambient Glowing Orbs ── */}
      <div
        aria-hidden="true"
        className="absolute top-20 -left-20 h-96 w-96 rounded-full opacity-20 blur-[120px] pointer-events-none"
        style={{ backgroundColor: COLORS.cyan }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-40 -right-20 h-[500px] w-[500px] rounded-full opacity-20 blur-[120px] pointer-events-none"
        style={{ backgroundColor: COLORS.purple }}
      />

      <div className="max-w-[1400px] mx-auto relative z-10 pt-4">
        {/* ══ 2. Top Navigation Metrics ══ */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {METRICS.map((metric, i) => (
            <div
              key={i}
              className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] p-5 flex flex-col items-center justify-center text-center shadow-lg"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-1.5">
                {metric.label}
              </span>
              <span className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {metric.value}
              </span>
            </div>
          ))}
        </div>

        {/* ══ 3. Spatial Grid ══ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
          
          {/* ── LEFT COLUMN: AI Routing Engine (Span 3) ── */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="h-8 w-8 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(157,78,221,0.4)]"
                  style={{ backgroundColor: `${COLORS.purple}20` }}
                >
                  <BrainCircuit size={16} style={{ color: COLORS.purple }} />
                </div>
                <h2 className="text-sm font-bold uppercase tracking-widest text-white/90">
                  AI Routing Engine
                </h2>
              </div>

              {/* Node List */}
              <div className="pl-4">
                {ROUTING_NODES.map((node, i) => (
                  <div key={node.id} className="relative pb-6 last:pb-0">
                    {/* Connecting line */}
                    {i !== ROUTING_NODES.length - 1 && (
                      <div
                        className="absolute left-1.5 top-5 bottom-[-10px] w-0 border-l-2 border-dashed"
                        style={{ borderColor: COLORS.purple, opacity: 0.5 }}
                      />
                    )}
                    
                    {/* Node marker */}
                    <div
                      className="absolute left-[3px] top-1.5 h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: COLORS.purple, boxShadow: `0 0 10px ${COLORS.purple}` }}
                    />
                    
                    <div className="ml-6">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-white/80">{node.source}</span>
                        <ArrowRight size={10} className="text-gray-400" />
                        <span className="text-xs font-bold" style={{ color: COLORS.cyan }}>
                          {node.dest}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-gray-400">
                        <span className="px-1.5 py-0.5 rounded-md bg-white/5 text-white/80">{node.amount}</span>
                        <span>•</span>
                        <span>{node.frequency}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── CENTER COLUMN: Holographic Vault Hero (Span 6) ── */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center py-10 lg:py-0">
            {/* Massive Circular UI */}
            <div className="relative w-80 h-80 flex items-center justify-center">
              
              {/* Outer pulsing ring */}
              <div className="absolute inset-0 rounded-full border border-white/5 animate-pulse" />
              
              {/* Slow spinning dashed ring */}
              <div
                className="absolute inset-4 rounded-full border border-white/10 border-dashed"
                style={{ animation: "spin-slow 20s linear infinite" }}
              />

              {/* Glowing inner glow */}
              <div
                className="absolute inset-10 rounded-full blur-3xl opacity-20 pointer-events-none"
                style={{ background: `linear-gradient(135deg, ${COLORS.cyan}, ${COLORS.purple})` }}
              />

              {/* Recharts Radial Bar */}
              <div className="absolute inset-0">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart
                    cx="50%"
                    cy="50%"
                    innerRadius="55%"
                    outerRadius="100%"
                    barSize={10}
                    data={VAULT_DATA}
                    startAngle={90}
                    endAngle={-270}
                  >
                    <RadialBar
                      background={{ fill: "rgba(255,255,255,0.03)" }}
                      dataKey="value"
                      cornerRadius={10}
                    />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>

              {/* Center Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-2">
                  Vault Core
                </span>
                <span className="text-4xl font-extrabold tracking-tight text-white drop-shadow-md">
                  $12,450
                </span>
                <div className="flex items-center gap-1.5 mt-2">
                  <Activity size={12} style={{ color: COLORS.cyan }} />
                  <span className="text-[10px] font-medium" style={{ color: COLORS.cyan }}>
                    Yielding +5.2%
                  </span>
                </div>
              </div>
            </div>

            {/* AI Auto-Save Slider */}
            <div className="mt-12 w-full max-w-sm bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Zap size={14} style={{ color: COLORS.cyan }} />
                  <span className="text-xs uppercase tracking-widest font-bold text-white/90">
                    AI Auto-Save
                  </span>
                </div>
                <span className="text-sm font-bold text-white">${sliderValue}/wk</span>
              </div>
              
              <div className="relative h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div
                  className="absolute left-0 top-0 bottom-0 rounded-full transition-all duration-300"
                  style={{
                    width: `${sliderValue}%`,
                    background: `linear-gradient(90deg, ${COLORS.cyan}, ${COLORS.purple})`
                  }}
                />
              </div>
              
              <input
                type="range"
                min="0"
                max="100"
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="w-full absolute left-0 bottom-6 opacity-0 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-3 font-medium">
                <span>Conservative</span>
                <span>Aggressive</span>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Goal Telemetry (Span 3) ── */}
          <div className="lg:col-span-3 h-full">
            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 h-full shadow-xl">
              <h2 className="text-sm font-bold uppercase tracking-widest mb-6 text-white/90">
                Goal Telemetry
              </h2>

              <div className="space-y-6">
                {GOALS.map((goal) => {
                  const Icon = goal.icon;
                  return (
                    <div key={goal.id}>
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="h-7 w-7 rounded-xl flex items-center justify-center shadow-[0_0_10px_rgba(8,247,254,0.3)]"
                          style={{ backgroundColor: `${COLORS.cyan}15` }}
                        >
                          <Icon size={14} style={{ color: COLORS.cyan }} />
                        </div>
                        <span className="text-sm font-semibold text-white/90">{goal.name}</span>
                      </div>
                      
                      {/* Segmented block progress bar (Battery style) */}
                      <div className="flex gap-1.5">
                        {Array.from({ length: goal.total }).map((_, idx) => (
                          <div
                            key={idx}
                            className="h-4 flex-1 rounded-sm transition-all duration-500"
                            style={{
                              backgroundColor: idx < goal.current ? COLORS.cyan : "rgba(255,255,255,0.05)",
                              boxShadow: idx < goal.current ? `0 0 8px ${COLORS.cyan}40` : "none"
                            }}
                          />
                        ))}
                      </div>
                      <div className="text-right mt-1.5">
                        <span className="text-[10px] text-gray-400 font-mono">
                          {goal.current}/{goal.total} blocks
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
