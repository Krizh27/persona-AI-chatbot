export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export class ConversationMemory {
  private history: Message[] = [];

  addMessage(role: 'user' | 'assistant', content: string): void {
    this.history.push({ role, content, timestamp: Date.now() });
  }

  getHistory(): Message[] {
    return this.history;
  }

  clear(): void {
    this.history = [];
  }
}
