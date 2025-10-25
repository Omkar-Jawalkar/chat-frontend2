import { useState } from 'react';
import { Upload, X, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PDFUploaderProps {
  onFilesChange: (files: File[]) => void;
  maxFiles?: number;
}

export const PDFUploader = ({ onFilesChange, maxFiles = 4 }: PDFUploaderProps) => {
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    const pdfFiles = selectedFiles.filter(file => file.type === 'application/pdf');

    if (pdfFiles.length !== selectedFiles.length) {
      setError('Only PDF files are allowed');
      return;
    }

    if (files.length + pdfFiles.length > maxFiles) {
      setError(`Maximum ${maxFiles} files allowed`);
      return;
    }

    const newFiles = [...files, ...pdfFiles];
    setFiles(newFiles);
    onFilesChange(newFiles);
    setError('');
  };

  const removeFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
    onFilesChange(newFiles);
  };

  return (
    <div className="space-y-2">
      {/* Upload Button */}
      <div className="flex items-center gap-2">
        <label htmlFor="pdf-upload" className="cursor-pointer">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={files.length >= maxFiles}
            className="rounded-xl hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition-colors"
            asChild
          >
            <span>
              <Upload className="w-4 h-4 mr-2" />
              Upload PDF ({files.length}/{maxFiles})
            </span>
          </Button>
        </label>
        <input
          id="pdf-upload"
          type="file"
          accept=".pdf"
          multiple
          onChange={handleFileChange}
          className="hidden"
          disabled={files.length >= maxFiles}
        />
      </div>

      {/* Error Message */}
      {error && (
        <div className="px-3 py-2 bg-red-50 text-red-600 text-xs rounded-lg border border-red-200">
          {error}
        </div>
      )}

      {/* File List */}
      {files.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {files.map((file, index) => (
            <div
              key={index}
              className="group flex items-center gap-2 px-3 py-2 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl text-sm border border-blue-200 hover:border-blue-300 transition-all shadow-sm"
            >
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm">
                <FileText className="w-4 h-4 text-blue-600" />
              </div>
              <span className="max-w-[150px] truncate font-medium text-gray-700">
                {file.name}
              </span>
              <button
                type="button"
                onClick={() => removeFile(index)}
                className="ml-1 p-1 hover:bg-red-100 rounded-lg transition-colors group-hover:text-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};