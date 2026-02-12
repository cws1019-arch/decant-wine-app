export interface WinePreferences {
  vibe: 'date night' | 'celebratory' | 'cozy' | 'impress' | 'adventurous' | 'safe';
  color: 'red' | 'white' | 'bubbles' | 'rose' | 'open-minded';
  budgetBand: '<$80' | '$80-150' | '$150-300' | '$300+';
  confidenceMode: 'safe hits' | 'balanced' | 'swing';
  avoid: {
    heavyOak: boolean;
    highAlcohol: boolean;
    tooFunky: boolean;
    sweet: boolean;
    nattyVolatile: boolean;
  };
  sliders: {
    acid: number; // 1-5
    oakTolerance: number; // 1-5
    fruitToSavory: number; // 1-5
    funkTolerance: number; // 1-5
  };
  examples: {
    love: string;
    dislike: string;
  };
  tone: 'straight' | 'dry' | 'sharp';
}

export interface BottleScores {
  fit: number; // 0-100
  regret_risk: number; // 0-100
  value: number; // 0-100
  adventure: number; // 0-100
}

export interface WinePick {
  rank: number;
  label: 'Best Match' | 'Clever Value' | 'Smart Adventure';
  bottle_text: string;
  why_one_sentence: string;
  feel_one_sentence: string;
  scores: BottleScores;
}

export interface DecantResponse {
  mode: 'restaurant';
  summary_opener: string;
  picks: WinePick[];
  sound_smart_line: string;
  micro_lesson: string;
  backup_rule: string;
  calibration_question: string;
  avoid_notes?: string;
  clarifying_questions?: string[];
}

export interface AnalyzeRequest {
  listText: string;
  preferences: WinePreferences;
}
