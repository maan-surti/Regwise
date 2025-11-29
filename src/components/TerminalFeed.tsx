import { useEffect, useRef } from 'react';
import { Terminal } from 'lucide-react';
import { LogMessage } from '../hooks/useWebSocket';

interface TerminalFeedProps {
  messages: LogMessage[];
  isActive: boolean;
  isConnected: boolean;
}

export function TerminalFeed({ messages, isActive, isConnected }: TerminalFeedProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const getMessageColor = (type: LogMessage['type']) => {
    switch (type) {
      case 'success':
        return 'text-[#00ff88]';
      case 'warning':
        return 'text-yellow-400';
      case 'error':
        return 'text-red-400';
      case 'info':
      default:
        return 'text-gray-400';
    }
  };

  const getTagColor = (tag: string) => {
    switch (tag) {
      case 'SYSTEM':
        return 'text-[#00ff88]';
      case 'EVENT':
        return 'text-[#00eaff]';
      case 'PARSER':
        return 'text-purple-400';
      case 'SECURITY':
        return 'text-green-400';
      case 'ERROR':
        return 'text-red-400';
      default:
        return 'text-[#00eaff]';
    }
  };

  return (
    <div className="h-full flex flex-col border border-gray-900/50 bg-black/40 backdrop-blur-sm rounded-xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)]">
      {/* Terminal Header */}
      <div className="px-6 py-4 border-b border-gray-900/50 bg-[#0c0c0c]/90 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Terminal className="w-5 h-5 text-[#00ff88]" />
          <span className="text-[#00ff88] tracking-wider font-mono">
            OPS TERMINAL
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          {isActive ? (
            <>
              <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse shadow-[0_0_10px_rgba(0,255,136,0.8)]" />
              <span className="text-[#00ff88] text-sm font-mono">LIVE</span>
            </>
          ) : isConnected ? (
            <>
              <div className="w-2 h-2 rounded-full bg-yellow-500" />
              <span className="text-yellow-500 text-sm font-mono">READY</span>
            </>
          ) : (
            <>
              <div className="w-2 h-2 rounded-full bg-gray-600" />
              <span className="text-gray-600 text-sm font-mono">OFFLINE</span>
            </>
          )}
        </div>
      </div>

      {/* Terminal Content */}
      <div 
        ref={scrollRef}
        className="flex-1 p-6 overflow-y-auto custom-scrollbar"
        style={{ minHeight: '400px', maxHeight: 'calc(100vh - 450px)' }}
      >
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <Terminal className="w-16 h-16 text-gray-800 mb-4" />
            <p className="text-gray-700 font-mono">
              {isActive ? 'Initializing stream...' : 'Terminal ready. Start stream to begin.'}
            </p>
          </div>
        )}
        
        {messages.map((log) => (
          <div
            key={log.id}
            className="mb-2 fade-in-slide font-mono text-sm"
          >
            <span className="text-gray-600">[{log.timestamp}]</span>{' '}
            <span className={`${getTagColor(log.tag)} font-semibold`}>[{log.tag}]</span>{' '}
            <span className={getMessageColor(log.type)}>{log.message}</span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeInSlide {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .fade-in-slide {
          animation: fadeInSlide 0.4s ease-out forwards;
        }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.3);
          border-radius: 4px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 255, 136, 0.2);
          border-radius: 4px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 255, 136, 0.3);
        }
      `}</style>
    </div>
  );
}
