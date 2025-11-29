import { useState, useRef } from 'react';
import { Upload, FileText, X, Clock, Loader2 } from 'lucide-react';

interface PdfUploadZoneProps {
  onFileUpload: (file: File) => void;
  uploadedFile: File | null;
  isUploading: boolean;
}

export function PdfUploadZone({ onFileUpload, uploadedFile, isUploading }: PdfUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadTime, setUploadTime] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const pdfFile = files.find((file) => file.type === 'application/pdf');

    if (pdfFile) {
      onFileUpload(pdfFile);
      setUploadTime(new Date().toLocaleTimeString());
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      onFileUpload(files[0]);
      setUploadTime(new Date().toLocaleTimeString());
    }
  };

  const handleClick = () => {
    if (!isUploading) {
      fileInputRef.current?.click();
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setUploadTime('');
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="flex flex-col">
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf"
        onChange={handleFileInput}
        className="hidden"
        disabled={isUploading}
      />

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`
          relative border-2 border-dashed rounded-xl p-8 
          transition-all duration-300
          ${isUploading ? 'cursor-wait' : 'cursor-pointer'}
          ${
            isDragging
              ? 'border-[#00ff88] bg-[#00ff88]/5 shadow-[0_0_40px_rgba(0,255,136,0.2)] scale-[1.02]'
              : 'border-gray-800 bg-black/40 hover:border-gray-700 hover:bg-black/50 hover:shadow-[0_0_30px_rgba(0,255,136,0.1)]'
          }
        `}
      >
        {!uploadedFile ? (
          <div className="flex flex-col items-center gap-4 text-center">
            <div className={`
              p-4 rounded-xl transition-all duration-300
              ${isDragging ? 'bg-[#00ff88]/10' : 'bg-gray-900/50'}
            `}>
              <Upload className={`w-10 h-10 transition-colors duration-300 ${isDragging ? 'text-[#00ff88]' : 'text-gray-600'}`} />
            </div>
            <div>
              <p className={`transition-colors duration-300 ${isDragging ? 'text-[#00ff88]' : 'text-gray-400'}`}>
                Drop PDF Here
              </p>
              <p className="text-gray-600 text-sm mt-2">
                System will extract and preview document text
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-[#0c0c0c]/80 rounded-lg p-4 border border-gray-900/50">
            <div className="flex items-start gap-4">
              <div className={`
                flex-shrink-0 p-3 rounded-lg transition-all duration-300
                ${isUploading ? 'bg-[#00eaff]/10' : 'bg-[#00ff88]/10'}
              `}>
                {isUploading ? (
                  <Loader2 className="w-8 h-8 text-[#00eaff] animate-spin" />
                ) : (
                  <FileText className="w-8 h-8 text-[#00ff88]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-300 truncate font-mono">{uploadedFile.name}</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                  <span>{formatFileSize(uploadedFile.size)}</span>
                  {uploadTime && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {uploadTime}
                    </span>
                  )}
                </div>
                {isUploading && (
                  <div className="mt-3">
                    <div className="flex items-center gap-2 text-[#00eaff] text-sm">
                      <span className="font-mono">Processing document...</span>
                    </div>
                    <div className="mt-2 h-1 bg-gray-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-[#00eaff] to-[#00ff88] animate-pulse"
                        style={{ width: '100%' }}
                      />
                    </div>
                  </div>
                )}
              </div>
              {!isUploading && (
                <button
                  onClick={handleRemove}
                  className="flex-shrink-0 p-2 hover:bg-red-500/10 rounded-lg transition-colors border border-transparent hover:border-red-500/30"
                >
                  <X className="w-5 h-5 text-red-500" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Subtle glow on drag */}
        {isDragging && (
          <div 
            className="absolute inset-0 rounded-xl pointer-events-none"
            style={{
              boxShadow: 'inset 0 0 60px rgba(0, 255, 136, 0.1)',
            }}
          />
        )}
      </div>
    </div>
  );
}
