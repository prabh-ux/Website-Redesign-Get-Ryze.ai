import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, TrendingUp, Zap, Target, DollarSign, BarChart3, Clock, CheckCircle2, Play } from 'lucide-react';
import { FaMeta } from "react-icons/fa6";
import { SiGoogleads } from "react-icons/si";
import { SiOpenai } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { SiPerplexity } from "react-icons/si";



export default function Hero() {
    const [activeMetric, setActiveMetric] = useState(0);

    const metrics = [
        { value: '+63%', label: 'ROAS Increase', icon: TrendingUp, color: 'fuchsia' },
        { value: '$2.5k', label: 'Monthly Savings', icon: DollarSign, color: 'fuchsia' },
        { value: '24/7', label: 'AI Optimization', icon: Clock, color: 'fuchsia' },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveMetric((prev) => (prev + 1) % metrics.length);
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            {/* Main Content */}
            <div className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">

                        {/* Left Column - Content */}
                        <div className="space-y-8 text-center lg:text-left">

                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-500/10 border border-purple-500/30 rounded-full backdrop-blur-sm hover:bg-purple-500/20 transition-all duration-300 group cursor-pointer">
                                <div className="relative">
                                    <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
                                    <div className="absolute inset-0 rounded-full bg-purple-500 animate-ping"></div>
                                </div>
                                <span className="text-sm font-bold bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                                    Trusted by 2000+ Businesses
                                </span>
                                <Sparkles className="w-4 h-4 text-purple-400 group-hover:rotate-12 transition-transform" />
                            </div>

                            {/* Main Headline */}

                            <p className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none tracking-tight text-center letter-spacing-[0.1rem]">
                                LET  AI  MANAGE
                                <span className="relative block ">
                                    <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
                                        YOUR  ADS
                                    </span>

                                </span>
                            </p>


                            {/* Rotating Metrics */}
                            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                                {metrics.map((metric, idx) => {
                                    const Icon = metric.icon;
                                    const isActive = idx === activeMetric;
                                    return (
                                        <div
                                            key={idx}
                                            className={`flex items-center gap-3 px-6 py-4 rounded-2xl backdrop-blur-sm border transition-all duration-300 ${isActive
                                                    ? `bg-${metric.color}-500/20 border-purple-300/50 scale-105`
                                                    : 'bg-white/5 border-white/10 hover:border-purple-500/30'
                                                }`}
                                        >
                                            <div className={`p-2 rounded-xl bg-gradient-to-br from-${metric.color}-500/20 to-${metric.color}-600/20`}>
                                                <Icon className={`w-5 h-5 text-${metric.color}-400`} />
                                            </div>
                                            <div>
                                                <div className={`text-2xl font-black ${isActive ? 'text-white' : 'text-white/80'}`}>
                                                    {metric.value}
                                                </div>
                                                <div className="text-xs text-white/60 font-semibold">{metric.label}</div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-4">
                                <button className="group relative px-10 py-5 font-black text-lg rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 w-full sm:w-auto">
                                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-violet-600"></div>
                                    <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 via-violet-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"></div>
                                    <span className="relative text-white flex items-center justify-center gap-3">
                                        <Sparkles className="w-5 h-5" />
                                        Start Free Trial
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                    </span>
                                </button>

                                <button className="group px-10 py-5 font-bold text-lg rounded-2xl border-2 border-purple-500/50 text-white hover:bg-purple-500/10 hover:border-purple-500 transition-all duration-300 backdrop-blur-sm flex items-center gap-3 w-full sm:w-auto justify-center">
                                    <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                    Watch Demo
                                </button>
                            </div>

                            {/* Trust Signals */}
                            <div className="flex flex-wrap items-center gap-6 text-sm text-white/60 justify-center lg:justify-start">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                                    <span>No credit card required</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                                    <span>14-day free trial</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                                    <span>Cancel anytime</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Floating UI Elements */}
                        <div className="relative lg:h-[600px] flex items-center justify-center">

                            {/* Main Dashboard Card */}
                            <div className="relative z-10 w-full max-w-lg">
                                <DashboardCard />
                            </div>

                            {/* Floating Metric Cards */}
                            <FloatingCard
                                delay="0s"
                                className="absolute top-0 right-0 lg:right-12"
                                icon={<TrendingUp className="w-5 h-5 text-emerald-400" />}
                                title="Campaign Performance"
                                value="+127%"
                                subtitle="vs last month"
                                color="emerald"
                            />

                            <FloatingCard
                                delay="1s"
                                className="absolute bottom-12 left-0 lg:left-8"
                                icon={<DollarSign className="w-5 h-5 text-purple-400" />}
                                title="Cost Saved"
                                value="$12.4k"
                                subtitle="this month"
                                color="purple"
                            />

                            <FloatingCard
                                delay="2s"
                                className="absolute top-1/2 -right-4 lg:right-0"
                                icon={<Target className="w-5 h-5 text-fuchsia-400" />}
                                title="ROAS"
                                value="8.2x"
                                subtitle="avg across accounts"
                                color="fuchsia"
                            />
                        </div>
                    </div>

                    {/* Platform Integration Logos */}
                    <div className="mt-24 space-y-6">
                        <p className="text-center text-white/50 text-sm font-semibold uppercase tracking-wider">
                            Integrated with your favorite platforms
                        </p>
                        <div className="grid grid-cols-3 sm:grid-cols-5  max-w-5xl mx-auto">
                            {[
                                { icon: SiGoogleads, gradient: 'from-blue-400 to-blue-600' },
                                { icon: FaMeta, gradient: 'from-blue-500 to-purple-600' },
                                { icon: SiOpenai, gradient: 'from-emerald-400 to-emerald-600' },
                                { icon: FaLinkedin , gradient: 'from-blue-600 to-blue-800' },
                                { icon: SiPerplexity, gradient: 'from-purple-500 to-fuchsia-600' },
                            ].map((platform, idx) => (
                                <div
                                    key={idx}
                                    className="group relative px-0 py-5  rounded-2xl flex items-center justify-center cursor-pointer overflow-hidden"
                                >
                                    <span className="font-bold text-white/70 group-hover:text-white transition-all relative z-10 scale-250 group-hover:rotate-360  duration-800 ease-in-out">
                                        {<platform.icon />}
                                    </span>
                                    <div className={`absolute inset-0 bg-gradient-to-r ${platform.gradient} opacity-0 group-hover:opacity-10  transition-opacity duration-500 `}></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

// Dashboard Card Component
function DashboardCard() {
    return (
        <div className="relative bg-slate-900/80 backdrop-blur-2xl border border-purple-500/30 rounded-3xl p-6 shadow-2xl shadow-purple-500/20">
            {/* Glow effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-violet-500 rounded-3xl blur opacity-30 animate-pulse"></div>

            <div className="relative space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-br from-purple-500/20 to-fuchsia-500/20 rounded-xl">
                            <BarChart3 className="w-5 h-5 text-purple-400" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold">Campaign Analytics</h3>
                            <p className="text-xs text-white/60">Real-time optimization</p>
                        </div>
                    </div>
                    <div className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full">
                        <span className="text-xs font-bold text-emerald-400">Live</span>
                    </div>
                </div>

                {/* Chart Visualization */}
                <div className="space-y-3">
                    {[
                        { label: 'Google Ads', value: 85, color: 'bg-gradient-to-r from-blue-500 to-blue-600' },
                        { label: 'Meta Ads', value: 92, color: 'bg-gradient-to-r from-purple-500 to-fuchsia-600' },
                        { label: 'ChatGPT', value: 78, color: 'bg-gradient-to-r from-emerald-500 to-emerald-600' },
                    ].map((item, idx) => (
                        <div key={idx} className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-white/80 font-medium">{item.label}</span>
                                <span className="text-white font-bold">{item.value}%</span>
                            </div>
                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                <div
                                    className={`h-full ${item.color} rounded-full transition-all duration-1000 ease-out`}
                                    style={{
                                        width: `${item.value}%`,
                                        animation: `slideIn 1s ease-out ${idx * 0.2}s both`
                                    }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                        <div className="text-2xl font-black text-white">$42.3k</div>
                        <div className="text-xs text-white/60 font-semibold">Revenue</div>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                        <div className="text-2xl font-black text-emerald-400">+63%</div>
                        <div className="text-xs text-white/60 font-semibold">Growth</div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes slideIn {
          from { width: 0%; }
        }
      `}</style>
        </div>
    );
}

// Floating Card Component
function FloatingCard({ icon, title, value, subtitle, color, delay, className }) {
    return (
        <div
            className={`${className} hidden lg:block w-48 p-4 bg-slate-900/90 backdrop-blur-xl border border-${color}-500/30 rounded-2xl shadow-xl shadow-${color}-500/20`}
            style={{
                animation: `float 3s ease-in-out infinite`,
                animationDelay: delay
            }}
        >
            <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 bg-gradient-to-br from-${color}-500/20 to-${color}-600/20 rounded-lg`}>
                    {icon}
                </div>
            </div>
            <div className="text-xs text-white/60 font-semibold mb-1">{title}</div>
            <div className="text-2xl font-black text-white mb-1">{value}</div>
            <div className="text-xs text-white/50">{subtitle}</div>

            <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
        </div>
    );
}