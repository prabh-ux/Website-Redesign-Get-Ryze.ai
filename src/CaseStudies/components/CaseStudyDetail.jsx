import { useParams } from "react-router-dom";
import { caseStudies } from '../../data/CaseStudy.js';
import { useEffect } from "react";

const CaseStudyDetail = () => {

 
  const { params } = useParams();
 const study = caseStudies.find(
  c => c.company.toLowerCase().replace(/\s+/g, "-") === params
);

  

  if (!study) return <p className="text-white">Not found</p>;

  return (
   <section className="bg-slate-950 min-h-screen py-28 px-6">
  <div className="max-w-5xl mx-auto">

    {/* Hero Image */}
    <img
    loading='lazy' decoding='async'
      src={study.image}
      className="rounded-3xl mb-12 w-full"
      alt={study.title}
    />

    {/* Header */}
    <p className="text-purple-400 font-semibold uppercase tracking-widest">
      {study.company}
    </p>

    <h1 className="text-4xl lg:text-5xl font-black text-white mt-3 max-w-3xl">
      {study.title}
    </h1>

    {/* Overview */}
    <p className="text-white/70 text-lg leading-relaxed mt-6 max-w-3xl">
      {study.overview}
    </p>

    {/* Metrics */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-16">
      {study.metrics.map((m, i) => (
        <div
          key={i}
          className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center"
        >
          <p className="text-3xl font-black text-white">
            {m.value}
          </p>
          <p className="text-sm text-white/60 mt-1">
            {m.label}
          </p>
        </div>
      ))}
    </div>

    {/* Content Sections */}
    <div className="space-y-16">

      {/* Challenge */}
      <div>
        <h2 className="text-2xl font-black text-white mb-4">
          The Challenge
        </h2>
        <ul className="space-y-3 text-white/70">
          {study.challenge.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-purple-400">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Solution */}
      <div>
        <h2 className="text-2xl font-black text-white mb-4">
          The Solution
        </h2>
        <ul className="space-y-3 text-white/70">
          {study.solution.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-purple-400">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Results */}
      <div>
        <h2 className="text-2xl font-black text-white mb-4">
          The Results
        </h2>
        <ul className="space-y-3 text-white/70">
          {study.results.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-purple-400">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Testimonial */}
      {study.testimonial && (
        <div className="bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20 rounded-3xl p-8">
          <p className="text-xl text-white font-semibold leading-relaxed">
            “{study.testimonial.quote}”
          </p>
          <p className="text-sm text-purple-400 mt-4">
            — {study.testimonial.author}
          </p>
        </div>
      )}
    </div>
  </div>
</section>

  );
};

export default CaseStudyDetail;
