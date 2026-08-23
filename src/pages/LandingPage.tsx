import React from 'react';
import { 
  Building2, 
  ArrowRight, 
  Globe2, 
  Sparkles, 
  Flame, 
  BarChart3, 
  ShieldCheck, 
  Droplet, 
  Car, 
  Zap, 
  Trash2, 
  Bus, 
  Waves,
  CheckCircle2,
  FileCheck2,
  TrendingUp,
  Cpu,
  Layers
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (tab: string) => void;
  onLaunchDemoScenario: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
  onLaunchDemoScenario,
}) => {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-12 pb-20 border-b border-slate-800">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* DPI Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-800/80 text-sky-300 text-xs font-semibold shadow-inner">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>Track 1: AI for Digital Public Infrastructure & Governance</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-['Outfit',sans-serif] tracking-tight text-white leading-tight">
              CivicPulse <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-300">AI</span>
            </h1>

            <p className="text-xl sm:text-2xl font-medium text-slate-200 font-['Outfit',sans-serif]">
              Turning citizen voices into smarter infrastructure decisions.
            </p>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto">
              An AI-powered civic intelligence platform that transforms fragmented, multilingual citizen feedback into transparent demand hotspots and actionable capital investment priorities for policymakers across India.
            </p>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => onNavigate('citizen-report')}
                id="hero-report-need-btn"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Report a Community Need</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('dashboard')}
                id="hero-explore-insights-btn"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-sm transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <BarChart3 className="w-4 h-4 text-sky-400" />
                <span>Explore Civic Insights</span>
              </button>

              <button
                onClick={onLaunchDemoScenario}
                id="hero-demo-walkthrough-btn"
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-1.5 active:scale-95"
              >
                <Sparkles className="w-4 h-4 fill-slate-950" />
                <span>Run 3-Min Hackathon Demo</span>
              </button>
            </div>
          </div>

          {/* End-to-End Architectural Pipeline Graphic */}
          <div className="mt-14 max-w-5xl mx-auto bg-slate-900/90 rounded-2xl border border-slate-800 p-5 sm:p-7 shadow-2xl backdrop-blur-sm">
            <div className="text-center mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-['Outfit',sans-serif]">
                The CivicPulse Intelligence Engine
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                How Fragmented Feedback Becomes Public Capital Priorities
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
              {/* Step 1 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 relative group hover:border-sky-500 transition-colors">
                <div className="w-9 h-9 rounded-lg bg-sky-950 text-sky-400 flex items-center justify-center font-bold text-sm mb-3">
                  01
                </div>
                <h4 className="font-bold text-white text-sm font-['Outfit',sans-serif]">
                  Citizen Voices
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Multilingual reports submitted via voice, text, or photo in Telugu, Hindi, Tamil, Kannada, etc.
                </p>
                <div className="mt-3 text-[11px] text-sky-300 font-medium flex items-center gap-1">
                  <Globe2 className="w-3 h-3" /> Web Speech & Text
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 relative group hover:border-indigo-500 transition-colors">
                <div className="w-9 h-9 rounded-lg bg-indigo-950 text-indigo-400 flex items-center justify-center font-bold text-sm mb-3">
                  02
                </div>
                <h4 className="font-bold text-white text-sm font-['Outfit',sans-serif]">
                  Gemini AI Engine
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Translates regional text, classifies infrastructure categories, extracts urgency, and detects duplicates.
                </p>
                <div className="mt-3 text-[11px] text-indigo-300 font-medium flex items-center gap-1">
                  <Cpu className="w-3 h-3" /> Gemini 3.7 Flash
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 relative group hover:border-rose-500 transition-colors">
                <div className="w-9 h-9 rounded-lg bg-rose-950 text-rose-400 flex items-center justify-center font-bold text-sm mb-3">
                  03
                </div>
                <h4 className="font-bold text-white text-sm font-['Outfit',sans-serif]">
                  Hotspot Clustering
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Geospatial aggregation surfaces critical demand clusters and calculates transparent priority scores (0-100).
                </p>
                <div className="mt-3 text-[11px] text-rose-300 font-medium flex items-center gap-1">
                  <Flame className="w-3 h-3" /> Spatial Density Map
                </div>
              </div>

              {/* Step 4 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 relative group hover:border-emerald-500 transition-colors">
                <div className="w-9 h-9 rounded-lg bg-emerald-950 text-emerald-400 flex items-center justify-center font-bold text-sm mb-3">
                  04
                </div>
                <h4 className="font-bold text-white text-sm font-['Outfit',sans-serif]">
                  Government Action
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Synthesizes evidence-based policy briefs, budget estimates, and emergency dispatch plans for municipal bodies.
                </p>
                <div className="mt-3 text-[11px] text-emerald-300 font-medium flex items-center gap-1">
                  <FileCheck2 className="w-3 h-3" /> Capital Budget Allocation
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* "Built for India" Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 font-['Outfit',sans-serif]">
            Scalable Digital Public Good
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 font-['Outfit',sans-serif]">
            Engineered for India's Scale & Diversity
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Bridging the gap between 1.4 billion citizens and municipal engineering teams through transparent AI.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="text-2xl sm:text-3xl font-black text-indigo-600 font-['Outfit',sans-serif]">28+</div>
            <div className="text-xs font-bold text-slate-900 mt-1">States & UTs</div>
            <p className="text-[11px] text-slate-500 mt-1">Scalable across all municipal corporations</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="text-2xl sm:text-3xl font-black text-sky-600 font-['Outfit',sans-serif]">22+</div>
            <div className="text-xs font-bold text-slate-900 mt-1">Indian Languages</div>
            <p className="text-[11px] text-slate-500 mt-1">Telugu, Hindi, Tamil, Kannada, Marathi & more</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="text-2xl sm:text-3xl font-black text-amber-600 font-['Outfit',sans-serif]">100%</div>
            <div className="text-xs font-bold text-slate-900 mt-1">Explainable AI</div>
            <p className="text-[11px] text-slate-500 mt-1">Transparent multi-factor priority scoring</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="text-2xl sm:text-3xl font-black text-rose-600 font-['Outfit',sans-serif]">3-Min</div>
            <div className="text-xs font-bold text-slate-900 mt-1">Demo Flow</div>
            <p className="text-[11px] text-slate-500 mt-1">From Telugu voice report to policy recommendation</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm col-span-2 md:col-span-1">
            <div className="text-2xl sm:text-3xl font-black text-emerald-600 font-['Outfit',sans-serif]">DPI</div>
            <div className="text-xs font-bold text-slate-900 mt-1">Digital Public Good</div>
            <p className="text-[11px] text-slate-500 mt-1">Cloud Run & Firebase ready architecture</p>
          </div>
        </div>
        <p className="text-[11px] text-center text-slate-400 mt-3 italic">
          *Statistics presented as illustrative architectural prototype values for the Google Cloud Hackathon demonstration.
        </p>
      </section>

      {/* Critical Infrastructure Domains Covered */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400 font-['Outfit',sans-serif]">
              Broad Infrastructure Spectrum
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-['Outfit',sans-serif] mt-1">
              Analyzing Every Pillar of Public Infrastructure
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              CivicPulse AI automatically groups and prioritizes requests across all vital municipal sectors:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center text-center">
              <div className="p-2.5 rounded-lg bg-sky-950 text-sky-400 mb-2">
                <Droplet className="w-5 h-5" />
              </div>
              <h5 className="font-bold text-xs text-white">Drinking Water</h5>
              <span className="text-[10px] text-slate-400 mt-1">Pipeline & Supply</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center text-center">
              <div className="p-2.5 rounded-lg bg-amber-950 text-amber-400 mb-2">
                <Car className="w-5 h-5" />
              </div>
              <h5 className="font-bold text-xs text-white">Road Networks</h5>
              <span className="text-[10px] text-slate-400 mt-1">Potholes & Pavement</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center text-center">
              <div className="p-2.5 rounded-lg bg-emerald-950 text-emerald-400 mb-2">
                <Waves className="w-5 h-5" />
              </div>
              <h5 className="font-bold text-xs text-white">Drainage & Flood</h5>
              <span className="text-[10px] text-slate-400 mt-1">Storm Culverts</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center text-center">
              <div className="p-2.5 rounded-lg bg-yellow-950 text-yellow-400 mb-2">
                <Zap className="w-5 h-5" />
              </div>
              <h5 className="font-bold text-xs text-white">Power & Grid</h5>
              <span className="text-[10px] text-slate-400 mt-1">Transformers & Outages</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center text-center">
              <div className="p-2.5 rounded-lg bg-stone-800 text-stone-300 mb-2">
                <Trash2 className="w-5 h-5" />
              </div>
              <h5 className="font-bold text-xs text-white">Solid Waste</h5>
              <span className="text-[10px] text-slate-400 mt-1">Collection & Landfill</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center text-center">
              <div className="p-2.5 rounded-lg bg-indigo-950 text-indigo-400 mb-2">
                <Bus className="w-5 h-5" />
              </div>
              <h5 className="font-bold text-xs text-white">Public Transit</h5>
              <span className="text-[10px] text-slate-400 mt-1">Feeder Bus & Metro</span>
            </div>
          </div>
        </div>
      </section>

      {/* How CivicPulse Works 5-Step Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 font-['Outfit',sans-serif]">
            Operational Workflow
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 font-['Outfit',sans-serif]">
            The 5-Step Civic Intelligence Pipeline
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs mb-3">
                1
              </span>
              <h4 className="font-bold text-sm text-slate-900">Citizen Reports Problem</h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Speaks or types in their mother tongue (e.g. Telugu, Hindi) with optional geo-tag and photo.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-indigo-600 font-medium">
              Zero linguistic barrier
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs mb-3">
                2
              </span>
              <h4 className="font-bold text-sm text-slate-900">Gemini AI Under- standing</h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Translates into English, extracts urgency, identifies infrastructure domain, and removes duplicates.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-indigo-600 font-medium">
              Structured JSON output
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="w-8 h-8 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold text-xs mb-3">
                3
              </span>
              <h4 className="font-bold text-sm text-slate-900">Geographic Aggregation</h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Correlates reports by district, ward, and spatial cluster to calculate actual citizen demand density.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-sky-600 font-medium">
              Ward-level spatial index
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-xs mb-3">
                4
              </span>
              <h4 className="font-bold text-sm text-slate-900">Demand Hotspot Emerges</h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                The system detects critical infrastructure failures (e.g. Hyderabad Drinking Water deficit).
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-rose-600 font-medium">
              Priority Score: 92/100
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs mb-3">
                5
              </span>
              <h4 className="font-bold text-sm text-slate-900">AI Recommends Action</h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Generates capital investment plans and short-term mitigation steps for municipal authorities.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-emerald-600 font-medium">
              Actionable policy briefs
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-indigo-800/80 shadow-2xl">
          <h3 className="text-2xl sm:text-4xl font-black font-['Outfit',sans-serif]">
            Make your community heard. Transform governance with AI.
          </h3>
          <p className="text-xs sm:text-base text-slate-300 mt-3 max-w-xl mx-auto leading-relaxed">
            Experience the complete prototype designed as a Digital Public Good for the Google Cloud Hackathon.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => onNavigate('citizen-report')}
              id="cta-report-issue-btn"
              className="px-6 py-3 bg-white hover:bg-slate-100 text-slate-950 font-bold rounded-xl text-sm shadow-md transition-all active:scale-95"
            >
              Report an Issue Now
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              id="cta-view-dashboard-btn"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm shadow-md transition-all active:scale-95"
            >
              View Government Dashboard
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
