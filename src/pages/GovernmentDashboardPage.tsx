import React, { useState } from 'react';
import { 
  Building2, 
  BarChart3, 
  Flame, 
  Users, 
  AlertTriangle, 
  ShieldCheck, 
  TrendingUp, 
  Activity, 
  MapPin, 
  Calendar, 
  Filter, 
  ArrowUpRight, 
  Sparkles,
  ChevronRight,
  Globe2,
  FileCheck2,
  PieChart as PieIcon,
  Layers
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line, 
  CartesianGrid 
} from 'recharts';
import { CitizenRequest, Hotspot, InfrastructureCategory } from '../types';
import { IndiaMapVisualization } from '../components/IndiaMapVisualization';

interface GovernmentDashboardPageProps {
  hotspots: Hotspot[];
  requests: CitizenRequest[];
  onSelectHotspot: (hotspot: Hotspot) => void;
  onNavigateToHotspotDetail: (hotspotId: string) => void;
  onNavigateToRecommendations: () => void;
  onNavigateToCitizenReport: () => void;
}

export const GovernmentDashboardPage: React.FC<GovernmentDashboardPageProps> = ({
  hotspots,
  requests,
  onSelectHotspot,
  onNavigateToHotspotDetail,
  onNavigateToRecommendations,
  onNavigateToCitizenReport,
}) => {
  const [selectedStateFilter, setSelectedStateFilter] = useState('All');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');
  const [activeHotspotId, setActiveHotspotId] = useState<string>(hotspots[0]?.id || 'hotspot-hyd-water');

  // Filtered hotspots & requests
  const filteredHotspots = hotspots.filter((h) => {
    const matchState = selectedStateFilter === 'All' || h.state === selectedStateFilter;
    const matchCat = selectedCategoryFilter === 'All' || h.category === selectedCategoryFilter;
    return matchState && matchCat;
  });

  const totalRequestsCount = 1248 + (requests.length > 9 ? requests.length - 9 : 0);
  const totalHighPriority = 186;
  const activeHotspotsCount = hotspots.length;
  const districtsCoveredCount = 48;
  const totalAffectedPop = hotspots.reduce((acc, h) => acc + h.affectedPopulation, 0) + 185000;

  // Chart Data: Category Breakdown
  const categoryData = [
    { name: 'Water', count: 342, fill: '#0284c7' },
    { name: 'Roads', count: 284, fill: '#d97706' },
    { name: 'Sanitation', count: 218, fill: '#059669' },
    { name: 'Drainage', count: 189, fill: '#0d9488' },
    { name: 'Electricity', count: 145, fill: '#ca8a04' },
    { name: 'Public Transit', count: 135, fill: '#4f46e5' },
    { name: 'Waste Mgmt', count: 112, fill: '#57534e' },
  ];

  // Chart Data: Priority Distribution
  const priorityData = [
    { name: 'Critical (85+)', value: 186, color: '#e11d48' },
    { name: 'High (75-84)', value: 432, color: '#ea580c' },
    { name: 'Medium (60-74)', value: 498, color: '#ca8a04' },
    { name: 'Low (<60)', value: 132, color: '#059669' },
  ];

  // Chart Data: 30-Day Request Inflow Trend
  const timelineData = [
    { day: 'Day 1', requests: 28, water: 8, roads: 7 },
    { day: 'Day 5', requests: 36, water: 11, roads: 9 },
    { day: 'Day 10', requests: 45, water: 14, roads: 12 },
    { day: 'Day 15', requests: 62, water: 22, roads: 15 },
    { day: 'Day 20', requests: 78, water: 29, roads: 18 },
    { day: 'Day 25', requests: 94, water: 38, roads: 22 },
    { day: 'Day 30', requests: 112, water: 49, roads: 24 },
  ];

  // Top 5 Priorities Leaderboard
  const sortedHotspots = [...hotspots].sort((a, b) => b.priorityScore - a.priorityScore).slice(0, 6);

  const statesList = ['All', 'Telangana', 'Andhra Pradesh', 'Tamil Nadu', 'Karnataka', 'Maharashtra', 'Uttar Pradesh', 'Rajasthan'];
  const categoriesList = ['All', 'Water', 'Roads', 'Sanitation', 'Drainage', 'Electricity', 'Public Transport', 'Waste Management'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Intelligence Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-sky-950 text-sky-400 border border-sky-800 tracking-wider">
              National Governance Center
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-emerald-400 flex items-center gap-1 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live DPI Sync
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black font-['Outfit',sans-serif] text-white">
            CivicPulse AI Intelligence Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Real-time multi-state aggregation of citizen infrastructure demand, hotspot clustering, and AI capital prioritization.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-950 p-2 rounded-2xl border border-slate-800">
          <div>
            <label className="text-[10px] text-slate-500 font-bold uppercase block px-1">Filter State</label>
            <select
              value={selectedStateFilter}
              onChange={(e) => setSelectedStateFilter(e.target.value)}
              id="dashboard-state-filter"
              className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-xl px-2.5 py-1.5 focus:ring-1 focus:ring-sky-500 focus:outline-none"
            >
              {statesList.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] text-slate-500 font-bold uppercase block px-1">Filter Domain</label>
            <select
              value={selectedCategoryFilter}
              onChange={(e) => setSelectedCategoryFilter(e.target.value)}
              id="dashboard-category-filter"
              className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-xl px-2.5 py-1.5 focus:ring-1 focus:ring-sky-500 focus:outline-none"
            >
              {categoriesList.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 4 Major High-Impact Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Requests */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-['Outfit',sans-serif]">
              Citizen Requests
            </span>
            <div className="p-2 rounded-xl bg-sky-50 text-sky-600">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black font-['Outfit',sans-serif] text-slate-900">
              {totalRequestsCount.toLocaleString('en-IN')}
            </span>
            <span className="text-xs font-semibold text-emerald-600 flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +18.4%
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Verified across 7 languages</p>
        </div>

        {/* Card 2: High Priority */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-['Outfit',sans-serif]">
              High / Critical Priority
            </span>
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black font-['Outfit',sans-serif] text-rose-600">
              {totalHighPriority}
            </span>
            <span className="text-xs font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
              Tier 1 Critical
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Score ≥ 75/100 threshold</p>
        </div>

        {/* Card 3: Active Hotspots */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-['Outfit',sans-serif]">
              Active Hotspots
            </span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Flame className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black font-['Outfit',sans-serif] text-slate-900">
              {activeHotspotsCount}
            </span>
            <span className="text-xs font-medium text-slate-500">
              Clusters
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Geospatial density index</p>
        </div>

        {/* Card 4: States / Districts Covered */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-['Outfit',sans-serif]">
              Districts Covered
            </span>
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black font-['Outfit',sans-serif] text-slate-900">
              {districtsCoveredCount}
            </span>
            <span className="text-xs font-medium text-indigo-600 font-semibold">
              8 States
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">~{totalAffectedPop.toLocaleString('en-IN')} citizens impacted</p>
        </div>
      </div>

      <div className="p-2 bg-slate-100 rounded-xl text-center text-[11px] text-slate-500">
        📌 <strong>Illustrative prototype dataset:</strong> Seeded with realistic municipal infrastructure data across India to demonstrate Gemini prioritization.
      </div>

      {/* Main Showcase Section: Interactive India Map & Hotspots */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              National Infrastructure Demand Map
            </h2>
            <p className="text-xs text-slate-500">
              Click on any hotspot node to inspect citizen demand density, priority score, and AI policy recommendations.
            </p>
          </div>

          <button
            onClick={onNavigateToRecommendations}
            id="view-all-recommendations-btn"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-xl text-xs font-bold border border-indigo-200 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open AI Policy Briefs</span>
          </button>
        </div>

        <IndiaMapVisualization
          hotspots={filteredHotspots}
          selectedHotspotId={activeHotspotId}
          onSelectHotspot={(h) => {
            setActiveHotspotId(h.id);
            onSelectHotspot(h);
          }}
          onNavigateToDetail={onNavigateToHotspotDetail}
          activeCategoryFilter={selectedCategoryFilter}
        />
      </div>

      {/* Top Infrastructure Priorities & Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Top Priorities Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 font-['Outfit',sans-serif]">
                Algorithmic Prioritization
              </span>
              <h3 className="text-base font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                Top Infrastructure Priorities Across India
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-mono">Ranked by AI Score</span>
          </div>

          <div className="space-y-2">
            {sortedHotspots.map((h, idx) => (
              <div
                key={h.id}
                onClick={() => {
                  setActiveHotspotId(h.id);
                  onSelectHotspot(h);
                }}
                id={`priority-item-${h.id}`}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  activeHotspotId === h.id
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-900 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs ${
                    idx === 0 ? 'bg-rose-500 text-white shadow' :
                    idx === 1 ? 'bg-amber-500 text-white' :
                    idx === 2 ? 'bg-amber-600 text-white' : 'bg-slate-700 text-slate-200'
                  }`}>
                    {idx + 1}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm font-['Outfit',sans-serif]">
                        {h.district} — {h.category}
                      </span>
                      <span className={`text-[10px] px-2 py-0.2 rounded font-semibold ${
                        activeHotspotId === h.id ? 'bg-slate-800 text-slate-300' : 'bg-white text-slate-600 border border-slate-200'
                      }`}>
                        {h.state}
                      </span>
                    </div>
                    <p className={`text-xs mt-0.5 line-clamp-1 ${activeHotspotId === h.id ? 'text-slate-300' : 'text-slate-500'}`}>
                      {h.primaryIssue}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-right shrink-0">
                  <div>
                    <span className={`text-base font-black font-['Outfit',sans-serif] ${
                      h.priorityScore >= 85 ? 'text-rose-400' : h.priorityScore >= 75 ? 'text-amber-400' : 'text-yellow-400'
                    }`}>
                      {h.priorityScore}
                    </span>
                    <span className="text-[10px] text-slate-400 block -mt-1">/ 100</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigateToHotspotDetail(h.id);
                    }}
                    className={`p-1.5 rounded-lg text-xs font-semibold ${
                      activeHotspotId === h.id ? 'bg-sky-500 text-slate-950 hover:bg-sky-400' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                    }`}
                    title="View Deep Dive"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Category Distribution Donut */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                Priority Tier Distribution
              </h3>
              <PieIcon className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Breakdown of total 1,248 complaints by urgency severity.
            </p>

            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={priorityData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {priorityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-1.5 mt-2">
              {priorityData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                    <span className="text-slate-600 font-medium">{item.name}</span>
                  </div>
                  <span className="font-bold text-slate-800">{item.value} reqs</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100">
            <button
              onClick={onNavigateToRecommendations}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow transition-colors flex items-center justify-center gap-1"
            >
              <span>Review AI Policy Recommendations</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Requests by Category */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                Citizen Requests by Infrastructure Category
              </h3>
              <p className="text-xs text-slate-500">Highest volume in Water & Arterial Roads</p>
            </div>
            <BarChart3 className="w-4 h-4 text-slate-400" />
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" angle={-25} textAnchor="end" tick={{ fontSize: 10, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 10, fill: '#64748b' }} />
                <Tooltip />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {categoryData.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: 30-Day Demand Inflow Timeline */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                30-Day Citizen Feedback Inflow Trend
              </h3>
              <p className="text-xs text-slate-500">Weekly surge in Water & Road complaints</p>
            </div>
            <Activity className="w-4 h-4 text-slate-400" />
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 10, fill: '#64748b' }} />
                <Tooltip />
                <Line type="monotone" dataKey="requests" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} name="Total Requests" />
                <Line type="monotone" dataKey="water" stroke="#0284c7" strokeWidth={2} name="Water Deficit" />
                <Line type="monotone" dataKey="roads" stroke="#d97706" strokeWidth={2} name="Road Damage" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Live Recent Citizen Inflow Stream */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 font-['Outfit',sans-serif]">
              Multilingual Inflow
            </span>
            <h3 className="text-base font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              Recent Citizen Submissions Stream
            </h3>
          </div>
          <button
            onClick={onNavigateToCitizenReport}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700"
          >
            + Submit New Report
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {requests.slice(0, 4).map((r) => (
            <div key={r.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-sky-100 text-sky-800">
                    {r.language}
                  </span>
                  <span className="text-xs font-bold text-slate-800">{r.category}</span>
                </div>
                <span className="text-xs font-bold text-rose-600">
                  Priority {r.priorityScore}/100
                </span>
              </div>

              <p className="text-xs text-slate-700 italic">
                "{r.originalText}"
              </p>

              <p className="text-xs text-slate-900 font-medium bg-white p-2 rounded-lg border border-slate-200/80">
                🇬🇧 {r.translatedText}
              </p>

              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                <span>📍 {r.ward || r.city}, {r.district}</span>
                <span>{new Date(r.timestamp).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
