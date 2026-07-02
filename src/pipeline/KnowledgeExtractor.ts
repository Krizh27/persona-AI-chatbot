import { TranscriptLine, StructuredKnowledge } from '../core/types';
import { ai } from '../core/Config';

export class KnowledgeExtractor {
  static async extract(videoId: string, chunk: TranscriptLine[]): Promise<StructuredKnowledge> {
    const transcriptText = chunk.map(line => line.text).join('\n');

    const prompt = `
Analyze the following transcript from an instructor's video.
Extract knowledge and personality traits into the exact JSON format specified below. 
You must output ONLY valid JSON.

Transcript:
"""
${transcriptText}
"""

Required JSON schema:
{
  "videoId": "${videoId}",
  "concepts": ["List of technical concepts taught"],
  "teachingStyle": ["Describe how they teach (e.g., 'uses analogies', 'whiteboard style')"],
  "analogies": ["List of analogies used to explain concepts"],
  "vocabulary": ["Common words or slang they use"],
  "catchphrases": ["Phrases they repeat often"],
  "personalityTraits": ["Their tone, mood, and personality"],
  "recommendations": ["Any tools, languages, or practices they recommend"],
  "opinions": ["Their strong opinions on tech topics"],
  "commonExplanations": ["How they uniquely explain a complex topic"]
}`;

    console.log(`Sending extraction request to Gemini for ${videoId}...`);
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.2
        }
      });

      const jsonStr = response.text;
      if (!jsonStr) {
        throw new Error('Empty response from Gemini');
      }

      return JSON.parse(jsonStr) as StructuredKnowledge;
    } catch (e) {
      console.error(`LLM Extraction failed for ${videoId}:`, e);
      // Return scaffold if API fails
      return {
        videoId,
        concepts: [], teachingStyle: [], analogies: [], vocabulary: [],
        catchphrases: [], personalityTraits: [], recommendations: [],
        opinions: [], commonExplanations: []
      };
    }
  }
}
