import { InfrastructureCategory, ScoreBreakdown, UrgencyLevel } from '../types';

export function calculatePriorityScore(params: {
  urgency: UrgencyLevel;
  category: InfrastructureCategory;
  estimatedPopulation?: number;
  duplicateOrClusterCount?: number;
  isHighDensityCluster?: boolean;
}): { score: number; breakdown: ScoreBreakdown } {
  // 1. Urgency Weight (Max 30)
  let urgencyWeight = 15;
  switch (params.urgency) {
    case 'Critical':
      urgencyWeight = 30;
      break;
    case 'High':
      urgencyWeight = 24;
      break;
    case 'Medium':
      urgencyWeight = 15;
      break;
    case 'Low':
      urgencyWeight = 8;
      break;
  }

  // 2. Frequency / Recurrence Weight (Max 25)
  const count = params.duplicateOrClusterCount || 1;
  let frequencyWeight = 8;
  if (count >= 150) frequencyWeight = 25;
  else if (count >= 75) frequencyWeight = 22;
  else if (count >= 30) frequencyWeight = 18;
  else if (count >= 10) frequencyWeight = 14;
  else if (count >= 3) frequencyWeight = 11;

  // 3. Affected Population Weight (Max 20)
  const pop = params.estimatedPopulation || 2500;
  let populationWeight = 8;
  if (pop >= 20000) populationWeight = 20;
  else if (pop >= 10000) populationWeight = 17;
  else if (pop >= 5000) populationWeight = 14;
  else if (pop >= 1000) populationWeight = 10;
  else populationWeight = 6;

  // 4. Essential Service Criticality Weight (Max 15)
  let criticalityWeight = 10;
  switch (params.category) {
    case 'Water':
    case 'Healthcare':
    case 'Flooding':
      criticalityWeight = 15;
      break;
    case 'Drainage':
    case 'Electricity':
    case 'Sanitation':
    case 'Roads':
      criticalityWeight = 12;
      break;
    case 'Waste Management':
    case 'Public Transport':
      criticalityWeight = 9;
      break;
    case 'Education':
    case 'Other':
    default:
      criticalityWeight = 7;
      break;
  }

  // 5. Geographic Concentration Weight (Max 10)
  const geoDensityWeight = params.isHighDensityCluster ?? (count > 5) ? 10 : 6;

  const totalScore = Math.min(
    100,
    Math.max(1, Math.round(urgencyWeight + frequencyWeight + populationWeight + criticalityWeight + geoDensityWeight))
  );

  return {
    score: totalScore,
    breakdown: {
      urgencyWeight,
      frequencyWeight,
      populationWeight,
      criticalityWeight,
      geoDensityWeight,
      totalScore,
    },
  };
}
