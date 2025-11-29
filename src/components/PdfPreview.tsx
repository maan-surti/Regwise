import { FileText, Clock, FileCheck } from 'lucide-react';

interface PdfPreviewProps {
  extractedText: string;
  fileName?: string;
  metadata?: {
    pages?: number;
    uploadTime?: string;
  } | null;
  isProcessing: boolean;
}

export function PdfPreview({ extractedText, fileName, metadata, isProcessing }: PdfPreviewProps) {
  return (
    <div className="flex-1 flex flex-col border border-gray-900/50 bg-black/40 backdrop-blur-sm rounded-xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)]">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-900/50 bg-[#0c0c0c]/90 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-[#00eaff]" />
          <span className="text-[#00eaff] tracking-wider font-mono">
            DOCUMENT EXTRACTION
          </span>
        </div>
        
        {extractedText && !isProcessing && (
          <div className="flex items-center gap-2 text-[#00ff88] text-sm">
            <FileCheck className="w-4 h-4" />
            <span className="font-mono">COMPLETE</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar" style={{ minHeight: '300px' }}>
        {isProcessing ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-12">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-gray-800 border-t-[#00eaff] rounded-full animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <FileText className="w-8 h-8 text-[#00eaff]" />
              </div>
            </div>
            <p className="text-[#00eaff] font-mono mt-6 animate-pulse">
              Processing document...
            </p>
            <p className="text-gray-600 text-sm mt-2">
              Extracting text and analyzing content
            </p>
          </div>
        ) : !extractedText ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-12">
            <div className="p-6 rounded-2xl bg-gray-900/30 mb-6">
              <FileText className="w-16 h-16 text-gray-700" />
            </div>
            <p className="text-gray-600 font-mono">
              No document uploaded
            </p>
            <p className="text-gray-800 text-sm mt-2">
              Upload a PDF to view extracted content
            </p>
          </div>
        ) : (
          <div className="p-6">
            {/* Metadata Section */}
            {fileName && (
              <div className="mb-6 pb-6 border-b border-gray-900/30">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-600 text-xs uppercase tracking-wider mb-2 font-mono">
                      Document Name:
                    </p>
                    <p className="text-gray-400 font-mono break-all text-sm">{fileName}</p>
                  </div>
                  
                  {metadata?.pages && (
                    <div>
                      <p className="text-gray-600 text-xs uppercase tracking-wider mb-2 font-mono">
                        Estimated Pages:
                      </p>
                      <p className="text-gray-400 font-mono text-sm">{metadata.pages} pages</p>
                    </div>
                  )}
                  
                  {metadata?.uploadTime && (
                    <div>
                      <p className="text-gray-600 text-xs uppercase tracking-wider mb-2 font-mono">
                        Processed At:
                      </p>
                      <p className="text-gray-400 font-mono text-sm flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        {metadata.uploadTime}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Extracted Text Content */}
            <div>
              <p className="text-gray-600 text-xs uppercase tracking-wider mb-4 font-mono">
                Extracted Content:
              </p>
              <div className="text-gray-400 leading-relaxed whitespace-pre-wrap font-mono text-sm bg-black/30 rounded-lg p-4 border border-gray-900/30">
                {extractedText}
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.3);
          border-radius: 4px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 234, 255, 0.2);
          border-radius: 4px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 234, 255, 0.3);
        }
      `}</style>
    </div>
  );
}
