import { useParams } from "react-router-dom";
import { insights } from "../../data/CaseStudy.js";



const InsightsDetail = () => {
  const { params } = useParams();

  const insight = insights.find(
    c => c.slug.toLowerCase().replace(/\s+/g, "-") === params
  );



  if (!insight) {
    return (
      <section className="bg-slate-950 min-h-screen flex items-center justify-center">
        <p className="text-white">Insight not found</p>
      </section>
    );
  }

  return (
    <section className="bg-slate-950 min-h-screen py-28 px-6">
      <div className="max-w-4xl mx-auto space-y-16">

        {/* Header */}
        <div>
          <p className="text-purple-400 font-semibold uppercase tracking-widest">
            Insight
          </p>

          <h1 className="text-4xl lg:text-5xl font-black text-white mt-3">
            {insight.title}
          </h1>

          <p className="text-white/70 text-lg mt-6 max-w-3xl">
            {insight.overview}
          </p>
        </div>

        {/* Key Points */}
        <div>
          <h2 className="text-2xl font-black text-white mb-4">
            Key Points
          </h2>
          <ul className="space-y-3 text-white/70">
            {insight.keyPoints.map((point, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-purple-400">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Why It Matters */}
        <div>
          <h2 className="text-2xl font-black text-white mb-4">
            Why It Matters
          </h2>
          <ul className="space-y-3 text-white/70">
            {insight.whyItMatters.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-purple-400">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Takeaway */}
        <div className="bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20 rounded-3xl p-8">
          <h3 className="text-xl font-black text-white mb-3">
            Final Takeaway
          </h3>
          <p className="text-white/80 text-lg">
            {insight.takeaway}
          </p>
        </div>
      </div>
    </section>
  );
};

export default InsightsDetail;
