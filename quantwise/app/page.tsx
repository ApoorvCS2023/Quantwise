import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Wifi,
  Shield,
  Eye,
  User,
  CreditCard,
  TrendingUp,
  Zap,
} from "lucide-react";

/* ══════════════════════════════════════════
   Editorial Landing Page
   ══════════════════════════════════════════ */
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full overflow-hidden">
      {/* ══════════════════════════════════
          HERO SECTION — Top ~70%
          ══════════════════════════════════ */}
      <section className="relative flex-1 min-h-[70vh] grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0 items-center px-6 sm:px-10 lg:px-16 pt-16 lg:pt-0">

        {/* ── Left Column — Editorial Copy ── */}
        <div className="relative z-10 max-w-xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-6">
            <div
              className="h-7 w-7 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #08F7FE20, #9D4EDD20)" }}
            >
              <Sparkles size={14} className="text-cyan" />
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-white/40 font-medium">
              AI-Powered Finance
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[0.92] tracking-[-0.03em]">
            <span className="block text-white">Master Your</span>
            <span className="block text-white">Money</span>
            <span
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #08F7FE, #9D4EDD, #FF2E93)",
              }}
            >
              Without the
            </span>
            <span
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #9D4EDD, #FF2E93, #FF5E00)",
              }}
            >
              Stress.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-lg text-white/45 leading-relaxed max-w-md">
            QuantWise uses AI to track your spending, automate savings, and teach
            you financial skills — all designed for the student budget.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/budget"
              id="cta-explore"
              className="
                group relative inline-flex items-center gap-2.5
                py-3.5 px-7 rounded-xl text-sm font-semibold
                text-[#1A1F36]
                transition-all duration-300
                hover:scale-[1.04] hover:shadow-[0_0_40px_rgba(8,247,254,0.4)]
                active:scale-[0.97]
              "
              style={{
                background: "linear-gradient(135deg, #08F7FE, #9D4EDD)",
                boxShadow: "0 0 24px rgba(8,247,254,0.3)",
              }}
            >
              Explore Now
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="/learn"
              id="cta-learn-more"
              className="
                inline-flex items-center gap-2 py-3.5 px-6 rounded-xl
                text-sm font-medium text-white/60
                bg-white/[0.04] border border-white/10
                transition-all duration-200
                hover:text-white hover:bg-white/[0.08] hover:border-white/15
                active:scale-[0.97]
              "
            >
              Learn More
            </Link>
          </div>

          {/* Mini trust strip */}
          <div className="mt-10 flex items-center gap-6">
            <div className="flex items-center gap-2 text-white/30">
              <Shield size={14} />
              <span className="text-[11px]">Bank-level encryption</span>
            </div>
            <div className="flex items-center gap-2 text-white/30">
              <Eye size={14} />
              <span className="text-[11px]">No hidden fees</span>
            </div>
          </div>
        </div>

        {/* ── Right Column — Floating Holographic Card ── */}
        <div className="relative flex items-center justify-center lg:justify-end pb-8 lg:pb-0">
          {/* Background glow behind card */}
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full opacity-25 blur-[80px] pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, #08F7FE 0%, #9D4EDD 40%, transparent 70%)",
            }}
          />

          {/* Floating Card Container */}
          <div
            className="relative"
            style={{ animation: "slow-float 6s ease-in-out infinite" }}
          >
            {/* Main Holographic Card */}
            <div
              className="relative w-72 sm:w-80 h-44 sm:h-48 rounded-2xl overflow-hidden"
              style={{ transform: "rotate(12deg)" }}
            >
              {/* Gradient background */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, #08F7FE, #9D4EDD, #FF2E93)",
                }}
              />

              {/* Glass overlay */}
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />

              {/* Holographic shimmer */}
              <div
                className="absolute inset-0 opacity-40 pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.2) 45%, rgba(255,255,255,0.1) 50%, transparent 55%)",
                  backgroundSize: "200% 100%",
                  animation: "shimmer 3s ease-in-out infinite",
                }}
              />

              {/* Card content */}
              <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-6">
                {/* Top row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center">
                      <Zap size={16} className="text-white" />
                    </div>
                    <span className="text-xs font-semibold text-white/80 uppercase tracking-widest">
                      QuantWise
                    </span>
                  </div>
                  <Wifi size={18} className="text-white/50" />
                </div>

                {/* Chip */}
                <div className="flex items-center gap-3">
                  <div className="h-9 w-12 rounded-md bg-gradient-to-br from-yellow-200/80 to-yellow-400/80" />
                  <div>
                    <p className="text-white/40 text-[9px] tracking-widest">DIGITAL WALLET</p>
                    <p className="text-white font-mono text-sm tracking-[0.15em]">
                      •••• •••• •••• 4920
                    </p>
                  </div>
                </div>

                {/* Bottom */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[9px] text-white/40 uppercase">Balance</p>
                    <p className="text-lg font-bold text-white">$2,450.00</p>
                  </div>
                  <CreditCard size={24} className="text-white/30" />
                </div>
              </div>
            </div>

            {/* Smaller floating badge behind */}
            <div
              className="absolute -bottom-6 -left-8 w-36 h-20 rounded-xl overflow-hidden opacity-60"
              style={{
                transform: "rotate(-8deg)",
                background:
                  "linear-gradient(135deg, #FF5E00, #FF2E93)",
              }}
            >
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
              <div className="relative h-full flex items-center justify-center gap-2 px-4">
                <TrendingUp size={16} className="text-white/80" />
                <div>
                  <p className="text-[9px] text-white/50 uppercase">Savings</p>
                  <p className="text-sm font-bold text-white">+24%</p>
                </div>
              </div>
            </div>

            {/* Small sparkle dot */}
            <div
              className="absolute -top-4 -right-4 h-8 w-8 rounded-full bg-lime/80 flex items-center justify-center shadow-[0_0_16px_rgba(57,255,20,0.5)]"
              style={{ animation: "pulse-glow 3s ease-in-out infinite" }}
            >
              <Sparkles size={12} className="text-[#1A1F36]" />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          BOTTOM BANNER — ~30%
          ══════════════════════════════════ */}
      <section className="relative px-6 sm:px-10 lg:px-16 pb-28 pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* ── Left Block — Personal Assessment ── */}
          <div className="glass holo-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between min-h-[10rem]">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-white/35 mb-3">
                Your Journey Starts Here
              </p>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight leading-tight">
                Start your personalized
                <br />
                path to{" "}
                <span className="gradient-text">financial freedom</span>.
              </h2>
            </div>

            <Link
              href="/profile"
              id="cta-assessment"
              className="
                mt-5 self-start inline-flex items-center gap-2
                py-2.5 px-5 rounded-xl text-sm font-semibold
                bg-white/[0.06] border border-white/10 text-white/70
                transition-all duration-200
                hover:bg-white/[0.10] hover:text-white hover:border-white/20
                active:scale-[0.97]
              "
            >
              Personal Assessment
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* ── Right Block — Social Proof ── */}
          <div className="glass holo-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between min-h-[10rem]">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-white/35 mb-3">
                Community
              </p>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight leading-tight">
                Join <span className="text-cyan">14,000+</span> students
                <br />
                already optimizing.
              </h2>
            </div>

            {/* Avatar overlap strip */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {[
                  "linear-gradient(135deg, #08F7FE, #9D4EDD)",
                  "linear-gradient(135deg, #FF2E93, #FF5E00)",
                  "linear-gradient(135deg, #39FF14, #08F7FE)",
                  "linear-gradient(135deg, #9D4EDD, #FF2E93)",
                ].map((bg, i) => (
                  <div
                    key={i}
                    className="h-9 w-9 rounded-full border-2 border-[#1A1F36] flex items-center justify-center"
                    style={{ background: bg }}
                  >
                    <User size={14} className="text-white/80" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold text-white/80">
                  +14K Students
                </p>
                <p className="text-[10px] text-white/30">
                  have optimized their finances
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
