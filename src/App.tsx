import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { DemoScenarioBanner } from './components/DemoScenarioBanner';
import { LandingPage } from './pages/LandingPage';
import { CitizenReportPage } from './pages/CitizenReportPage';
import { AIAnalysisResultPage } from './pages/AIAnalysisResultPage';
import { GovernmentDashboardPage } from './pages/GovernmentDashboardPage';
import { AIRecommendationsPage } from './pages/AIRecommendationsPage';
import { HotspotDetailPage } from './pages/HotspotDetailPage';
import { 
  AIAnalysisResponse, 
  CitizenRequest, 
  Hotspot, 
  AIRecommendation 
} from './types';
import { 
  INITIAL_CITIZEN_REQUESTS, 
  INITIAL_HOTSPOTS, 
  INITIAL_AI_RECOMMENDATIONS,
  DEMO_PRESET_SCENARIOS
} from './data/seedData';
import { Building2, Sparkles, Globe2, ShieldCheck, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [requests, setRequests] = useState<CitizenRequest[]>(INITIAL_CITIZEN_REQUESTS);
  const [hotspots, setHotspots] = useState<Hotspot[]>(INITIAL_HOTSPOTS);
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>(INITIAL_AI_RECOMMENDATIONS);
  
  // Active states
  const [latestAnalysis, setLatestAnalysis] = useState<AIAnalysisResponse | null>(null);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>('hotspot-hyd-water');
  const [demoStep, setDemoStep] = useState<number>(1);
  const [showDemoBanner, setShowDemoBanner] = useState<boolean>(true);
  const [isGeminiConfigured, setIsGeminiConfigured] = useState<boolean>(true);

  // Check health on mount
  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (data.geminiConfigured !== undefined) {
          setIsGeminiConfigured(data.geminiConfigured);
        }
      })
      .catch((err) => {
        console.warn('API health check error (local dev mode):', err);
      });
  }, []);

  // When citizen completes analysis
  const handleAnalysisComplete = (result: AIAnalysisResponse) => {
    setLatestAnalysis(result);
    setDemoStep(2);

    // Create a new citizen request item and prepend to active state
    const newReq: CitizenRequest = {
      id: `req-live-${Date.now()}`,
      originalText: result.originalText,
      translatedText: result.translatedText,
      language: result.language,
      languageCode: result.languageCode,
      category: result.category,
      subcategory: result.subcategory || `${result.category} Infrastructure Need`,
      urgency: result.urgency,
      state: result.state || 'Telangana',
      district: result.district || 'Hyderabad',
      city: result.city || 'Hyderabad',
      ward: result.location.split(',')[0] || 'Kukatpally Ward 114',
      latitude: 17.4849,
      longitude: 78.4138,
      priorityScore: result.priorityScore,
      timestamp: new Date().toISOString(),
      status: 'Under Review',
      estimatedAffectedPopulation: 18400,
      aiSummary: result.summary,
      recommendedAction: result.recommendedAction,
      reasoningFactors: result.reasoningFactors,
      scoreBreakdown: result.scoreBreakdown,
    };

    setRequests((prev) => [newReq, ...prev]);

    // Update the corresponding hotspot request count
    setHotspots((prev) =>
      prev.map((h) =>
        h.id === 'hotspot-hyd-water'
          ? { ...h, requestCount: h.requestCount + 1, priorityScore: Math.min(99, h.priorityScore + 1) }
          : h
      )
    );

    setActiveTab('ai-analysis');
  };

  // Launch 3-minute hackathon demo script
  const handleLaunchDemoScenario = () => {
    setDemoStep(1);
    setActiveTab('citizen-report');
  };

  const handleSelectDemoStep = (step: number) => {
    setDemoStep(step);
    if (step === 1) {
      setActiveTab('citizen-report');
    } else if (step === 2) {
      if (!latestAnalysis) {
        // Seed default analysis if none yet
        setLatestAnalysis({
          language: 'Telugu',
          languageCode: 'te',
          originalText: 'మా ప్రాంతంలో గత మూడు వారాలుగా తాగునీరు రావడం లేదు. ప్రతిరోజూ నీటి ట్యాంకర్ల కోసం గంటల తరబడి వేచి చూడాల్సి వస్తుంది. దయచేసి మునిసిపల్ పైప్‌లైన్ కనెక్షన్‌ను త్వరగా మరమ్మతు చేయండి.',
          translatedText: 'Drinking water has not been supplied in our area for the past three weeks. Every day we have to wait for hours for private water tankers. Please repair the municipal pipeline connection quickly.',
          category: 'Water',
          subcategory: 'Drinking Water Supply Pipeline Outage',
          urgency: 'High',
          summary: 'Citizen report from Kukatpally, Hyderabad highlights recurring drinking-water shortages affecting daily residential requirements.',
          location: 'Kukatpally / Miyapur, Hyderabad, Telangana',
          affectedService: 'Municipal Drinking Water Infrastructure',
          priorityScore: 92,
          reasoningFactors: [
            'High concentration of citizen requests (247 verified reports)',
            'Essential life-support service tier (Drinking Water)',
            '21 days continuous municipal supply deficit',
            'High population exposure (18,400+ residents)',
          ],
          recommendedAction: 'Deploy emergency tanker relief within 24 hours and authorize ₹4.8 Cr capital outlay for secondary water pipeline trunk line replacement.',
          scoreBreakdown: {
            urgencyWeight: 24,
            frequencyWeight: 25,
            populationWeight: 18,
            criticalityWeight: 15,
            geoDensityWeight: 10,
            totalScore: 92,
          },
          isSimulatedDemo: true,
        });
      }
      setActiveTab('ai-analysis');
    } else if (step === 3) {
      setActiveTab('dashboard');
    } else if (step === 4) {
      setActiveTab('recommendations');
    }
  };

  const selectedHotspot = hotspots.find((h) => h.id === selectedHotspotId) || hotspots[0];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-['Plus_Jakarta_Sans',sans-serif] antialiased selection:bg-sky-500 selection:text-white">
      {/* Demo Scenario Walkthrough Guide */}
      {showDemoBanner && (
        <DemoScenarioBanner
          currentStep={demoStep}
          onSelectStep={handleSelectDemoStep}
          onDismiss={() => setShowDemoBanner(false)}
        />
      )}

      {/* Main Top Navigation */}
      <Navbar
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
      />

      {/* Primary View Router */}
      <main className="flex-1">
        {activeTab === 'landing' && (
          <LandingPage
            onNavigate={(tab) => setActiveTab(tab)}
            onLaunchDemoScenario={handleLaunchDemoScenario}
          />
        )}

        {activeTab === 'citizen-report' && (
          <CitizenReportPage
            onAnalysisComplete={handleAnalysisComplete}
            isGeminiConfigured={isGeminiConfigured}
          />
        )}

        {activeTab === 'ai-analysis' && latestAnalysis && (
          <AIAnalysisResultPage
            analysis={latestAnalysis}
            onNavigateToDashboard={() => {
              setDemoStep(3);
              setActiveTab('dashboard');
            }}
            onSubmitAnother={() => {
              setDemoStep(1);
              setActiveTab('citizen-report');
            }}
            onNavigateToHotspots={() => {
              setSelectedHotspotId('hotspot-hyd-water');
              setActiveTab('hotspot-detail');
            }}
          />
        )}

        {activeTab === 'ai-analysis' && !latestAnalysis && (
          <div className="max-w-md mx-auto my-20 p-8 bg-white rounded-3xl border border-slate-200 text-center shadow-lg space-y-4">
            <Sparkles className="w-12 h-12 text-indigo-600 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900 font-['Outfit',sans-serif]">No Active AI Analysis Yet</h3>
            <p className="text-xs text-slate-600">
              Submit a citizen development request or test with a regional scenario to view the AI translation and priority score.
            </p>
            <button
              onClick={() => setActiveTab('citizen-report')}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow"
            >
              Submit Citizen Request
            </button>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <GovernmentDashboardPage
            hotspots={hotspots}
            requests={requests}
            onSelectHotspot={(h) => {
              setSelectedHotspotId(h.id);
            }}
            onNavigateToHotspotDetail={(hId) => {
              setSelectedHotspotId(hId);
              setActiveTab('hotspot-detail');
            }}
            onNavigateToRecommendations={() => {
              setDemoStep(4);
              setActiveTab('recommendations');
            }}
            onNavigateToCitizenReport={() => {
              setDemoStep(1);
              setActiveTab('citizen-report');
            }}
          />
        )}

        {activeTab === 'recommendations' && (
          <AIRecommendationsPage
            recommendations={recommendations}
            hotspots={hotspots}
            selectedHotspotId={selectedHotspotId}
            onNavigateToHotspotDetail={(hId) => {
              setSelectedHotspotId(hId);
              setActiveTab('hotspot-detail');
            }}
            onNavigateToDashboard={() => setActiveTab('dashboard')}
          />
        )}

        {activeTab === 'hotspot-detail' && selectedHotspot && (
          <HotspotDetailPage
            hotspot={selectedHotspot}
            requests={requests}
            onBack={() => setActiveTab('dashboard')}
            onNavigateToRecommendation={(hId) => {
              setSelectedHotspotId(hId);
              setDemoStep(4);
              setActiveTab('recommendations');
            }}
          />
        )}
      </main>

      {/* Global Footer */}
      <footer className="bg-slate-900 text-white border-t border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center font-bold text-sm text-slate-950 font-['Outfit',sans-serif]">
                CP
              </div>
              <div>
                <span className="font-bold text-white font-['Outfit',sans-serif] tracking-tight">CivicPulse AI</span>
                <p className="text-[11px] text-slate-400">Digital Public Infrastructure & Governance Platform</p>
              </div>
            </div>

            <div className="text-xs text-slate-400 flex items-center gap-4 flex-wrap justify-center">
              <span>Track 1: AI for Digital Public Infrastructure</span>
              <span>•</span>
              <span>Google Cloud AI Hackathon</span>
              <span>•</span>
              <span>Built with Gemini 3.7 Flash</span>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
            <p>
              © {new Date().getFullYear()} CivicPulse AI. Designed as an open decision-support system for municipal governance.
            </p>
            <p className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>100% Explainable Scoring • Zero Vendor Lock-in</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
