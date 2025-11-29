interface StatusIndicatorProps {
  label: string;
  status: 'connected' | 'active' | 'ready' | 'processing' | 'disconnected' | 'idle' | 'waiting';
}

export function StatusIndicator({ label, status }: StatusIndicatorProps) {
  const getStatusConfig = () => {
    switch (status) {
      case 'connected':
        return {
          color: '#00ff88',
          bg: 'bg-[#00ff88]',
          text: 'text-[#00ff88]',
          shadow: 'shadow-[0_0_15px_rgba(0,255,136,0.5)]',
          ringColor: 'ring-[#00ff88]/20',
          label: 'CONNECTED',
          animate: true,
        };
      case 'active':
        return {
          color: '#00ff88',
          bg: 'bg-[#00ff88]',
          text: 'text-[#00ff88]',
          shadow: 'shadow-[0_0_15px_rgba(0,255,136,0.5)]',
          ringColor: 'ring-[#00ff88]/20',
          label: 'ACTIVE',
          animate: true,
        };
      case 'ready':
        return {
          color: '#00eaff',
          bg: 'bg-[#00eaff]',
          text: 'text-[#00eaff]',
          shadow: 'shadow-[0_0_15px_rgba(0,234,255,0.5)]',
          ringColor: 'ring-[#00eaff]/20',
          label: 'READY',
          animate: false,
        };
      case 'processing':
        return {
          color: '#00eaff',
          bg: 'bg-[#00eaff]',
          text: 'text-[#00eaff]',
          shadow: 'shadow-[0_0_15px_rgba(0,234,255,0.5)]',
          ringColor: 'ring-[#00eaff]/20',
          label: 'PROCESSING',
          animate: true,
        };
      case 'idle':
        return {
          color: '#fbbf24',
          bg: 'bg-yellow-500',
          text: 'text-yellow-400',
          shadow: 'shadow-[0_0_15px_rgba(251,191,36,0.5)]',
          ringColor: 'ring-yellow-500/20',
          label: 'IDLE',
          animate: false,
        };
      case 'waiting':
        return {
          color: '#fbbf24',
          bg: 'bg-yellow-500',
          text: 'text-yellow-400',
          shadow: 'shadow-[0_0_15px_rgba(251,191,36,0.5)]',
          ringColor: 'ring-yellow-500/20',
          label: 'WAITING',
          animate: true,
        };
      case 'disconnected':
        return {
          color: '#ef4444',
          bg: 'bg-red-500',
          text: 'text-red-400',
          shadow: 'shadow-[0_0_15px_rgba(239,68,68,0.5)]',
          ringColor: 'ring-red-500/20',
          label: 'OFFLINE',
          animate: false,
        };
      default:
        return {
          color: '#6b7280',
          bg: 'bg-gray-500',
          text: 'text-gray-400',
          shadow: '',
          ringColor: 'ring-gray-500/20',
          label: 'UNKNOWN',
          animate: false,
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="relative border border-gray-900/50 bg-black/40 backdrop-blur-sm rounded-xl p-5 overflow-hidden group hover:border-gray-800 transition-all duration-300">
      {/* Subtle gradient overlay */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at top right, ${config.color}08, transparent 70%)`,
        }}
      />
      
      <div className="relative z-10">
        {/* Label */}
        <div className="text-gray-600 text-xs uppercase tracking-wider mb-3 font-mono">
          {label}
        </div>
        
        {/* Status row */}
        <div className="flex items-center gap-3">
          {/* LED Indicator */}
          <div className="relative flex items-center justify-center">
            <div 
              className={`w-3 h-3 rounded-full ${config.bg} ${config.shadow} ${config.animate ? 'animate-pulse' : ''}`}
            />
            {config.animate && (
              <div 
                className={`absolute w-3 h-3 rounded-full ${config.bg} opacity-30 animate-ping`}
              />
            )}
          </div>
          
          {/* Status Text */}
          <div className={`${config.text} font-mono tracking-wide`}>
            {config.label}
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-[1px]"
        style={{
          background: `linear-gradient(90deg, transparent, ${config.color}40, transparent)`,
        }}
      />
    </div>
  );
}
