import React, { useState, useEffect } from 'react';
import {
    Sparkles, TrendingUp, BarChart3, MessageSquare, CheckCircle2,
    Zap, Settings, Image, FileText, ArrowRight, Play, DollarSign,
    Target, Eye, Brain, Clock, Rocket
} from 'lucide-react';

export default function Features() {
    const [activeSuggestion, setActiveSuggestion] = useState(0);
    const [monthlyImpact, setMonthlyImpact] = useState(0);

    const suggestions = [
        { action: 'Pause 27 queries burning $1.8k with 0 conversions (30d)', impact: 2500, status: 'pending' },
        { action: 'Split Brand (ROAS 8.2) from Non-Brand (ROAS 1.6); separate budgets', impact: 3700, status: 'pending' },
        { action: 'Isolate "project management software" ($3.4k, ROAS 0.9); own ad group, bid down', impact: 5800, status: 'pending' },
        { action: 'Raise cap on Brand US (Lost IS Budget 62%, ROAS 9.1)', impact: 3200, status: 'pending' },
        { action: 'Add 85 negatives ("jobs", "free", "tutorial") to block waste terms', impact: 4600, status: 'pending' },
        { action: 'Fix tracking: use one conversion set per campaign; dedupe reported events', impact: 5900, status: 'pending' },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveSuggestion((prev) => (prev + 1) % suggestions.length);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const target = suggestions.reduce((sum, s) => sum + s.impact, 0);
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                setMonthlyImpact(target);
                clearInterval(timer);
            } else {
                setMonthlyImpact(Math.floor(current));
            }
        }, 30);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-13   " >

                {/* ================= SECTION 1 ================= */}
                <div className="space-y-10 sm:space-y-14">

                    <div className="text-center space-y-3 sm:space-y-4">
                        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white leading-tight sm:leading-none">
                            An AI Marketer That
                            <span className="block bg-gradient-to-r from-purple-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
                                Does It All For You
                            </span>
                        </h2>
                    </div>

                    {/* 3 Column Features */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 lg:scale-90">

                        {/* Feature 1 */}
                        <div className="group relative p-5 sm:p-6 lg:p-8 bg-slate-900/60 backdrop-blur-xl border border-purple-500/20 rounded-3xl overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-purple-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative space-y-4 sm:space-y-5">
                                <div className="p-3 sm:p-4 bg-gradient-to-br from-purple-500/20 to-fuchsia-500/20 rounded-2xl w-fit shadow-lg shadow-purple-500/30">
                                    <Rocket className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400" />
                                </div>

                                <div>
                                    <h3 className="text-lg sm:text-xl font-black text-white mb-2">
                                        Set up and launch campaigns
                                    </h3>
                                    <p className="text-sm sm:text-base text-white/70 leading-snug sm:leading-relaxed">
                                        AI generates multiple ad variations and launches optimized campaigns across platforms automatically.
                                    </p>
                                </div>

                                <div className="space-y-2">
                                    {['Winning Ad', 'Hook Variant 1', 'Hook Variant 2'].map((label, i) => (
                                        <div
                                            key={i}
                                            className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
                                        >
                                            <div className="w-10 h-10 bg-gradient-to-br from-purple-500/30 to-fuchsia-500/30 rounded-lg flex items-center justify-center font-bold text-purple-300 text-xs">
                                                AG
                                            </div>
                                            <div className="flex-1">
                                                <div className="text-sm font-bold text-white">{label}</div>
                                                <div className="text-xs text-white/60">AI Generated</div>
                                            </div>
                                            <Sparkles className="w-4 h-4 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Feature 2 */}
                        <div className="group relative p-5 sm:p-6 lg:p-8 bg-slate-900/60 backdrop-blur-xl border border-fuchsia-500/20 rounded-3xl overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/0 via-fuchsia-500/5 to-fuchsia-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative space-y-4 sm:space-y-5">
                                <div className="p-3 sm:p-4 bg-gradient-to-br from-fuchsia-500/20 to-violet-500/20 rounded-2xl w-fit shadow-lg shadow-fuchsia-500/30">
                                    <Target className="w-6 h-6 sm:w-8 sm:h-8 text-fuchsia-400" />
                                </div>

                                <div>
                                    <h3 className="text-lg sm:text-xl font-black text-white mb-2">
                                        Suggest what to fix and optimize
                                    </h3>
                                    <p className="text-sm sm:text-base text-white/70 leading-snug sm:leading-relaxed">
                                        Get actionable recommendations to improve campaign performance and maximize ROAS.
                                    </p>
                                </div>

                                <div className="space-y-2 overflow-hidden">
                                    {[
                                        { name: 'Brand Search - US', roas: '9.4x', suggestion: 'Raise budget cap (+12%)' },
                                        { name: 'Non-Brand Search', roas: '3.2x', suggestion: 'Split ad groups (5 themes)' },
                                        { name: 'PMax - Best Sellers', roas: '4.6x', suggestion: 'Increase budget (+15%)' },
                                    ].map((campaign, i) => (
                                        <div key={i} className="p-3 bg-white/5 rounded-lg border border-white/10">
                                            <div className="flex justify-between mb-1">
                                                <span className="text-sm font-bold text-white truncate">{campaign.name}</span>
                                                <span className="text-xs font-bold text-emerald-400">{campaign.roas}</span>
                                            </div>
                                            <div className="text-xs text-white/60">{campaign.suggestion}</div>
                                        </div>
                                    ))}
                                    <div className="text-center py-2">
                                        <span className="text-xs text-purple-400 font-semibold">+27 more suggestions</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Feature 3 */}
                        <div className="group relative p-5 sm:p-6 lg:p-8 bg-slate-900/60 backdrop-blur-xl border border-violet-500/20 rounded-3xl overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 via-violet-500/5 to-violet-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative space-y-4 sm:space-y-5">
                                <div className="p-3 sm:p-4 bg-gradient-to-br from-violet-500/20 to-purple-500/20 rounded-2xl w-fit shadow-lg shadow-violet-500/30">
                                    <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8 text-violet-400" />
                                </div>

                                <div>
                                    <h3 className="text-lg sm:text-xl font-black text-white mb-2">
                                        Reports that build themselves
                                    </h3>
                                    <p className="text-sm sm:text-base text-white/70 leading-snug sm:leading-relaxed">
                                        Auto-generated insights and performance reports. No more spreadsheets.
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                                        <div className="text-xs text-white/60">Total Ad Spend</div>
                                        <div className="text-2xl font-black text-white">$17.8K</div>
                                        <div className="text-xs text-emerald-400 font-semibold">↓ 10% vs last month</div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                                            <div className="text-xs text-white/60">ROAS</div>
                                            <div className="text-lg font-black text-purple-400">3.2x</div>
                                        </div>
                                        <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                                            <div className="text-xs text-white/60">AOV</div>
                                            <div className="text-lg font-black text-fuchsia-400">$105</div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 text-xs text-purple-400 font-semibold">
                                        <FileText className="w-4 h-4" />
                                        <span>View full report</span>
                                        <ArrowRight className="w-3 h-3" />
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* ================= SECTION 2: 24/7 AI Optimization Dashboard ================= */}
                <div className="space-y-10 sm:space-y-14">

                    {/* Heading */}
                    <div className="text-center space-y-3 sm:space-y-4">
                        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white leading-tight sm:leading-none">
                            24/7 ROAS Improvements
                            <span className="block text-transparent bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text">
                                While You Sleep
                            </span>
                        </h2>
                        <p className="text-sm sm:text-base text-white/70 max-w-3xl mx-auto">
                            Our AI continuously monitors your campaigns and applies optimizations automatically
                        </p>
                    </div>

                    {/* Dashboard Card */}
                    <div className="relative bg-slate-900/60 backdrop-blur-2xl border border-purple-500/30 rounded-3xl p-5 sm:p-8 lg:p-12 overflow-hidden lg:scale-90">

                        <div className="relative space-y-6 sm:space-y-8">

                            {/* Header */}
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                <div>
                                    <h3 className="text-xl sm:text-2xl font-black text-white mb-1">
                                        AI Optimization Queue
                                    </h3>
                                    <p className="text-sm text-white/60">
                                        Actionable suggestions sorted by impact
                                    </p>
                                </div>

                                {/* Monthly Impact */}
                                <div className="p-4 sm:p-5 bg-gradient-to-br from-emerald-500/20 to-green-500/20 rounded-2xl border border-emerald-500/30 shadow-xl shadow-emerald-500/20">
                                    <div className="text-xs sm:text-sm text-emerald-400 font-bold mb-1">
                                        Monthly Impact
                                    </div>
                                    <div className="text-3xl sm:text-4xl font-black text-white leading-none">
                                        ${(monthlyImpact / 1000).toFixed(1)}k
                                        <span className="text-xl text-white/60">/mo</span>
                                    </div>
                                </div>
                            </div>

                            {/* Suggestions List */}
                            <div className="space-y-3">
                                {suggestions.map((suggestion, idx) => {
                                    const isActive = idx === activeSuggestion;
                                    isActive && (suggestion.status = 'applied');

                                    return (
                                        <div
                                            key={idx}
                                            className={`group relative p-4 sm:p-5 rounded-2xl border backdrop-blur-sm transition-all duration-500
                ${isActive
                                                    ? 'bg-purple-500/20 border-purple-500/50 scale-[1.03] shadow-xl shadow-purple-500/30'
                                                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-purple-500/30'
                                                }`}
                                        >
                                            {isActive && (
                                                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-fuchsia-500/10 to-violet-500/10 rounded-2xl animate-pulse" />
                                            )}

                                            <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-4">
                                                <div className="flex-1">
                                                    <div className="text-sm sm:text-base text-white font-semibold leading-relaxed mb-2">
                                                        {suggestion.action}
                                                    </div>

                                                    <div className="flex items-center gap-3">
                                                        <span className="text-emerald-400 font-black text-base sm:text-lg">
                                                            +${(suggestion.impact / 1000).toFixed(1)}k/mo
                                                        </span>

                                                        {suggestion.status === 'applied' && (
                                                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-xs font-bold text-emerald-400">
                                                                <CheckCircle2 className="w-3 h-3" />
                                                                Applied
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                {suggestion.status === 'pending' && (
                                                    <button className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white text-sm font-bold rounded-xl hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-purple-500/50 flex-shrink-0">
                                                        Apply
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Footer Stats */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-white/10">
                                <div className="text-center">
                                    <div className="text-2xl sm:text-3xl font-black text-white mb-1">3.1x</div>
                                    <div className="text-xs sm:text-sm text-white/60 font-semibold">Avg ROAS</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl sm:text-3xl font-black text-white mb-1">$23.4</div>
                                    <div className="text-xs sm:text-sm text-white/60 font-semibold">Avg CPA</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl sm:text-3xl font-black text-purple-400 mb-1">24/7</div>
                                    <div className="text-xs sm:text-sm text-white/60 font-semibold">Monitoring</div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>


               {/* ================= SECTION 3: ChatGPT for Paid Ads ================= */}
<div className="space-y-10 sm:space-y-14">

  {/* Heading */}
  <div className="text-center space-y-3 sm:space-y-4">
    <h2 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white leading-tight sm:leading-none">
      ChatGPT for
      <span className="block bg-gradient-to-r from-purple-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
        Paid Ads
      </span>
    </h2>
    <p className="text-sm sm:text-base text-white/70 max-w-3xl mx-auto">
      Ask questions about your campaigns in natural language and get instant insights
    </p>
  </div>

  {/* Chat Container */}
  <div className="relative bg-slate-900/60 backdrop-blur-2xl border border-purple-500/30 rounded-3xl p-5 sm:p-8 lg:p-12 overflow-hidden max-w-4xl mx-auto lg:scale-90">

    {/* Glow */}
    <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-violet-500 rounded-3xl blur-2xl opacity-20 animate-pulse" />

    <div className="relative space-y-5 sm:space-y-6">

      {/* Chat Messages */}
      <div className="space-y-4">
        {[
          { type: 'user', text: 'How can I improve ROAS?' },
          {
            type: 'ai',
            text: 'Based on your campaigns, I recommend: 1) Increase budget on Brand Search (9.4x ROAS) 2) Pause underperforming keywords in Non-Brand campaigns 3) Test new ad creatives for PMax campaigns'
          },
          { type: 'user', text: 'What are my best-performing assets?' },
          {
            type: 'ai',
            text: 'Your top 3 performing assets: 1) Brand Search - US (9.4x ROAS, 980 conversions) 2) PMax - Clearance (5.1x ROAS) 3) Brand Search - EU (8.9x ROAS)'
          }
        ].map((message, i) => (
          <div
            key={i}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[90%] sm:max-w-[80%] p-3 sm:p-4 rounded-2xl text-sm leading-relaxed
                ${message.type === 'user'
                  ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white'
                  : 'bg-white/10 border border-white/20 text-white/90'
                }`}
            >
              {message.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex items-center gap-3 p-3 sm:p-4 bg-white/5 border border-white/20 rounded-2xl">
        <input
          type="text"
          placeholder="Ask AI Analyst..."
          className="flex-1 bg-transparent text-white placeholder:text-white/50 outline-none text-sm"
          disabled
        />
        <button className="p-2 bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-xl hover:scale-110 transition-transform">
          <ArrowRight className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Quick Suggestions */}
      <div className="flex flex-wrap gap-2">
        {[
          'Which campaigns are wasting spend?',
          'Show me conversion trends',
          'Analyze my Meta campaigns'
        ].map((suggestion, i) => (
          <button
            key={i}
            className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/30 rounded-lg text-xs sm:text-sm text-white/70 hover:text-white transition-all duration-300"
          >
            {suggestion}
          </button>
        ))}
      </div>

    </div>
  </div>
</div>


            </div>
        </>
    );
}