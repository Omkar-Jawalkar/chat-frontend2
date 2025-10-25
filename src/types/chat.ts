export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  pdfFiles?: File[];
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}