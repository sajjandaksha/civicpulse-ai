import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { calculatePriorityScore } from './src/utils/priorityCalculator';
import { AIAnalysisResponse, InfrastructureCategory, LanguageCode, UrgencyLevel } from './src/types';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Google GenAI client (lazy / graceful check)
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    } catch (e) {
      console.warn('Failed to initialize GoogleGenAI client:', e);
    }
  }
  return aiClient;
}

// Helper: Deterministic local AI analyzer fallback
function fallbackAnalyzeRequest(body: {
  text: string;
  language?: string;
  languageCode?: LanguageCode;
  location?: string;
  category?: InfrastructureCategory;
  urgency?: UrgencyLevel;
}): AIAnalysisResponse {
  const text = (body.text || '').trim();
  const lower = text.toLowerCase();

  // 1. Language detection
  let detectedLang = body.language || 'English';
  let detectedLangCode: LanguageCode = (body.languageCode as LanguageCode) || 'en';
  let translated = text;

  if (/[\u0C00-\u0C7F]/.test(text)) {
    detectedLang = 'Telugu';
    detectedLangCode = 'te';
    if (text.includes('నీరు') || text.includes('నీటి') || text.includes('తాగునీరు')) {
      translated = 'Drinking water has not been supplied in our area for the past three weeks. Every day we have to wait for hours for private water tankers. Please repair the municipal pipeline connection quickly.';
    } else if (text.includes('డ్రైనేజీ') || text.includes('కాలువ')) {
      translated = 'Drainage canals in our colony are overflowing. Due to the foul smell and standing sewage, children are contracting dengue and viral fevers. Municipal authorities must desilt the drains immediately.';
    } else if (text.includes('రహదారి') || text.includes('గుంతల')) {
      translated = 'The main road in our area is full of dangerous potholes causing recurring traffic accidents and two-wheeler skids.';
    } else {
      translated = `[Translated from Telugu]: ${text}`;
    }
  } else if (/[\u0900-\u097F]/.test(text)) {
    detectedLang = 'Hindi';
    detectedLangCode = 'hi';
    if (text.includes('सड़क') || text.includes('गड्ढों') || text.includes('सड़कें')) {
      translated = 'The main road in our locality is severely damaged. Due to deep potholes, two-wheeler riders are meeting with accidents and emergency ambulances are delayed.';
    } else if (text.includes('पानी') || text.includes('जल')) {
      translated = 'There is acute drinking water shortage and dirty water supply in our ward for several days.';
    } else if (text.includes('बिजली') || text.includes('कटौती')) {
      translated = 'Frequent unannounced power outages and transformer sparking in our neighborhood causing risk of fire and distress.';
    } else {
      translated = `[Translated from Hindi]: ${text}`;
    }
  } else if (/[\u0B80-\u0BFF]/.test(text)) {
    detectedLang = 'Tamil';
    detectedLangCode = 'ta';
    translated = 'Severe waterlogging and unmaintained stormwater drainage in our residential streets requiring immediate desilting.';
  } else if (/[\u0C80-\u0CFF]/.test(text)) {
    detectedLang = 'Kannada';
    detectedLangCode = 'kn';
    translated = 'There is no feeder bus transit service from our locality to the nearest metro station, causing severe daily commuting hardships.';
  } else if (/[\u0980-\u09FF]/.test(text)) {
    detectedLang = 'Bengali';
    detectedLangCode = 'bn';
    translated = 'Broken streetlights and overflowing garbage bins across the main bazaar creating severe public safety concerns.';
  }

  // 2. Category classification
  let category: InfrastructureCategory = body.category || 'Water';
  let subcategory = 'General Infrastructure';

  if (lower.includes('water') || lower.includes('pipeline') || lower.includes('tanker') || lower.includes('drinking') || text.includes('నీరు') || text.includes('पानी')) {
    category = 'Water';
    subcategory = 'Drinking Water Pipeline & Supply Network';
  } else if (lower.includes('road') || lower.includes('pothole') || lower.includes('asphalt') || text.includes('రహదారి') || text.includes('सड़क')) {
    category = 'Roads';
    subcategory = 'Arterial Surface & Pothole Hazard';
  } else if (lower.includes('drain') || lower.includes('flood') || lower.includes('monsoon') || lower.includes('waterlog') || text.includes('కాలువ') || text.includes('வடிகால்')) {
    category = 'Drainage';
    subcategory = 'Stormwater Drainage & Catchment Desilting';
  } else if (lower.includes('sewage') || lower.includes('sanitation') || lower.includes('toilet') || lower.includes('dengue') || text.includes('డ్రైనేజీ')) {
    category = 'Sanitation';
    subcategory = 'Open Sewer & Vector Abatement';
  } else if (lower.includes('electric') || lower.includes('power') || lower.includes('transformer') || lower.includes('voltage') || text.includes('बिजली')) {
    category = 'Electricity';
    subcategory = 'Distribution Transformer & Voltage Stabilization';
  } else if (lower.includes('garbage') || lower.includes('waste') || lower.includes('dump') || lower.includes('trash') || text.includes('कचरा')) {
    category = 'Waste Management';
    subcategory = 'Solid Waste Collection & Transfer Corridor';
  } else if (lower.includes('bus') || lower.includes('metro') || lower.includes('transit') || lower.includes('feeder') || text.includes('ಬಸ್')) {
    category = 'Public Transport';
    subcategory = 'Last-Mile Transit & Feeder Network';
  }

  // 3. Urgency & population
  const urgency: UrgencyLevel = body.urgency || (lower.includes('critical') || lower.includes('accident') || lower.includes('dengue') || lower.includes('emergency') ? 'Critical' : 'High');
  const estimatedPop = category === 'Water' ? 18400 : category === 'Roads' ? 22000 : 14500;
  const clusterCount = 247;

  const { score, breakdown } = calculatePriorityScore({
    urgency,
    category,
    estimatedPopulation: estimatedPop,
    duplicateOrClusterCount: clusterCount,
    isHighDensityCluster: true,
  });

  const location = body.location || 'Hyderabad, Telangana';

  return {
    language: detectedLang,
    languageCode: detectedLangCode,
    originalText: text,
    translatedText: translated,
    category,
    subcategory,
    urgency,
    summary: `Citizen report highlights recurring ${category.toLowerCase()} deficit (${subcategory}) in ${location}, impacting residential daily continuity.`,
    location,
    affectedService: `${category} Infrastructure (Public Municipal Grid)`,
    priorityScore: score,
    reasoningFactors: [
      `High spatial report density matching active ${category} cluster`,
      `Essential public service weight (${category})`,
      `Reported urgency level evaluated as ${urgency}`,
      `Estimated immediate population exposure: ${estimatedPop.toLocaleString('en-IN')} citizens`,
    ],
    recommendedAction: `Schedule immediate engineering inspection for ${location} and integrate into next municipal infrastructure maintenance cycle.`,
    scoreBreakdown: breakdown,
    isSimulatedDemo: true,
  };
}

