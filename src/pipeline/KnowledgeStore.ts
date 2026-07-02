import * as fs from 'fs';
import * as path from 'path';
import { StructuredKnowledge } from '../core/types';

export class KnowledgeStore {
  private basePath: string;

  constructor(persona: string) {
    this.basePath = path.join(process.cwd(), 'knowledge', persona);
    if (!fs.existsSync(this.basePath)) {
      fs.mkdirSync(this.basePath, { recursive: true });
    }
  }

  saveKnowledge(knowledge: StructuredKnowledge): void {
    const filePath = path.join(this.basePath, `${knowledge.videoId}.json`);
    fs.writeFileSync(filePath, JSON.stringify(knowledge, null, 2), 'utf8');
  }

  loadKnowledge(videoId: string): StructuredKnowledge | null {
    const filePath = path.join(this.basePath, `${videoId}.json`);
    if (!fs.existsSync(filePath)) return null;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  }
}
