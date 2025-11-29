import { Play, Square, Trash2, RotateCw } from 'lucide-react';

interface ActionControlsProps {
  onStartSimulation: () => void;
  onStopStream: () => void;
  onClearLogs: () => void;
  onRestartStream: () => void;
  isStreamActive: boolean;
  simulationRunning: boolean;
}

export function ActionControls({
  onStartSimulation,
  onStopStream,
  onClearLogs,
  onRestartStream,
  isStreamActive,
  simulationRunning,
}: ActionControlsProps) {
  return (
    <div className="flex flex-wrap gap-4">
      <button
        onClick={isStreamActive ? onStopStream : onRestartStream}
        className={`
          group relative px-6 py-3 rounded-lg font-mono text-sm tracking-wider
          border transition-all duration-300 overflow-hidden
          ${isStreamActive
            ? 'border-red-500/50 text-red-400 hover:bg-red-500/10 hover:border-red-400 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]'
            : 'border-[#00ff88]/50 text-[#00ff88] hover:bg-[#00ff88]/10 hover:border-[#00ff88] hover:shadow-[0_0_20px_rgba(0,255,136,0.3)]'
          }
        `}
      >
        <span className="relative z-10 flex items-center gap-2">
          {isStreamActive ? (
            <>
              <Square className="w-4 h-4" />
              STOP STREAM
            </>
          ) : (
            <>
              <RotateCw className="w-4 h-4" />
              RESTART STREAM
            </>
          )}
        </span>
        
        {/* Animated background on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-5 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </button>

      <button
        onClick={onStartSimulation}
        disabled={simulationRunning}
        className={`
          group relative px-6 py-3 rounded-lg font-mono text-sm tracking-wider
          border transition-all duration-300 overflow-hidden
          ${simulationRunning
            ? 'border-gray-800 text-gray-700 cursor-not-allowed'
            : 'border-[#00eaff]/50 text-[#00eaff] hover:bg-[#00eaff]/10 hover:border-[#00eaff] hover:shadow-[0_0_20px_rgba(0,234,255,0.3)]'
          }
        `}
      >
        <span className="relative z-10 flex items-center gap-2">
          <Play className="w-4 h-4" />
          {simulationRunning ? 'SIMULATION RUNNING' : 'START SIMULATION'}
        </span>
        
        {!simulationRunning && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-5 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        )}
      </button>

      <button
        onClick={onClearLogs}
        className="
          group relative px-6 py-3 rounded-lg font-mono text-sm tracking-wider
          border border-gray-700/50 text-gray-500
          hover:bg-gray-800/30 hover:border-gray-600 hover:text-gray-400
          transition-all duration-300 overflow-hidden
        "
      >
        <span className="relative z-10 flex items-center gap-2">
          <Trash2 className="w-4 h-4" />
          CLEAR LOGS
        </span>
        
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-600 to-transparent opacity-0 group-hover:opacity-5 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </button>
    </div>
  );
}
