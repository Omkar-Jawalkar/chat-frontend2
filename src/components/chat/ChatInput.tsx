import { useState, useRef, type KeyboardEvent } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { PDFUploader } from './PDFUploader';

interface ChatInputProps {
  onSend: (message: string, files: File[]) => void;
  isLoading: boolean;
}

export const ChatInput = ({ onSend, isLoading }: ChatInputProps) => {
  const [message, setMessage] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const validateMessage = (text: string): boolean => {
    if (!text.trim() && files.length === 0) {
      setError('Please enter a message or upload a PDF');
      return false;
    }
    if (text.length > 5000) {
      setError('Message is too long (max 5000 characters)');
      return false;
    }
    setError('');
    return true;
  };

  const handleSend = () => {
    if (!validateMessage(message)) return;
    if (isLoading) return;

    onSend(message, files);
    setMessage('');
    setFiles([]);
    setError('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        encType="multipart/form-data"
        className="space-y-3"
      >
        {/* PDF Uploader */}
        <PDFUploader onFilesChange={setFiles} maxFiles={4} />

        {/* Input Area */}
        <div className="relative bg-white rounded-2xl shadow-lg border border-gray-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message... (Shift+Enter for new line)"
            className="min-h-[100px] border-0 focus-visible:ring-0 focus-visible:ring-offset-0 resize-none pr-14 text-base"
            disabled={isLoading}
          />
          <Button
            type="submit"
            size="icon"
            disabled={isLoading || (!message.trim() && files.length === 0)}
            className="absolute bottom-3 right-3 h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </Button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="px-4 py-2 bg-red-50 text-red-600 text-sm rounded-xl border border-red-200">
            {error}
          </div>
        )}
        
        {/* Character Count */}
        <div className="flex items-center justify-between text-xs text-gray-500 px-1">
          <span>Press Enter to send, Shift+Enter for new line</span>
          <span className={message.length > 4500 ? 'text-orange-500 font-semibold' : ''}>
            {message.length}/5000
          </span>
        </div>
      </form>
    </div>
  );
};