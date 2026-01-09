import React from "react";
import { Star, Quote, TrendingUp, BadgeCheck } from "lucide-react";

import img1 from "../../assets/testimonials/1.avif";
import img2 from "../../assets/testimonials/2.avif";
import img3 from "../../assets/testimonials/3.avif";

const testimonials = [
  {
    type: "quote",
    title: "AI Beats Manual Optimization",
    name: "Mathilde Biggs",
    role: "COO, Growth Agency",
    text: "AI-driven optimization outperformed our manual setup by a huge margin. Reporting time dropped instantly.",
  },
  {
    type: "stat",
    title: "Performance Lift",
    value: "+63%",
    label: "Better ROAS after switching to AI",
  },
  {
    type: "image",
    image: img1,
    caption: "Presenting AI performance insights",
  },
  {
    type: "quote",
    title: "Hidden Waste Found",
    name: "Daniel Roser",
    role: "CMO, E-commerce Brand",
    text: "We uncovered wasted spend we would never have caught manually. Budgets reallocated automatically.",
  },
  {
    type: "image",
    image: img2,
    caption: "Growth teams scaling with AI",
  },
  {
    type: "trust",
    title: "Verified Results",
    text: "Rated 4.9/5 by performance marketers using AI-driven optimization",
  },
  {
    type: "image",
    image: img3,
    caption: "Partner event with marketing leaders",
  },
  {
    type: "quote",
    title: "Faster Decisions",
    name: "Elena M.",
    role: "VP Marketing",
    text: "Insights that used to take days now take minutes. Our team finally focuses on strategy.",
  },
  {
    type: "stat",
    title: "Time Saved",
    value: "7x",
    label: "Faster reporting & insights",
  },
];



const Testimonials = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
          Trusted by Teams Who
          <span className="block bg-gradient-to-r from-purple-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
            Care About Results
          </span>
        </h2>
        <p className="text-sm sm:text-base text-white/70">
          Real proof from real teams using AI at scale
        </p>
      </div>

      {/* Symmetrical Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">

        {testimonials.map((item, index) => {
          /* ===== QUOTE ===== */
          if (item.type === "quote") {
            return (
              <div
                key={index}
                className="h-full flex flex-col p-6 bg-slate-900/70 backdrop-blur-xl border border-white/10 rounded-3xl"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Quote className="w-5 h-5 text-purple-400" />
                  <span className="text-sm font-bold text-white">
                    {item.title}
                  </span>
                </div>

                <p className="text-sm text-white/80 leading-relaxed flex-1">
                  “{item.text}”
                </p>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <div className="font-bold text-white text-sm">
                    {item.name}
                  </div>
                  <div className="text-xs text-white/60 mb-2">
                    {item.role}
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-emerald-400 fill-emerald-400"
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          }

          /* ===== STAT ===== */
          if (item.type === "stat") {
            return (
              <div
                key={index}
                className="h-full flex flex-col justify-center p-6 bg-gradient-to-br from-purple-500/15 to-fuchsia-500/15 border border-purple-500/20 rounded-3xl"
              >
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  <span className="text-sm font-bold text-white">
                    {item.title}
                  </span>
                </div>

                <div className="text-4xl font-black text-white mb-2">
                  {item.value}
                </div>
                <p className="text-sm text-white/70">
                  {item.label}
                </p>
              </div>
            );
          }

          /* ===== IMAGE ===== */
          if (item.type === "image") {
            return (
              <div
                key={index}
                className="h-full  flex flex-col overflow-hidden bg-slate-900/60 border border-white/10 rounded-3xl"
              >
                <img
                loading='lazy' decoding='async'
                  src={item.image}
                  alt={item.caption}
                  className="h-48 w-full object-cover"
                />
                <div className="p-4 text-xs text-white/70 flex-1">
                  {item.caption}
                </div>
              </div>
            );
          }

          /* ===== TRUST ===== */
          if (item.type === "trust") {
            return (
              <div
                key={index}
                className="h-full flex flex-col justify-center p-6 bg-slate-900/70 backdrop-blur-xl border border-white/10 rounded-3xl"
              >
                <div className="flex items-center gap-2 mb-4">
                  <BadgeCheck className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm font-bold text-white">
                    {item.title}
                  </span>
                </div>

                <p className="text-sm text-white/70 mb-4">
                  {item.text}
                </p>

                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-emerald-400 fill-emerald-400"
                    />
                  ))}
                </div>
              </div>
            );
          }

          return null;
        })}
      </div>
    </section>
  );
};

export default Testimonials;
