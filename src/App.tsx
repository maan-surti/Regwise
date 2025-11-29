import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TerminalFeed } from './components/TerminalFeed';
import { PdfUploadZone } from './components/PdfUploadZone';
import { StatusIndicator } from './components/StatusIndicator';
import { PdfPreview } from './components/PdfPreview';
import { ActionControls } from './components/ActionControls';
import { useWebSocket } from './hooks/useWebSocket';
import { uploadPdf } from './services/api';

export default function App() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState<string>('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMetadata, setUploadMetadata] = useState<{
    pages?: number;
    uploadTime?: string;
  } | null>(null);
  const [simulationRunning, setSimulationRunning] = useState(false);

  // WebSocket integration
  const { messages, isConnected, isActive, startStream, stopStream, clearMessages } = useWebSocket();

  const handleFileUpload = async (file: File) => {
    setUploadedFile(file);
    setIsUploading(true);
    setExtractedText('');

    try {
      // Call the API to upload and process PDF
      const response = await uploadPdf(file);
      
      if (response.success) {
        setExtractedText(response.extractedText);
        setUploadMetadata({
          pages: response.metadata.pages,
          uploadTime: new Date(response.metadata.uploadTime).toLocaleTimeString(),
        });
      }
    } catch (error) {
      console.error('Upload failed:', error);
      setExtractedText('Error: Failed to process document. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleStartSimulation = () => {
    setSimulationRunning(true);
    if (!isActive) {
      startStream();
    }
  };

  const handleStopStream = () => {
    stopStream();
    setSimulationRunning(false);
  };

  const handleClearLogs = () => {
    clearMessages();
  };

  const handleRestartStream = () => {
    startStream();
  };

  const getDocumentEngineStatus = () => {
    if (isUploading) return 'processing';
    if (uploadedFile && extractedText) return 'ready';
    return 'idle';
  };

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-gray-100 font-sans relative overflow-hidden">
      {/* Grid pattern overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02]">
        <div 
          className="w-full h-full" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 136, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 136, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Scanline effect */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#00ff88_2px,#00ff88_4px)]" />
      
      <div className="relative z-10 flex min-h-screen">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col ml-0 lg:ml-20">
          {/* Header */}
          <header className="border-b border-gray-900/50 bg-[#0c0c0c]/95 backdrop-blur-xl">
            <div className="px-8 py-6">
              <h1 className="text-[#00ff88] tracking-wide flex items-center gap-3">
                <span className="text-2xl">◈</span>
                <span className="font-mono">CYBER OPERATIONS DASHBOARD</span>
              </h1>
              <p className="text-gray-600 text-sm mt-2 tracking-wide">
                Simulation & Visualization Interface — Educational Purposes Only
              </p>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-8">
            {/* Status Indicators Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <StatusIndicator 
                label="WebSocket" 
                status={isConnected ? "connected" : "disconnected"} 
              />
              <StatusIndicator 
                label="Document Engine" 
                status={getDocumentEngineStatus()} 
              />
              <StatusIndicator 
                label="Data Stream" 
                status={isActive ? "active" : "idle"} 
              />
            </div>

            {/* Action Controls */}
            <ActionControls
              onStartSimulation={handleStartSimulation}
              onStopStream={handleStopStream}
              onClearLogs={handleClearLogs}
              onRestartStream={handleRestartStream}
              isStreamActive={isActive}
              simulationRunning={simulationRunning}
            />

            {/* Main Grid Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">
              {/* Left Column - Terminal Feed */}
              <div className="flex flex-col">
                <TerminalFeed 
                  messages={messages}
                  isActive={isActive}
                  isConnected={isConnected}
                />
              </div>

              {/* Right Column - Document Panel */}
              <div className="flex flex-col gap-6">
                {/* PDF Upload Zone */}
                <PdfUploadZone 
                  onFileUpload={handleFileUpload}
                  uploadedFile={uploadedFile}
                  isUploading={isUploading}
                />

                {/* PDF Preview */}
                <PdfPreview 
                  extractedText={extractedText}
                  fileName={uploadedFile?.name}
                  metadata={uploadMetadata}
                  isProcessing={isUploading}
                />
              </div>
            </div>
          </main>

          {/* Footer */}
          <footer className="border-t border-gray-900/50 bg-[#0c0c0c]/95 backdrop-blur-xl">
            <div className="px-8 py-4 text-center">
              <p className="text-gray-700 text-xs font-mono tracking-wider">
                Demo Simulation Interface — No Real System Access — All Data is Fictional
              </p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
