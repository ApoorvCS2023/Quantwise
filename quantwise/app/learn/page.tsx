"use client";

import { Play, CheckCircle2, Lock, User } from "lucide-react";
import { RadialBarChart, RadialBar, ResponsiveContainer } from "recharts";

/* ── Color Palette ── */
const COLORS = {
  navy: "#1A1F36",
  cyan: "#08F7FE",
  purple: "#9D4EDD",
  pink: "#FF2E93",
};

/* ── Ring Data ── */
const RING_DATA = [
  { name: "Progress", value: 100, fill: "rgba(255,255,255,0.05)" }, // Background track
  { name: "Completed", value: 0, fill: COLORS.cyan }, // 0% completed
];

/* ── Modules Data ── */
const MODULES = [
  {
    id: 1,
    title: "Module 01: The 50/30/20 Rule",
    desc: "Master the foundational budgeting ratio.",
    status: "completed",
    progress: 100,
  },
  {
    id: 2,
    title: "Module 02: High-Yield Savings",
    desc: "Optimize where your money rests.",
    status: "completed",
    progress: 100,
  },
  {
    id: 3,
    title: "Module 03: Investment Basics",
    desc: "Understanding index funds and ETFs.",
    status: "locked",
    progress: 0,
  },
  {
    id: 4,
    title: "Module 04: Tax Advantages",
    desc: "Maximize your 401k and Roth IRA.",
    status: "locked",
    progress: 0,
  },
];

/* ══════════════════════════════════════════
   Holographic Learn Dashboard
   ══════════════════════════════════════════ */
export default function LearnPage() {
  return (
    <div className="min-h-screen bg-[#1A1F36] text-white overflow-hidden pb-32 relative">
      
      {/* ══ 1. Ambient Glowing Orbs ══ */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full opacity-10 blur-[150px] pointer-events-none"
        style={{ backgroundColor: COLORS.cyan }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-40 -left-20 h-[500px] w-[500px] rounded-full opacity-15 blur-[120px] pointer-events-none"
        style={{ backgroundColor: COLORS.purple }}
      />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10 pt-24">
        
        {/* ══ 2. The Hero 'Masterclass' Bento Card ══ */}
        <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 md:p-12 shadow-2xl flex flex-col-reverse md:flex-row items-center justify-between gap-10">
          
          {/* Left Side: Info */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-[10px] uppercase tracking-widest text-cyan-400 mb-4 font-bold" style={{ color: COLORS.cyan }}>
              Featured Masterclass
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
              The Philosophy of Wealth
            </h2>
            <p className="text-sm sm:text-base text-gray-400 mb-8 max-w-lg leading-relaxed">
              Elevate your financial literacy without the noise. Learn the core principles that govern modern money management and automated wealth generation.
            </p>
            <button className="flex items-center gap-2 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-white font-bold rounded-full px-8 py-3 transition-transform hover:scale-105 shadow-[0_0_20px_rgba(157,78,221,0.4)]">
              <Play size={18} fill="currentColor" />
              Play Course
            </button>
          </div>

          {/* Right Side: Progress Ring */}
          <div className="relative h-48 w-48 flex-shrink-0 flex items-center justify-center">
            
            {/* Glowing dropshadow behind the ring */}
            <div className="absolute inset-4 rounded-full blur-xl opacity-30 bg-[#08F7FE] pointer-events-none" />

            <div className="absolute inset-0">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  cx="50%"
                  cy="50%"
                  innerRadius="80%"
                  outerRadius="100%"
                  barSize={10}
                  data={RING_DATA}
                  startAngle={90}
                  endAngle={-270}
                >
                  <RadialBar
                    dataKey="value"
                    cornerRadius={10}
                    background={false}
                  />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            
            {/* Inner Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold tracking-tighter" style={{ color: COLORS.cyan, textShadow: `0 0 10px ${COLORS.cyan}` }}>
                0<span className="text-xl">%</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">
                Completed
              </span>
            </div>
          </div>
          
        </div>

        {/* ══ 3. The Module Grid ══ */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {MODULES.map((module) => {
            const isCompleted = module.status === "completed";
            
            return (
              <div 
                key={module.id} 
                className="bg-white/[0.02] backdrop-blur-xl border border-white/5 rounded-2xl p-6 hover:bg-white/[0.05] transition-all group cursor-pointer"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-base font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                      {module.title}
                    </h3>
                    <p className="text-xs text-gray-400">
                      {module.desc}
                    </p>
                  </div>
                  
                  {/* Status Icon */}
                  <div className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 size={16} className="text-[#FF2E93] drop-shadow-[0_0_8px_#FF2E93]" />
                    ) : (
                      <Lock size={14} className="text-gray-500" />
                    )}
                  </div>
                </div>

                {/* Sleek Progress Line */}
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full transition-all duration-1000"
                    style={{ 
                      width: `${module.progress}%`,
                      backgroundColor: isCompleted ? COLORS.cyan : 'transparent',
                      boxShadow: isCompleted ? `0 0 10px ${COLORS.cyan}` : 'none'
                    }}
                  />
                </div>
                
              </div>
            );
          })}
        </div>

        {/* ══ 4. Bottom Social Proof ══ */}
        <div className="mt-20 flex flex-col items-center justify-center text-center">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-8">
            Finance That <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">Doesn't Babysit You.</span>
          </h3>
          
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[
                "linear-gradient(135deg, #08F7FE, #9D4EDD)",
                "linear-gradient(135deg, #FF2E93, #FF5E00)",
                "linear-gradient(135deg, #39FF14, #08F7FE)",
              ].map((bg, i) => (
                <div 
                  key={i}
                  className="h-10 w-10 rounded-full border-2 border-[#1A1F36] flex items-center justify-center shadow-lg"
                  style={{ background: bg }}
                >
                  <User size={16} className="text-white/80" />
                </div>
              ))}
            </div>
            <p className="text-sm font-medium text-gray-400">
              <span className="text-white font-bold">+14K Pro Members</span> learning right now.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
