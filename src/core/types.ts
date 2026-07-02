export interface TranscriptLine {
  start: number;
  duration: number;
  text: string;
}

export interface Transcript {
  videoId: string;
  lines: TranscriptLine[];
}

export interface StructuredKnowledge {
  videoId: string;
  concepts: string[];
  teachingStyle: string[];
  analogies: string[];
  vocabulary: string[];
  catchphrases: string[];
  personalityTraits: string[];
  recommendations: string[];
  opinions: string[];
  commonExplanations: string[];
}
