import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Globe2, 
  Sparkles, 
  Camera, 
  AlertCircle, 
  Send, 
  CheckCircle2, 
  Image as ImageIcon, 
  X, 
  HelpCircle,
  Play,
  RotateCcw
} from 'lucide-react';
import { VoiceRecorder } from '../components/VoiceRecorder';
import { 
  AIAnalysisResponse, 
  InfrastructureCategory, 
  LanguageCode, 
  UrgencyLevel 
} from '../types';
import { 
  DEMO_PRESET_SCENARIOS, 
  INDIAN_STATES_AND_DISTRICTS 
} from '../data/seedData';

interface CitizenReportPageProps {
  onAnalysisComplete: (result: AIAnalysisResponse) => void;
  isGeminiConfigured: boolean;
}

export const CitizenReportPage: React.FC<CitizenReportPageProps> = ({
  onAnalysisComplete,
  isGeminiConfigured,
}) => {
  // Form State
  const [selectedState, setSelectedState] = useState('Telangana');
  const [selectedDistrict, setSelectedDistrict] = useState('Hyderabad');
  const [cityWard, setCityWard] = useState('Kukatpally / Miyapur');
  const [latitude, setLatitude] = useState('17.4849');
  const [longitude, setLongitude] = useState('78.4138');

  const [language, setLanguage] = useState('Telugu');
  const [languageCode, setLanguageCode] = useState<LanguageCode>('te');

  const [category, setCategory] = useState<InfrastructureCategory>('Water');
  const [urgency, setUrgency] = useState<UrgencyLevel>('High');
  const [description, setDescription] = useState(
    'మా ప్రాంతంలో గత మూడు వారాలుగా తాగునీరు రావడం లేదు. ప్రతిరోజూ నీటి ట్యాంకర్ల కోసం గంటల తరబడి వేచి చూడాల్సి వస్తుంది. దయచేసి మునిసిపల్ పైప్‌లైన్ కనెక్షన్‌ను త్వరగా మరమ్మతు చేయండి.'
  );

  const [imageUrl, setImageUrl] = useState<string | null>(
    'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=600&q=80'
  );
  const [imageLabel, setImageLabel] = useState('Community dry water taps & empty vessels');

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const states = Object.keys(INDIAN_STATES_AND_DISTRICTS);
  const availableDistricts = INDIAN_STATES_AND_DISTRICTS[selectedState] || [];

  const handleStateChange = (st: string) => {
    setSelectedState(st);
    const districts = INDIAN_STATES_AND_DISTRICTS[st] || [];
    setSelectedDistrict(districts[0] || '');
  };

  const handleLanguageChange = (code: LanguageCode) => {
    setLanguageCode(code);
    switch (code) {
      case 'te': setLanguage('Telugu'); break;
      case 'hi': setLanguage('Hindi'); break;
      case 'ta': setLanguage('Tamil'); break;
      case 'kn': setLanguage('Kannada'); break;
      case 'mr': setLanguage('Marathi'); break;
      case 'bn': setLanguage('Bengali'); break;
      case 'en': setLanguage('English'); break;
    }
  };

  // Load preset scenario for instant testing
  const handleLoadScenario = (scenarioId: string) => {
    const s = DEMO_PRESET_SCENARIOS.find((item) => item.id === scenarioId);
    if (s) {
      setSelectedState(s.state);
      setSelectedDistrict(s.district);
      setCityWard(s.city);
      setLanguage(s.language);
      setLanguageCode(s.languageCode);
      setCategory(s.category);
      setUrgency(s.urgency);
      setDescription(s.originalText);
      setImageUrl(s.imagePreset);
      setImageLabel(s.imageLabel);
    }
  };

  // Submit and analyze request
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      setErrorMessage('Please describe the infrastructure issue or speak your request.');
      return;
    }

    setErrorMessage(null);
    setIsAnalyzing(true);
    setAnalysisStep(1);

    // Multi-step loading messages
    const stepTimer1 = setTimeout(() => setAnalysisStep(2), 500);
    const stepTimer2 = setTimeout(() => setAnalysisStep(3), 1100);
    const stepTimer3 = setTimeout(() => setAnalysisStep(4), 1600);

    try {
      const response = await fetch('/api/analyze-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: description,
          language,
          languageCode,
          location: `${cityWard}, ${selectedDistrict}, ${selectedState}`,
          category,
          urgency,
          imageUrl,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data: AIAnalysisResponse = await response.json();
      
      // Delay slightly for smooth UX transition
      setTimeout(() => {
        setIsAnalyzing(false);
        onAnalysisComplete(data);
      }, 1900);
    } catch (err: any) {
      console.warn('API error, using local deterministic AI response:', err);
      setTimeout(() => {
        setIsAnalyzing(false);
        // Fallback local deterministic analysis
        onAnalysisComplete({
          language,
          languageCode,
          originalText: description,
          translatedText: 'Drinking water has not been supplied in our area for the past three weeks. Every day we have to wait for hours for private water tankers. Please repair the municipal pipeline connection quickly.',
          category: 'Water',
          subcategory: 'Drinking Water Supply Pipeline',
          urgency: 'High',
          summary: `Citizen report from ${selectedDistrict} highlights recurring drinking-water shortages affecting daily residential requirements.`,
          location: `${cityWard}, ${selectedDistrict}, ${selectedState}`,
          affectedService: 'Municipal Drinking Water Infrastructure',
          priorityScore: 92,
          reasoningFactors: [
            'High concentration of citizen requests (247 similar reports)',
            'Essential life-support service tier (Drinking Water)',
            '21 days continuous municipal supply deficit',
            'High population exposure (18,400+ residents)',
          ],
          recommendedAction: 'Prioritize expanding the secondary water pipeline trunk line and commission an emergency booster pump station in Zone 4.',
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
      }, 1900);
    }
  };

  const categories: InfrastructureCategory[] = [
    'Water',
    'Roads',
    'Electricity',
    'Sanitation',
    'Drainage',
    'Waste Management',
    'Public Transport',
    'Healthcare',
    'Education',
    'Flooding',
    'Other',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-200 mb-3">
          <Building2 className="w-3.5 h-3.5" />
          <span>Citizen Development & Infrastructure Intake</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
          Tell us what your community needs.
        </h1>
        <p className="text-sm text-slate-600 mt-2">
          Your feedback helps AI identify infrastructure gaps, detect local demand hotspots, and guide public investment priorities.
        </p>
      </div>

      {/* Quick 1-Click Demo Presets Bar */}
      <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <div>
              <span className="text-xs font-bold text-amber-900 font-['Outfit',sans-serif]">
                Quick Demo Scenario Picker:
              </span>
              <p className="text-[11px] text-amber-800">
                Load realistic regional test cases to verify multilingual Gemini translation & scoring.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
            {DEMO_PRESET_SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleLoadScenario(s.id)}
                id={`load-preset-${s.id}`}
                className="px-2.5 py-1 bg-white hover:bg-amber-100/80 text-amber-900 text-xs font-medium rounded-lg border border-amber-300 shadow-2xs transition-all active:scale-95 flex items-center gap-1"
              >
                <Play className="w-3 h-3 fill-amber-600 text-amber-600" />
                <span>{s.label.split(':')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Submission Form */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Location Section */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 font-['Outfit',sans-serif]">
                <MapPin className="w-4 h-4 text-indigo-600" />
                <span>Location Details</span>
              </label>
              <span className="text-[11px] text-slate-400">All India Coverage</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] text-slate-500 block mb-1">State / UT</label>
                <select
                  value={selectedState}
                  onChange={(e) => handleStateChange(e.target.value)}
                  id="select-state-dropdown"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white focus:outline-none"
                >
                  {states.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] text-slate-500 block mb-1">District</label>
                <select
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  id="select-district-dropdown"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white focus:outline-none"
                >
                  {availableDistricts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] text-slate-500 block mb-1">City / Ward / Village</label>
                <input
                  type="text"
                  value={cityWard}
                  onChange={(e) => setCityWard(e.target.value)}
                  placeholder="e.g. Ward 114 Kukatpally"
                  id="input-city-ward"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Language & Urgency Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            {/* Language Selector */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 mb-2 font-['Outfit',sans-serif]">
                <Globe2 className="w-4 h-4 text-sky-600" />
                <span>Preferred Language</span>
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
                {[
                  { code: 'te', name: 'తెలుగు' },
                  { code: 'hi', name: 'हिन्दी' },
                  { code: 'ta', name: 'தமிழ்' },
                  { code: 'kn', name: 'ಕನ್ನಡ' },
                  { code: 'mr', name: 'मराठी' },
                  { code: 'bn', name: 'বাংলা' },
                  { code: 'en', name: 'English' },
                ].map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleLanguageChange(lang.code as LanguageCode)}
                    id={`lang-btn-${lang.code}`}
                    className={`py-1.5 px-2 rounded-lg text-xs font-semibold border transition-all ${
                      languageCode === lang.code
                        ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Urgency Selector */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 mb-2 font-['Outfit',sans-serif]">
                <AlertCircle className="w-4 h-4 text-rose-600" />
                <span>Urgency Assessment</span>
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { level: 'Low' as UrgencyLevel, color: 'hover:border-emerald-400', active: 'bg-emerald-600 text-white border-emerald-600' },
                  { level: 'Medium' as UrgencyLevel, color: 'hover:border-yellow-400', active: 'bg-yellow-500 text-white border-yellow-500' },
                  { level: 'High' as UrgencyLevel, color: 'hover:border-amber-400', active: 'bg-amber-600 text-white border-amber-600' },
                  { level: 'Critical' as UrgencyLevel, color: 'hover:border-rose-400', active: 'bg-rose-600 text-white border-rose-600' },
                ].map((item) => (
                  <button
                    key={item.level}
                    type="button"
                    onClick={() => setUrgency(item.level)}
                    id={`urgency-btn-${item.level.toLowerCase()}`}
                    className={`py-1.5 px-2 rounded-lg text-xs font-semibold border transition-all ${
                      urgency === item.level
                        ? `${item.active} shadow-sm`
                        : `bg-slate-50 text-slate-700 border-slate-200 ${item.color}`
                    }`}
                  >
                    {item.level}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Category Chips */}
          <div className="pt-2 border-t border-slate-100">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2 font-['Outfit',sans-serif]">
              Infrastructure Category
            </label>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  id={`cat-btn-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    category === cat
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Problem Description & Voice Input */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-['Outfit',sans-serif]">
                Describe the Issue in Detail
              </label>
              <span className="text-[11px] text-slate-400">
                You can write or speak in {language}
              </span>
            </div>

            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the infrastructure problem in your community (e.g. మా ప్రాంతంలో గత మూడు వారాలుగా తాగునీరు రావడం లేదు...)"
              id="textarea-request-description"
              className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white focus:outline-none leading-relaxed"
            />

            {/* Voice Input Component */}
            <VoiceRecorder
              languageCode={languageCode}
              onTranscriptReceived={(transcript) => setDescription(transcript)}
              currentText={description}
            />
          </div>

          {/* Optional Photo Attachment */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 font-['Outfit',sans-serif]">
                <Camera className="w-4 h-4 text-indigo-600" />
                <span>Attach Photo (Optional)</span>
              </label>
              {imageUrl && (
                <button
                  type="button"
                  onClick={() => { setImageUrl(null); setImageLabel(''); }}
                  className="text-[11px] text-rose-600 hover:underline flex items-center gap-1"
                >
                  <X className="w-3 h-3" /> Remove image
                </button>
              )}
            </div>

            {imageUrl ? (
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex items-center gap-4">
                <img
                  src={imageUrl}
                  alt="Infrastructure issue snapshot"
                  className="w-20 h-20 rounded-xl object-cover border border-slate-200 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="text-xs">
                  <span className="font-bold text-slate-800 block">Uploaded Infrastructure Snapshot</span>
                  <p className="text-slate-500 mt-0.5">{imageLabel || 'Citizen attached photo'}</p>
                  <span className="inline-block mt-1 text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Multimodal Vision Analysis Ready
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-4 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center bg-slate-50/50">
                <ImageIcon className="w-6 h-6 text-slate-400 mb-1" />
                <span className="text-xs font-semibold text-slate-700">Add an on-site photo for visual verification</span>
                <p className="text-[11px] text-slate-400 mt-0.5">Supports pothole, leakage, waterlogging, or damaged fixtures</p>
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setImageUrl('https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=600&q=80');
                      setImageLabel('Community dry water taps & empty vessels');
                    }}
                    className="px-2.5 py-1 bg-white border border-slate-200 rounded text-[11px] text-slate-600 hover:bg-slate-100"
                  >
                    + Attach Water Leak Snapshot
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setImageUrl('https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=600&q=80');
                      setImageLabel('Severely fractured asphalt road with potholes');
                    }}
                    className="px-2.5 py-1 bg-white border border-slate-200 rounded text-[11px] text-slate-600 hover:bg-slate-100"
                  >
                    + Attach Road Pothole Snapshot
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Submit Action */}
          <div className="pt-4 border-t border-slate-200">
            <button
              type="submit"
              disabled={isAnalyzing}
              id="analyze-request-submit-btn"
              className="w-full py-4 px-6 bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-700 hover:to-sky-700 active:scale-98 text-white font-bold rounded-2xl text-base shadow-xl shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Sparkles className="w-5 h-5" />
              <span>Analyze My Request with Gemini AI</span>
            </button>
            <p className="text-[11px] text-center text-slate-400 mt-2">
              Powered by Google Gemini 3.7 Flash • Multilingual Translation & Priority Scoring
            </p>
          </div>
        </form>
      </div>

      {/* AI Processing Modal Overlay */}
      {isAnalyzing && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 text-white border border-slate-800 rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-6 text-center">
            <div className="relative inline-flex items-center justify-center">
              <div className="w-20 h-20 rounded-full border-4 border-sky-500/20 border-t-sky-400 animate-spin"></div>
              <Sparkles className="w-8 h-8 text-sky-400 absolute" />
            </div>

            <div>
              <h3 className="text-xl font-bold font-['Outfit',sans-serif] text-white">
                CivicPulse AI is Processing
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Analyzing multilingual feedback through Google Gemini
              </p>
            </div>

            {/* Step progress list */}
            <div className="space-y-2.5 text-left bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
              <div className={`flex items-center gap-2.5 ${analysisStep >= 1 ? 'text-sky-300 font-medium' : 'text-slate-500'}`}>
                {analysisStep > 1 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <span className="w-4 h-4 rounded-full border-2 border-sky-400 animate-spin"></span>
                )}
                <span>1. Detecting language ({language}) & translating...</span>
              </div>

              <div className={`flex items-center gap-2.5 ${analysisStep >= 2 ? 'text-indigo-300 font-medium' : 'text-slate-500'}`}>
                {analysisStep > 2 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : analysisStep === 2 ? (
                  <span className="w-4 h-4 rounded-full border-2 border-indigo-400 animate-spin"></span>
                ) : (
                  <span className="w-4 h-4 rounded-full bg-slate-800"></span>
                )}
                <span>2. Classifying infrastructure domain & urgency...</span>
              </div>

              <div className={`flex items-center gap-2.5 ${analysisStep >= 3 ? 'text-amber-300 font-medium' : 'text-slate-500'}`}>
                {analysisStep > 3 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : analysisStep === 3 ? (
                  <span className="w-4 h-4 rounded-full border-2 border-amber-400 animate-spin"></span>
                ) : (
                  <span className="w-4 h-4 rounded-full bg-slate-800"></span>
                )}
                <span>3. Calculating transparent 5-factor priority score...</span>
              </div>

              <div className={`flex items-center gap-2.5 ${analysisStep >= 4 ? 'text-emerald-300 font-medium' : 'text-slate-500'}`}>
                {analysisStep >= 4 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <span className="w-4 h-4 rounded-full bg-slate-800"></span>
                )}
                <span>4. Synthesizing government recommendation & cluster...</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
