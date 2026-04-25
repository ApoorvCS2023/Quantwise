"use client";

import { Building2, Landmark, Moon, Bell, Shield, ChevronRight } from "lucide-react";

/* ══════════════════════════════════════════
   Dribbble Portfolio-Style Profile Page
   ══════════════════════════════════════════ */
export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-[#1A1F36] text-white overflow-hidden pb-32 relative">
      
      {/* ══ 1. Soft Glow Header Background ══ */}
      <div 
        className="absolute top-0 inset-x-0 h-64 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 blur-3xl rounded-b-full z-0 pointer-events-none"
      />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        
        {/* ══ Header Block ══ */}
        <div className="pt-24 pb-12 flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
          
          {/* Monogram Card (Left) */}
          <div className="h-32 w-32 flex-shrink-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl flex items-center justify-center shadow-2xl">
            <span className="text-6xl font-serif font-light text-white">A</span>
          </div>
          
          {/* Info & Stats (Right/Center) */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
            
            {/* Name & Badge */}
            <div className="flex items-center gap-4 mb-8">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Apoorv</h1>
              <span className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest rounded-full text-black bg-[#08F7FE] shadow-[0_0_15px_#08F7FE]">
                Pro
              </span>
            </div>

            {/* Social-Follower Style Stats */}
            <div className="flex items-center gap-8 md:gap-16">
              <div className="flex flex-col">
                <span className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-1">
                  $12.4K
                </span>
                <span className="text-[11px] uppercase tracking-widest text-white/50 font-medium">
                  Total Saved
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-1">
                  3
                </span>
                <span className="text-[11px] uppercase tracking-widest text-white/50 font-medium">
                  Active Goals
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-1">
                  14
                </span>
                <span className="text-[11px] uppercase tracking-widest text-white/50 font-medium">
                  Current Streak
                </span>
              </div>
            </div>
            
          </div>
        </div>

        {/* ══ 2. Horizontal Tabs ══ */}
        <div className="mb-10 relative">
          <div className="flex items-center gap-8 overflow-x-auto pb-4 scrollbar-hide">
            
            <button className="relative pb-2 whitespace-nowrap">
              <span className="text-sm font-bold text-white tracking-wide">Overview</span>
              {/* Glowing Underline */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#08F7FE] shadow-[0_0_10px_#08F7FE]" />
            </button>
            
            <button className="pb-2 whitespace-nowrap">
              <span className="text-sm font-medium text-gray-400 hover:text-white/80 transition-colors">Settings</span>
            </button>
            
            <button className="pb-2 whitespace-nowrap">
              <span className="text-sm font-medium text-gray-400 hover:text-white/80 transition-colors">Security</span>
            </button>
            
            <button className="pb-2 whitespace-nowrap">
              <span className="text-sm font-medium text-gray-400 hover:text-white/80 transition-colors">Billing</span>
            </button>

          </div>
          {/* Subtle bottom border line */}
          <div className="absolute bottom-4 left-0 right-0 h-[1px] bg-white/10 -z-10" />
        </div>

        {/* ══ 3. Bento Content Grid ══ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Account Details */}
          <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 flex flex-col h-full hover:bg-white/[0.03] transition-colors">
            <h3 className="text-sm font-bold tracking-wide uppercase text-white/80 mb-8">Account Details</h3>
            
            <div className="space-y-6 flex-1">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Email Address</p>
                <p className="text-sm font-medium text-white">apoorv@quantwise.app</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Institution</p>
                <div className="flex items-center gap-2">
                  <Building2 size={16} className="text-white/60" />
                  <p className="text-sm font-medium text-white">USF University</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Member Since</p>
                <p className="text-sm font-medium text-white">October 2023</p>
              </div>
            </div>
            
            <button className="mt-8 text-xs font-semibold text-[#08F7FE] flex items-center gap-1 hover:opacity-80 transition-opacity">
              Edit Profile <ChevronRight size={14} />
            </button>
          </div>

          {/* Card 2: Connected Banks */}
          <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 flex flex-col h-full hover:bg-white/[0.03] transition-colors">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-sm font-bold tracking-wide uppercase text-white/80">Connected Banks</h3>
              <span className="h-6 w-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-white/50">2</span>
            </div>
            
            <div className="space-y-4 flex-1">
              
              <div className="bg-black/20 border border-white/5 rounded-2xl p-4 flex items-center gap-4 group cursor-pointer hover:bg-black/30 transition-colors">
                <div className="h-10 w-10 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                  <Landmark size={18} className="text-blue-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">Chase Bank</p>
                  <p className="text-xs text-white/40">Checking •••• 4092</p>
                </div>
                <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
              </div>

              <div className="bg-black/20 border border-white/5 rounded-2xl p-4 flex items-center gap-4 group cursor-pointer hover:bg-black/30 transition-colors">
                <div className="h-10 w-10 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500/30">
                  <Landmark size={18} className="text-red-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">Bank of America</p>
                  <p className="text-xs text-white/40">Savings •••• 1150</p>
                </div>
                <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
              </div>

            </div>

            <button className="mt-6 w-full py-3 rounded-xl border border-white/10 text-xs font-semibold text-white/60 hover:bg-white/5 hover:text-white transition-all">
              + Connect Institution
            </button>
          </div>

          {/* Card 3: Preferences */}
          <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 flex flex-col h-full hover:bg-white/[0.03] transition-colors">
            <h3 className="text-sm font-bold tracking-wide uppercase text-white/80 mb-8">Preferences</h3>
            
            <div className="space-y-4 flex-1">
              
              <div className="flex items-center justify-between py-3 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center">
                    <Moon size={16} className="text-white/70" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Dark Mode</p>
                    <p className="text-[10px] text-white/40">Holographic theme active</p>
                  </div>
                </div>
                {/* Toggle switch mock */}
                <div className="h-6 w-10 rounded-full bg-[#08F7FE]/20 relative cursor-pointer border border-[#08F7FE]/30">
                  <div className="absolute right-1 top-1 bottom-1 w-4 rounded-full bg-[#08F7FE] shadow-[0_0_8px_#08F7FE]" />
                </div>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center">
                    <Bell size={16} className="text-white/70" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Push Notifications</p>
                    <p className="text-[10px] text-white/40">Daily summaries</p>
                  </div>
                </div>
                <div className="h-6 w-10 rounded-full bg-[#08F7FE]/20 relative cursor-pointer border border-[#08F7FE]/30">
                  <div className="absolute right-1 top-1 bottom-1 w-4 rounded-full bg-[#08F7FE] shadow-[0_0_8px_#08F7FE]" />
                </div>
              </div>

              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center">
                    <Shield size={16} className="text-white/70" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">2FA Security</p>
                    <p className="text-[10px] text-white/40">Authenticator app</p>
                  </div>
                </div>
                <div className="h-6 w-10 rounded-full bg-white/10 relative cursor-pointer border border-white/10">
                  <div className="absolute left-1 top-1 bottom-1 w-4 rounded-full bg-white/30" />
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
