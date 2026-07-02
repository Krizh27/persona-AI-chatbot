import * as path from 'path';
import * as fs from 'fs';
import {
  RAW_ROOT,
  KNOWLEDGE_ROOT,
  EMBEDDINGS_ROOT,
  MANIFESTS_ROOT,
  DASHBOARDS_ROOT
} from './Config';

export class PathManager {
  static getRawPersonaPath(persona: string, collectorSubpath: string): string {
    const dir = path.join(RAW_ROOT, persona, ...collectorSubpath.split('/'));
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    return dir;
  }

  static getKnowledgePersonaPath(persona: string, category: string): string {
    const dir = path.join(KNOWLEDGE_ROOT, persona, category);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    return dir;
  }

  static getTopicPath(persona: string, topic: string): string {
    const dir = this.getKnowledgePersonaPath(persona, 'topics');
    return path.join(dir, `${topic}.json`);
  }

  static getVideoProfilePath(persona: string, videoId: string): string {
    const dir = this.getKnowledgePersonaPath(persona, 'videos');
    return path.join(dir, `${videoId}.json`);
  }

  static getManifestPath(persona: string): string {
    if (!fs.existsSync(MANIFESTS_ROOT)) fs.mkdirSync(MANIFESTS_ROOT, { recursive: true });
    return path.join(MANIFESTS_ROOT, `${persona}_manifest.json`);
  }

  static getDashboardPath(persona: string): string {
    if (!fs.existsSync(DASHBOARDS_ROOT)) fs.mkdirSync(DASHBOARDS_ROOT, { recursive: true });
    return path.join(DASHBOARDS_ROOT, `${persona}_dashboard.json`);
  }

  static initializePersona(persona: string): void {
    // 1. Raw Structure
    const rawSubdirs = [
      'youtube', 'blogs', 'website',
      'social/twitter', 'social/instagram', 'social/linkedin', 'social/youtube_comments',
      'github', 'podcasts', 'interviews', 'newsletters', 'course_pages', 'community'
    ];
    for (const subdir of rawSubdirs) {
      this.getRawPersonaPath(persona, subdir);
    }

    // 2. Knowledge Structure
    const knowledgeSubdirs = [
      'videos', 'topics', 'concepts', 'analogies', 'opinions', 
      'teaching_patterns', 'catchphrases', 'learning_paths', 'resources', 
      'jokes', 'personality', 'vocabulary'
    ];
    for (const subdir of knowledgeSubdirs) {
      this.getKnowledgePersonaPath(persona, subdir);
    }

    // 3. Ensure other roots
    if (!fs.existsSync(EMBEDDINGS_ROOT)) fs.mkdirSync(EMBEDDINGS_ROOT, { recursive: true });
    
    // Ensure manifest/dashboard dirs by getting paths
    this.getManifestPath(persona);
    this.getDashboardPath(persona);
  }
}
