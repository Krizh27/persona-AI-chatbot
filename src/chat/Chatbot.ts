import { ConversationMemory } from './ConversationMemory';
import { Retriever } from './Retriever';
import { PromptBuilder } from './PromptBuilder';
import { PersonaSwitcher } from './PersonaSwitcher';
import { ai } from '../core/Config';

export class Chatbot {
  private persona: string;
  private memory: ConversationMemory;
  private retriever: Retriever;

  constructor(persona: string) {
    this.persona = persona;
    this.memory = new ConversationMemory();
    this.retriever = new Retriever();
  }

  async ask(message: string): Promise<string> {
    // 1. Retrieve knowledge
    const knowledge = await this.retriever.retrieve(message, this.persona);

    // 2. Get system prompt
    const systemPrompt = PersonaSwitcher.getSystemPrompt(this.persona);

    // 3. Build full prompt
    const finalPrompt = PromptBuilder.build(
      systemPrompt,
      this.memory.getHistory(),
      knowledge,
      message
    );

    console.log(`Sending query to Gemini...`);
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: finalPrompt,
        config: {
          temperature: 0.7
        }
      });

      const responseText = response.text || "(No response generated)";

      // 4. Update memory
      this.memory.addMessage('user', message);
      this.memory.addMessage('assistant', responseText);

      return responseText;
    } catch (e) {
      console.error('LLM Chat failed:', e);
      return "I'm having trouble thinking right now. Please try again later.";
    }
  }
}
