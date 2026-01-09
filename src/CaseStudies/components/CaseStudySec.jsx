import React from 'react'
import { caseStudies } from '../../data/CaseStudy.js';
import { useNavigate } from 'react-router-dom';


const CaseStudySec = () => {
    const navigate = useNavigate();
    return (
        <div className="grid lg:grid-cols-3 gap-10 mb-32">
            {caseStudies.map((item) => (
                <div
                    key={item.id}
                    className="group relative rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-purple-500/20 hover:border-purple-500/40 transition-all duration-500 overflow-hidden group "
                >
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden">
                        <img
                        loading='lazy' decoding='async'
                            src={item.image}
                            alt={item.company}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                    </div>

                    {/* Content */}
                    <div className="p-7 space-y-6">
                        <div>
                            <p className="text-sm font-semibold text-purple-400">
                                {item.company}
                            </p>
                            <h3 className="text-xl font-black text-white mt-1 line-clamp-1">
                                {item.title}
                            </h3>
                            <p className="text-sm text-white/70 mt-3  ">
                                {item.description}
                            </p>
                        </div>

                        {/* Metrics */}
                        <div className="grid grid-cols-3 gap-3">
                            {item.metrics.map((metric, i) => (
                                <div
                                    key={i}
                                    className="rounded-xl bg-white/5 border border-white/10 py-3 text-center"
                                >
                                    <p className="text-lg font-black text-white">
                                        {metric.value}
                                    </p>
                                    <p className="text-[11px] text-white/60 mt-1">
                                        {metric.label}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <button onClick={() => navigate(`/case-studies/${item.company.toLowerCase().replace(/\s+/g, "-")}`)} className="w-full cursor-pointer rounded-full border border-purple-500/40 py-3 text-sm font-semibold text-purple-300 group-hover:bg-purple-500 group-hover:text-white transition-all">
                            Read full case study →
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default CaseStudySec