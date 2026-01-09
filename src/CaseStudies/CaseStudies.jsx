import React from "react";
import case1 from '../assets/caseSudies/1case.avif';
import case2 from '../assets/caseSudies/2case.avif';
import case3 from '../assets/caseSudies/3case.avif';
import CaseStudySec from "./components/CaseStudySec";
import InsightSec from "./components/InsightSec";


const CaseStudies = () => {
  return (
    <section className="relative bg-slate-950 py-28 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.15),_transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-20">
          <p className="text-sm uppercase tracking-widest text-purple-400">
            Case Studies
          </p>
          <h2 className="mt-3 text-4xl lg:text-5xl font-black text-white leading-tight">
            Proven results from AI running the ads
          </h2>
          <p className="mt-5 text-white/70">
            These teams replaced guesswork with autonomous decision-making —
            and the numbers followed.
          </p>
        </div>

        {/* Case Study Cards */}
       <CaseStudySec/>

        {/* Insight Section */}
       <InsightSec/>
      </div>
    </section>
  );
};
export default CaseStudies;