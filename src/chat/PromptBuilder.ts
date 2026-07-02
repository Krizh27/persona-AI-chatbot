import { StructuredKnowledge } from '../core/types';
import { Message } from './ConversationMemory';

export class PromptBuilder {
  static build(
    systemPrompt: string,
    history: Message[],
    retrievedKnowledge: StructuredKnowledge[],
    currentMessage: string
  ): string {
    // Scaffold: Assemble the final context for the LLM
    const knowledgeContext = retrievedKnowledge
      .map(k => JSON.stringify(k))
      .join('\n');
      
    const historyContext = history
      .map(m => `${m.role.toUpperCase()}: ${m.content}`)
      .join('\n');

    return `
${systemPrompt}

=== CONTEXT (KNOWLEDGE BASE) ===
${knowledgeContext}

=== CONVERSATION HISTORY ===
${historyContext}

USER: ${currentMessage}
ASSISTANT:`;
  }
}
