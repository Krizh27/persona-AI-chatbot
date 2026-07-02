import * as fs from 'fs';
import * as path from 'path';
import { Transcript } from '../core/types';

export class TranscriptLoader {
  static load(filePath: string): Transcript {
    if (!fs.existsSync(filePath)) {
      throw new Error(`Transcript file not found: ${filePath}`);
    }
    
    const ext = path.extname(filePath).toLowerCase();
    const content = fs.readFileSync(filePath, 'utf8');
    
    if (ext === '.json') {
      const data = JSON.parse(content);
      if (!data.videoId || !Array.isArray(data.lines)) {
        throw new Error(`Invalid transcript format in ${filePath}`);
      }
      return data as Transcript;
    } else if (ext === '.txt' || ext === '.md') {
      const videoId = path.basename(filePath, ext);
      return {
        videoId,
        lines: [
          {
            start: 0,
            duration: 0,
            text: content.trim()
          }
        ]
      };
    } else {
      throw new Error(`Unsupported file type: ${ext}`);
    }
  }
}
