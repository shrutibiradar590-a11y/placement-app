export interface ExtractedSkills {
  coreCS: string[];
  languages: string[];
  web: string[];
  data: string[];
  cloud: string[];
  testing: string[];
  other: string[];
}

export interface RoundMapping {
  roundTitle: string;
  focusAreas: string[];
  whyItMatters: string;
}

export interface ChecklistItem {
  roundTitle: string;
  items: string[];
}

export interface DayPlan {
  day: number;
  focus: string;
  tasks: string[];
}

export interface HistoryEntry {
  id: string;
  createdAt: string;
  updatedAt: string;
  company: string;
  role: string;
  jdText: string;
  extractedSkills: ExtractedSkills;
  roundMapping: RoundMapping[];
  checklist: ChecklistItem[];
  plan7Days: DayPlan[];
  questions: string[];
  baseScore: number;
  skillConfidenceMap: Record<string, 'know' | 'practice'>;
  finalScore: number;
}

export interface CompanyIntel {
  name: string;
  industry: string;
  sizeCategory: 'Startup' | 'Mid-size' | 'Enterprise';
  typicalHiringFocus: string;
}
