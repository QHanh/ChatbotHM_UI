export interface Message {
  id: string;
  text: string;
  role: 'user' | 'assistant';
  imageUrl?: string;
}

export interface Session {
  id: string;
  name: string;
  messages: Message[];
}