import { TranscriptLine } from '../core/types';

export class Chunker {
  static chunk(lines: TranscriptLine[]): TranscriptLine[][] {
    // Basic scaffold: group into chunks based on token limits or time
    // For now, return a single block containing the full manual transcript.
    if (lines.length === 0) return [];
    return [lines];
  }
}
