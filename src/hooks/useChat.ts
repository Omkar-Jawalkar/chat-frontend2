import { useState, useCallback, useEffect } from 'react';
import type { Message, ChatState } from '../types/chat';

export const useChat = () => {
  const [state, setState] = useState<ChatState>({
    messages: [],
    isLoading: false,
    error: null,
  });

  // Load chat history from localStorage on mount
  useEffect(() => {
    const savedMessages = localStorage.getItem('chat-history');
    if (savedMessages) {
      try {
        const parsed = JSON.parse(savedMessages);
        // Convert timestamp strings back to Date objects
        const messages = parsed.map((msg: Message) => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        }));
        setState(prev => ({
          ...prev,
          messages,
        }));
      } catch (error) {
        console.error('Failed to load chat history:', error);
      }
    }
  }, []);

  const sendMessage = useCallback(async (content: string, pdfFiles: File[]) => {
    if (!content.trim() && pdfFiles.length === 0) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
      pdfFiles: pdfFiles.length > 0 ? pdfFiles : undefined,
    };

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true,
      error: null,
    }));

    try {
      const formData = new FormData();
      formData.append('message', content);
      pdfFiles.forEach(file => {
        formData.append('pdfFiles', file);
      });

      const response = await fetch('/api/chat', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Failed to send message');

      const data = await response.json();
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response || 'No response received',
        timestamp: new Date(),
      };

      setState(prev => {
        const newMessages = [...prev.messages, assistantMessage];
        // Save to localStorage
        localStorage.setItem('chat-history', JSON.stringify(newMessages));
        return {
          ...prev,
          messages: newMessages,
          isLoading: false,
        };
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'An error occurred',
      }));
    }
  }, []);

  const clearHistory = useCallback(() => {
    setState({ messages: [], isLoading: false, error: null });
    localStorage.removeItem('chat-history');
  }, []);

  return { ...state, sendMessage, clearHistory };
};