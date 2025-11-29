import { useState, useEffect, useRef } from 'react';

export interface LogMessage {
  id: string;
  timestamp: string;
  tag: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export function useWebSocket() {
  const [messages, setMessages] = useState<LogMessage[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Simulated events that would come from WebSocket
  const simulatedEvents = [
    { tag: 'SYSTEM', message: 'STREAM_CONNECTED', type: 'success' as const },
    { tag: 'EVENT', message: 'SIM_EVENT_001 RECEIVED', type: 'info' as const },
    { tag: 'PARSER', message: 'PARSED_DOCUMENT_CHUNK_12', type: 'info' as const },
    { tag: 'NETWORK', message: 'Secure channel established', type: 'success' as const },
    { tag: 'ENGINE', message: 'Neural network module initialized', type: 'info' as const },
    { tag: 'DATA', message: 'Processing data stream buffer', type: 'info' as const },
    { tag: 'EVENT', message: 'SIM_EVENT_002 RECEIVED', type: 'info' as const },
    { tag: 'SECURITY', message: 'Encryption handshake complete', type: 'success' as const },
    { tag: 'MONITOR', message: 'Watching 32 active channels', type: 'info' as const },
    { tag: 'EVENT', message: 'SIM_EVENT_003 RECEIVED', type: 'info' as const },
    { tag: 'PARSER', message: 'PARSED_DOCUMENT_CHUNK_13', type: 'info' as const },
    { tag: 'HEALTH', message: 'System integrity check: 99.8%', type: 'success' as const },
    { tag: 'CACHE', message: 'Memory optimization complete', type: 'info' as const },
    { tag: 'EVENT', message: 'SIM_EVENT_004 RECEIVED', type: 'info' as const },
    { tag: 'PATTERN', message: 'Anomaly detection active', type: 'info' as const },
    { tag: 'BACKUP', message: 'Failover systems on standby', type: 'info' as const },
    { tag: 'EVENT', message: 'SIM_EVENT_005 RECEIVED', type: 'info' as const },
    { tag: 'PARSER', message: 'PARSED_DOCUMENT_CHUNK_14', type: 'info' as const },
    { tag: 'QUANTUM', message: 'Quantum key distribution verified', type: 'success' as const },
    { tag: 'AI', message: 'ML inference pipeline ready', type: 'success' as const },
  ];

  const startStream = () => {
    setIsActive(true);
    setIsConnected(true);

    // Simulate initial connection message
    const initialMessage: LogMessage = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toTimeString().split(' ')[0],
      tag: 'SYSTEM',
      message: 'WebSocket connection established',
      type: 'success',
    };
    setMessages((prev) => [...prev, initialMessage]);

    // Start streaming messages
    let eventIndex = 0;
    intervalRef.current = setInterval(() => {
      const now = new Date();
      const timestamp = now.toTimeString().split(' ')[0];
      const event = simulatedEvents[eventIndex % simulatedEvents.length];

      const newMessage: LogMessage = {
        id: `log-${Date.now()}-${Math.random()}`,
        timestamp,
        tag: event.tag,
        message: event.message,
        type: event.type,
      };

      setMessages((prev) => {
        const updated = [...prev, newMessage];
        // Keep last 150 messages
        return updated.slice(-150);
      });

      eventIndex++;
    }, 1800);
  };

  const stopStream = () => {
    setIsActive(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // Add disconnection message
    const disconnectMessage: LogMessage = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toTimeString().split(' ')[0],
      tag: 'SYSTEM',
      message: 'Stream paused by user',
      type: 'warning',
    };
    setMessages((prev) => [...prev, disconnectMessage]);
  };

  const clearMessages = () => {
    setMessages([]);
    
    // Add clear notification
    if (isActive) {
      const clearMessage: LogMessage = {
        id: `log-${Date.now()}`,
        timestamp: new Date().toTimeString().split(' ')[0],
        tag: 'SYSTEM',
        message: 'Terminal cleared',
        type: 'info',
      };
      setMessages([clearMessage]);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    messages,
    isConnected,
    isActive,
    startStream,
    stopStream,
    clearMessages,
  };
}
