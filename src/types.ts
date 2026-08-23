export type LanguageCode = 'en' | 'te' | 'hi' | 'ta' | 'kn' | 'mr' | 'bn';

export type UrgencyLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type InfrastructureCategory =
  | 'Water'
  | 'Roads'
  | 'Electricity'
  | 'Sanitation'
  | 'Waste Management'
  | 'Public Transport'
  | 'Healthcare'
  | 'Education'
  | 'Drainage'
  | 'Flooding'
  | 'Other';

export type RequestStatus =
  | 'Under Review'
  | 'Hotspot Identified'
  | 'Action Scheduled'
  | 'Resolved';

export interface ScoreBreakdown {
  urgencyWeight: number;      // out of 30
  frequencyWeight: number;    // out of 25
  populationWeight: number;   // out of 20
  criticalityWeight: number;  // out of 15
  geoDensityWeight: number;   // out of 10
  totalScore: number;         // 0 - 100
}

export interface CitizenRequest {
  id: string;
  state: string;
  district: string;
  city: string;
  ward?: string;
  latitude: number;
  longitude: number;
  language: string;
  languageCode: LanguageCode;
  originalText: string;
  translatedText: string;
  category: InfrastructureCategory;
  subcategory: string;
  urgency: UrgencyLevel;
  priorityScore: number;
  timestamp: string;
  status: RequestStatus;
  estimatedAffectedPopulation: number;
  imageUrl?: string;
  citizenName?: string;
  duplicatesCount?: number;
  scoreBreakdown?: ScoreBreakdown;
  aiSummary: string;
  recommendedAction: string;
  reasoningFactors: string[];
}

export interface Hotspot {
  id: string;
  name: string;
  state: string;
  district: string;
  category: InfrastructureCategory;
  subcategory: string;
  primaryIssue: string;
  latitude: number;
  longitude: number;
  requestCount: number;
  criticalCount: number;
  highCount: number;
  mediumCount: number;
  lowCount: number;
  priorityScore: number;
  affectedPopulation: number;
  status: 'Needs Immediate Intervention' | 'Under Review' | 'Scheduled in Q3 Budget' | 'Assigned to Municipal Corp';
  trend: 'Increasing' | 'Stable' | 'Decreasing';
  radiusKm: number;
  neighborhoods: string[];
  aiSummary: string;
  recommendedAction: string;
  recentRequestIds: string[];
}

export interface AIRecommendation {
  id: string;
  hotspotId?: string;
  locationName: string;
  state: string;
  district: string;
  problemCategory: InfrastructureCategory;
  priorityScore: number;
  evidence: {
    citizenRequests: number;
    recurrenceRate: string;
    populationExposure: number;
    essentialServiceCriticality: string;
    timelineDays: number;
  };
  aiRecommendation: string;
  shortTermAction: string;
  longTermCapitalPlan: string;
  estimatedBudgetRange: string;
  potentialImpactResidents: number;
  confidenceScore: number;
  status: 'Draft' | 'Under Review' | 'Approved' | 'In Execution';
  tags: string[];
  sdgAlignment: string[];
  createdAt: string;
}

export interface AIAnalysisResponse {
  language: string;
  languageCode: LanguageCode;
  originalText: string;
  translatedText: string;
  category: InfrastructureCategory;
  subcategory: string;
  urgency: UrgencyLevel;
  summary: string;
  location: string;
  state?: string;
  district?: string;
  city?: string;
  affectedService: string;
  priorityScore: number;
  reasoningFactors: string[];
  recommendedAction: string;
  scoreBreakdown: ScoreBreakdown;
  isSimulatedDemo?: boolean;
}
