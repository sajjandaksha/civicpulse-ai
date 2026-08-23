import React from 'react';
import { 
  Building2, 
  MapPin, 
  Sparkles, 
  FileText, 
  BarChart3, 
  Layers, 
  Flame, 
  ShieldCheck, 
  Lightbulb, 
  Globe2,
  Play,
  RotateCcw
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isGeminiConfigured: boolean;
  onLaunchDemoScenario: () => void;
  onResetData: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isGeminiConfigured,
  onLaunchDemoScenario,
  onResetData,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-slate-900 text-white border-b border-slate-800 shadow-md">
      {/* Top National DPI Banner */}
      <div className="bg-slate-950 px-4 py-1 text-xs text-slate-400 border-b border-slate-800/80 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-800/50 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Track 1: AI for Digital Public Infrastructure & Governance
          </span>
          <span className="hidden sm:inline text-slate-500">•</span>
          <span className="hidden sm:inline text-slate-400">
            India Civic Intelligence Prototype
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-slate-300">
            <Globe2 className="w-3.5 h-3.5 text-sky-400" />
            <span>Multilingual (22+ Indian Languages)</span>
          </span>
          <span className="text-slate-600">|</span>
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${isGeminiConfigured ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
            <span className="text-slate-300 text-xs">
              {isGeminiConfigured ? 'Gemini 3.7 Flash Active' : 'Demo Mode (Deterministic AI)'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <button 
            onClick={() => setActiveTab('landing')}
            className="flex items-center gap-3 text-left group focus:outline-none"
            id="brand-logo-btn"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                <Building2 className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform duration-200" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-['Outfit',sans-serif] font-bold text-lg text-white tracking-tight">
                  CivicPulse<span className="text-sky-400">.AI</span>
                </span>
                <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-sky-950 text-sky-300 border border-sky-800/60 tracking-wider">
                  DPI
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-normal leading-none">
                Citizen Demand → Infrastructure Intelligence
              </p>
            </div>
          </button>

          {/* Nav Tabs */}
          <nav className="hidden lg:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('landing')}
              id="nav-tab-landing"
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                activeTab === 'landing'
                  ? 'bg-slate-800 text-sky-300 font-semibold shadow-inner'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Overview
            </button>

            <button
              onClick={() => setActiveTab('citizen-report')}
              id="nav-tab-citizen-report"
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                activeTab === 'citizen-report'
                  ? 'bg-indigo-600 text-white font-semibold shadow-md'
                  : 'text-sky-300 bg-sky-950/40 border border-sky-800/40 hover:bg-sky-900/60'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Report Issue</span>
            </button>

            <button
              onClick={() => setActiveTab('dashboard')}
              id="nav-tab-dashboard"
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                activeTab === 'dashboard'
                  ? 'bg-slate-800 text-sky-300 font-semibold shadow-inner'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 text-sky-400" />
              <span>Gov Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('hotspots')}
              id="nav-tab-hotspots"
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                activeTab === 'hotspots'
                  ? 'bg-slate-800 text-sky-300 font-semibold shadow-inner'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-rose-400" />
              <span>Hotspot Map</span>
            </button>

            <button
              onClick={() => setActiveTab('recommendations')}
              id="nav-tab-recommendations"
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                activeTab === 'recommendations'
                  ? 'bg-slate-800 text-sky-300 font-semibold shadow-inner'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              <span>AI Recommendations</span>
            </button>

            <button
              onClick={() => setActiveTab('about')}
              id="nav-tab-about"
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                activeTab === 'about'
                  ? 'bg-slate-800 text-sky-300 font-semibold shadow-inner'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Architecture</span>
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2">
            <button
              onClick={onLaunchDemoScenario}
              id="launch-demo-scenario-btn"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-semibold text-xs shadow-md transition-all active:scale-95"
              title="Launch Telugu Water Shortage Demo Scenario"
            >
              <Play className="w-3.5 h-3.5 fill-slate-950" />
              <span className="hidden sm:inline">3-Min Hackathon Demo</span>
              <span className="sm:hidden">Demo</span>
            </button>

            <button
              onClick={onResetData}
              id="reset-demo-data-btn"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
              title="Reset to Initial Seed Data"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Nav Bar */}
        <div className="lg:hidden flex overflow-x-auto py-2 gap-1 border-t border-slate-800 no-scrollbar">
          <button
            onClick={() => setActiveTab('landing')}
            className={`px-2.5 py-1 rounded text-xs whitespace-nowrap ${
              activeTab === 'landing' ? 'bg-slate-800 text-sky-300 font-medium' : 'text-slate-400'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('citizen-report')}
            className={`px-2.5 py-1 rounded text-xs whitespace-nowrap flex items-center gap-1 ${
              activeTab === 'citizen-report' ? 'bg-indigo-600 text-white font-medium' : 'text-slate-400'
            }`}
          >
            <FileText className="w-3 h-3" /> Report
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-2.5 py-1 rounded text-xs whitespace-nowrap flex items-center gap-1 ${
              activeTab === 'dashboard' ? 'bg-slate-800 text-sky-300 font-medium' : 'text-slate-400'
            }`}
          >
            <BarChart3 className="w-3 h-3" /> Dashboard
          </button>
          <button
            onClick={() => setActiveTab('hotspots')}
            className={`px-2.5 py-1 rounded text-xs whitespace-nowrap flex items-center gap-1 ${
              activeTab === 'hotspots' ? 'bg-slate-800 text-sky-300 font-medium' : 'text-slate-400'
            }`}
          >
            <Flame className="w-3 h-3 text-rose-400" /> Hotspots
          </button>
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`px-2.5 py-1 rounded text-xs whitespace-nowrap flex items-center gap-1 ${
              activeTab === 'recommendations' ? 'bg-slate-800 text-sky-300 font-medium' : 'text-slate-400'
            }`}
          >
            <Lightbulb className="w-3 h-3 text-amber-400" /> AI Policy
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={`px-2.5 py-1 rounded text-xs whitespace-nowrap flex items-center gap-1 ${
              activeTab === 'about' ? 'bg-slate-800 text-sky-300 font-medium' : 'text-slate-400'
            }`}
          >
            <Layers className="w-3 h-3" /> DPI Architecture
          </button>
        </div>
      </div>
    </header>
  );
};
