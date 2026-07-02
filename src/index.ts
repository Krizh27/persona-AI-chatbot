import { TranscriptLoader } from './pipeline/TranscriptLoader';
import { Chunker } from './pipeline/Chunker';
import { KnowledgeExtractor } from './pipeline/KnowledgeExtractor';
import { KnowledgeStore } from './pipeline/KnowledgeStore';
import { Chatbot } from './chat/Chatbot';
import * as readline from 'readline';

async function main() {
  const mode = process.argv[2]; // 'pipeline' or 'chat'
  
  if (mode === 'pipeline') {
    const transcriptPath = process.argv[3];
    const persona = process.argv[4] || 'hitesh';

    if (!transcriptPath) {
      console.error('Usage: npm start pipeline <transcript_path> [persona]');
      return;
    }

    console.log(`Loading transcript from ${transcriptPath}...`);
    const transcript = TranscriptLoader.load(transcriptPath);
    
    console.log('Chunking...');
    const chunks = Chunker.chunk(transcript.lines);
    
    const store = new KnowledgeStore(persona);

    console.log('Extracting knowledge...');
    for (const chunk of chunks) {
      const knowledge = await KnowledgeExtractor.extract(transcript.videoId, chunk);
      store.saveKnowledge(knowledge);
    }
    
    console.log('Pipeline completed successfully.');
  } 
  else if (mode === 'chat') {
    const persona = process.argv[3] || 'hitesh';
    const bot = new Chatbot(persona);
    
    console.log(`Starting chat with persona: ${persona}`);
    console.log(`(Type 'exit' to quit)`);

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    const promptUser = () => {
      rl.question('\nYou: ', async (input) => {
        if (input.toLowerCase() === 'exit' || input.toLowerCase() === 'quit') {
          rl.close();
          return;
        }

        if (input.trim()) {
          try {
            const response = await bot.ask(input);
            console.log(`\n${persona.toUpperCase()}: ${response}`);
          } catch (error) {
            console.error('\nError:', error);
          }
        }

        promptUser();
      });
    };

    // Give it a gentle start
    promptUser();
  } 
  else {
    console.error('Usage: npm start <pipeline|chat> [args]');
  }
}

main().catch(console.error);
