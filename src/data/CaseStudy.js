import case1 from '../assets/caseSudies/1case.avif';
import case2 from '../assets/caseSudies/2case.avif';
import case3 from '../assets/caseSudies/3case.avif';

export const caseStudies = [
  {
    id: 1,
    company: "Motif",
    title: "Audits that started closing deals",
    description:
      "Motif transformed audits into a repeatable sales engine without increasing headcount.",
    image: case1,

    overview:
      "Motif struggled with time-consuming manual audits that failed to convert into revenue. By introducing AI-powered audits, the team turned insights into a scalable sales asset.",

    challenge: [
      "Manual audits took hours to complete",
      "Low conversion from audit reports",
      "Sales team overwhelmed with custom work",
    ],

    solution: [
      "AI-generated audits customized per prospect",
      "Automated insight generation across channels",
      "Standardized audit framework for sales",
    ],

    results: [
      "Audit time reduced by 72%",
      "Win rate increased significantly",
      "Sales team scaled without new hires",
    ],

    metrics: [
      { label: "ROAS", value: "+63%" },
      { label: "Audit Time", value: "-72%" },
      { label: "Win Rate", value: "+41%" },
    ],

    testimonial: {
      quote:
        "What used to take our team hours now happens automatically — and it actually closes deals.",
      author: "Head of Growth, Motif",
    },
  },

  {
    id: 2,
    company: "Sanar AI",
    title: "4.3x Google Search ROAS in 8 weeks",
    description:
      "Momentum turned into predictable growth using autonomous AI optimization.",
    image: case2,

    overview:
      "Sanar AI needed fast, measurable growth without increasing ad spend. Manual optimizations couldn’t keep up with changing demand.",

    challenge: [
      "Unpredictable performance across campaigns",
      "High CPA during scale",
      "Limited bandwidth for testing",
    ],

    solution: [
      "Autonomous bidding and budget allocation",
      "AI-driven keyword and creative testing",
      "Real-time performance optimization",
    ],

    results: [
      "ROAS increased 4.3x in 8 weeks",
      "CPA reduced by 38%",
      "Spend efficiency improved across all campaigns",
    ],

    metrics: [
      { label: "ROAS", value: "4.3x" },
      { label: "CPA", value: "-38%" },
      { label: "Spend Efficiency", value: "+52%" },
    ],

    testimonial: {
      quote:
        "We stopped guessing. The system made smarter decisions faster than our team ever could.",
      author: "Performance Lead, Sanar AI",
    },
  },

  {
    id: 3,
    company: "Ashley Furniture",
    title: "Search + Meta on full autopilot",
    description:
      "Weekly manual optimization replaced by AI-driven decisions at scale.",
    image: case3,

    overview:
      "Ashley Furniture managed massive ad spend across multiple platforms. Manual optimizations were slowing growth and increasing costs.",

    challenge: [
      "Heavy reliance on manual optimization",
      "Slow reaction to market changes",
      "High operational workload",
    ],

    solution: [
      "Full-funnel AI automation across Search & Meta",
      "Dynamic budget and creative optimization",
      "Continuous performance learning",
    ],

    results: [
      "Revenue increased by 45%",
      "Manual work reduced by 80%",
      "Conversion rate improved significantly",
    ],

    metrics: [
      { label: "Revenue", value: "+45%" },
      { label: "Manual Work", value: "-80%" },
      { label: "CVR", value: "+29%" },
    ],

    testimonial: {
      quote:
        "Automation let us focus on strategy instead of spreadsheets.",
      author: "Digital Marketing Director, Ashley Furniture",
    },
  },
];
export const insights = [
  {
    id: 1,
    title: "AdGent — the first AI agent to manage paid ads",
    slug:"adgent-helping-marketers",
    description:
      "Discover how AdGent transforms paid media management.",

    overview:
      "AdGent represents a shift from manual campaign management to fully autonomous AI-driven advertising. Instead of dashboards and rules, marketers delegate execution to an intelligent agent.",

    keyPoints: [
      "AI agents operate continuously, not in optimization cycles",
      "Decisions are made at auction-level granularity",
      "Human input shifts from execution to strategy",
    ],

    whyItMatters: [
      "Manual optimization cannot keep pace with modern ad platforms",
      "AI-native systems adapt instantly to performance signals",
      "Teams scale without increasing operational complexity",
    ],

    takeaway:
      "The future of paid advertising is not better tools — it’s autonomous agents that think, test, and optimize on your behalf.",
  },

  {
    id: 2,
    title: "Account Structure in 2025: Simplify, Don't Complicate",
    slug:"account-structure-2025",
    description:
      "The traditional Alpha/Beta account structure is dead. Learn how to restructure for machine learning.",

    overview:
      "Legacy account structures were designed for human control. In 2025, platforms reward simplicity that enables machine learning to learn faster and optimize deeper.",

    keyPoints: [
      "Over-segmentation limits data flow",
      "Consolidated structures accelerate learning",
      "Signals matter more than manual controls",
    ],

    whyItMatters: [
      "Machine learning thrives on volume and consistency",
      "Simpler structures reduce operational overhead",
      "Performance becomes more predictable over time",
    ],

    takeaway:
      "If your account structure exists to make humans comfortable, it’s already hurting performance.",
  },

  {
    id: 3,
    title: "Ad Creative for AI Search: Earning Clicks When AI Answers First",
    slug:"ad-creative-ai-search",
    description:
      "Your creative has to work harder when CTRs are down 40–60%.",

    overview:
      "As AI-generated answers dominate search results, ads must compete for attention in fewer visible moments. Creative strategy becomes the primary performance lever.",

    keyPoints: [
      "Ads appear after AI-generated summaries",
      "Users skim faster and click less",
      "Messaging clarity beats cleverness",
    ],

    whyItMatters: [
      "CTR declines increase CPA pressure",
      "Creative quality directly impacts conversion efficiency",
      "Testing velocity becomes a competitive advantage",
    ],

    takeaway:
      "In an AI-first search environment, clarity and relevance outperform persuasion tricks.",
  },
];


