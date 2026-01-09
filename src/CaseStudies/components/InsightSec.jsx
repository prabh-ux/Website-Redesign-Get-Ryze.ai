import React from 'react'
import { insights } from '../../data/CaseStudy.js';
import { useNavigate } from 'react-router-dom';


const InsightSec = () => {
const navigate = useNavigate();
  return (
     <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-10 text-center">
            Insights from these successes
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {insights.map((insight) => (
              <div
                key={insight.id} onClick={()=>{navigate(`/blog/${insight.slug.toLowerCase().replace(/\s+/g, "-")}`)}}
                className="rounded-2xl bg-slate-900/60 backdrop-blur-xl border cursor-pointer border-purple-500/20 p-7 group hover:border-purple-500/40 transition-all duration-500"
              >
                <h3 className="text-sm leading-tight font-medium text-white mb-3">{insight.title}</h3>
                <p className="text-white/70 text-xs group-hover:text-purple-400 group-hover:underline ">{insight.description}</p>
              </div>
            ))}
          </div>
          
        </div>
  )
}

export default InsightSec