// API: Health Check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    geminiConfigured: !!process.env.GEMINI_API_KEY,
    platform: 'CivicPulse AI Digital Public Infrastructure',
  });
});

// API: Analyze Citizen Request with Gemini 3.7 Flash
app.post('/api/analyze-request', async (req: Request, res: Response) => {
  const { text, language, languageCode, location, category, urgency, imageUrl } = req.body;

  if (!text || typeof text !== 'string') {
    return res.status(400).json({ error: 'Text field is required' });
  }

  const ai = getGenAI();

  if (!ai || !process.env.GEMINI_API_KEY) {
    // Return deterministic fallback demo analysis
    const result = fallbackAnalyzeRequest({ text, language, languageCode, location, category, urgency });
    return res.json(result);
  }

  try {
    const prompt = `You are CivicPulse AI, a national civic infrastructure intelligence engine for India.
Analyze this citizen infrastructure request submitted via text/voice.

Citizen Input:
- Original Text: "${text}"
- User-Selected Language: "${language || 'Not specified'}"
- User-Selected Location: "${location || 'Not specified'}"
- User-Selected Category: "${category || 'Not specified'}"
- User-Selected Urgency: "${urgency || 'Not specified'}"

Perform:
1. Detect original language (e.g. Telugu, Hindi, Tamil, Kannada, Marathi, Bengali, English).
2. Translate into clean, clear English if not already in English.
3. Classify into one of: 'Water', 'Roads', 'Electricity', 'Sanitation', 'Waste Management', 'Public Transport', 'Healthcare', 'Education', 'Drainage', 'Flooding', 'Other'.
4. Identify specific subcategory (e.g. "Drinking Water Supply Pipeline", "Pothole Clustering", "Transformer Overload").
5. Assess Urgency ('Low', 'Medium', 'High', 'Critical').
6. Provide a concise, professional civic-engineering summary.
7. List 3-4 transparent, user-safe evidence/reasoning factors explaining the priority.
8. Recommend an immediate civic action or capital planning measure for local municipal/state authorities.

Return JSON strictly adhering to schema. Do not output hidden chain-of-thought.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            language: { type: Type.STRING, description: 'Detected language name' },
            languageCode: { type: Type.STRING, description: 'en, te, hi, ta, kn, mr, or bn' },
            translatedText: { type: Type.STRING, description: 'English translation of the citizen complaint' },
            category: { type: Type.STRING, description: 'Infrastructure category' },
            subcategory: { type: Type.STRING, description: 'Specific subcategory' },
            urgency: { type: Type.STRING, description: 'Low, Medium, High, or Critical' },
            summary: { type: Type.STRING, description: 'Concise civic summary' },
            location: { type: Type.STRING, description: 'Extracted or normalized location' },
            affectedService: { type: Type.STRING, description: 'Specific municipal service' },
            reasoningFactors: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 to 4 clear, transparent reasoning factors',
            },
            recommendedAction: { type: Type.STRING, description: 'Recommended infrastructure action' },
          },
          required: [
            'language',
            'languageCode',
            'translatedText',
            'category',
            'subcategory',
            'urgency',
            'summary',
            'affectedService',
            'reasoningFactors',
            'recommendedAction',
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text?.trim() || '{}');

    // Calculate transparent priority score
    const categoryName = (parsed.category as InfrastructureCategory) || category || 'Water';
    const urgencyLevel = (parsed.urgency as UrgencyLevel) || urgency || 'High';

    const { score, breakdown } = calculatePriorityScore({
      urgency: urgencyLevel,
      category: categoryName,
      estimatedPopulation: 18400,
      duplicateOrClusterCount: 247,
      isHighDensityCluster: true,
    });

    const finalResult: AIAnalysisResponse = {
      language: parsed.language || language || 'English',
      languageCode: (parsed.languageCode as LanguageCode) || (languageCode as LanguageCode) || 'en',
      originalText: text,
      translatedText: parsed.translatedText || text,
      category: categoryName,
      subcategory: parsed.subcategory || 'Infrastructure Deficit',
      urgency: urgencyLevel,
      summary: parsed.summary || 'Citizen report analyzed.',
      location: parsed.location || location || 'Hyderabad, Telangana',
      affectedService: parsed.affectedService || `${categoryName} Network`,
      priorityScore: score,
      reasoningFactors: parsed.reasoningFactors || [
        `High spatial density in ${location || 'area'}`,
        `Essential service category (${categoryName})`,
        `Assessed urgency: ${urgencyLevel}`,
      ],
      recommendedAction: parsed.recommendedAction || `Inspect and schedule repair for ${location || 'site'}.`,
      scoreBreakdown: breakdown,
      isSimulatedDemo: false,
    };

    return res.json(finalResult);
  } catch (err: any) {
    console.error('Error in Gemini API call, using fallback:', err);
    const fallback = fallbackAnalyzeRequest({ text, language, languageCode, location, category, urgency });
    return res.json(fallback);
  }
});

// API: Generate Policy Recommendation with Gemini
app.post('/api/generate-recommendation', async (req: Request, res: Response) => {
  const { hotspotName, category, requestCount, affectedPopulation, location, state } = req.body;

  const ai = getGenAI();

  if (!ai || !process.env.GEMINI_API_KEY) {
    return res.json({
      aiRecommendation: `Prioritize a district-level capital allocation for ${hotspotName} to overhaul the aging ${category || 'infrastructure'} distribution network.`,
      shortTermAction: `Deploy emergency municipal mitigation teams and mobile service units to high-density wards within 48 hours.`,
      longTermCapitalPlan: `Sanction Phase 2 trunk infrastructure enhancement under the State Infrastructure Development Fund.`,
      estimatedBudgetRange: '₹4.5 Cr — ₹6.2 Cr',
      confidenceScore: 95,
      potentialImpactResidents: affectedPopulation || 18400,
      isSimulatedDemo: true,
    });
  }

  try {
    const prompt = `You are CivicPulse AI, generating an executive infrastructure decision brief for policymakers in India.
Hotspot: "${hotspotName}" in ${location || 'District'}, ${state || 'State'}
Category: "${category}"
Total Citizen Submissions: ${requestCount || 200}
Estimated Affected Population: ${affectedPopulation || 15000}

Generate an actionable, high-impact policy recommendation with short-term mitigation, long-term capital plan, estimated budget in Indian Rupees (Crores), and confidence score.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            aiRecommendation: { type: Type.STRING },
            shortTermAction: { type: Type.STRING },
            longTermCapitalPlan: { type: Type.STRING },
            estimatedBudgetRange: { type: Type.STRING, description: 'e.g. ₹4.5 Cr — ₹6.2 Cr' },
            confidenceScore: { type: Type.NUMBER, description: 'between 80 and 99' },
          },
          required: ['aiRecommendation', 'shortTermAction', 'longTermCapitalPlan', 'estimatedBudgetRange', 'confidenceScore'],
        },
      },
    });

    const parsed = JSON.parse(response.text?.trim() || '{}');
    return res.json({
      ...parsed,
      potentialImpactResidents: affectedPopulation || 18400,
      isSimulatedDemo: false,
    });
  } catch (e) {
    console.error('Error generating AI recommendation:', e);
    return res.json({
      aiRecommendation: `Prioritize immediate municipal budget allocation to resolve chronic ${category} bottlenecks in ${hotspotName}.`,
      shortTermAction: `Dispatch mobile response teams within 48 hours.`,
      longTermCapitalPlan: `Execute secondary network expansion under municipal capital works.`,
      estimatedBudgetRange: '₹3.5 Cr — ₹5.0 Cr',
      confidenceScore: 92,
      potentialImpactResidents: affectedPopulation || 18400,
      isSimulatedDemo: true,
    });
  }
});

// Vite middleware in dev mode / static in prod
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CivicPulse AI Server running on http://localhost:${PORT}`);
  });
}

start();
