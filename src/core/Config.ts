import { GoogleGenAI } from '@google/genai';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env from project root
dotenv.config({ path: path.join(process.cwd(), '.env') });

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey || apiKey === 'PASTE_YOUR_API_KEY_HERE') {
  console.warn('⚠️ GEMINI_API_KEY is missing or invalid in .env file.');
}

// Export a singleton client
export const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });
