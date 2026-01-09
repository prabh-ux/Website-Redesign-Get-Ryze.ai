import React from "react";
import {
  ArrowRight,
  TrendingUp,
  BarChart3,
  Zap,
  ShieldCheck,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-purple-800 via-fuchsia-800 to-rose-800">

      {/* Background lines */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute w-[1200px] h-[1200px] border border-white/20 rounded-full -top-1/2 -left-1/2" />
        <div className="absolute w-[900px] h-[900px] border border-white/10 rounded-full top-1/3 left-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">

        {/* ================= MAIN GRID ================= */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT – Floating Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            {/* Card */}
            <div className="p-5 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/30">
              <div className="text-xs font-semibold text-white/80 mb-2">
                Account Management
              </div>
              <div className="flex items-center justify-between">
                <ShieldCheck className="w-8 h-8 text-white" />
                <span className="text-sm bg-white text-emerald-800 px-3 py-1 rounded-full font-bold">
                  Connected
                </span>
              </div>
            </div>

            <div className="p-5 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/30">
              <div className="text-xs font-semibold text-white/80 mb-2">
                Live ROAS
              </div>
              <div className="text-3xl font-black text-white">
                3.1x
              </div>
            </div>

            <div className="p-5 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/30">
              <div className="text-xs font-semibold text-white/80 mb-2">
                CPA
              </div>
              <div className="text-3xl font-black text-white">
                $23.4
              </div>
            </div>

            <div className="p-5 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/30">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-white" />
                <span className="text-xs font-semibold text-white/80">
                  Monthly Impact
                </span>
              </div>
              <div className="text-xl font-black text-white">
                +$1.04M
              </div>
            </div>
          </div>

          {/* RIGHT – CTA */}
          <div className="space-y-8 text-center lg:text-left">

            <div className="inline-flex items-center gap-2 text-xs tracking-widest text-white/80">
              <span className="w-6 h-px bg-white/60" />
              NEXT-GEN AD OPTIMIZATION
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
              Let AI Run Your Ads
            </h2>

            <p className="text-sm sm:text-base text-white/80 max-w-lg mx-auto lg:mx-0">
              Autonomous AI that launches, optimizes, and scales paid campaigns
              — without manual work.
            </p>

            {/* Email CTA */}
            <div className="flex items-center max-w-md mx-auto lg:mx-0 bg-white rounded-full overflow-hidden shadow-xl">
              <input
                type="email"
                placeholder="work@email.com"
                className="flex-1 px-5 py-4 text-sm outline-none"
              />
              <button className="p-4 bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white hover:scale-110 transition-transform">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div className="mt-20 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/80">
          <div className="flex gap-6">
            <span className="cursor-pointer hover:text-white">LinkedIn</span>
            <span className="cursor-pointer hover:text-white">Privacy</span>
            <span className="cursor-pointer hover:text-white">Terms</span>
            <span className="cursor-pointer hover:text-white">Contact</span>
          </div>

          <div>
            Crafted for performance marketers
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
