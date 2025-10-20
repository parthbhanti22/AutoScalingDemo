import React, { useEffect, useRef } from 'react';
import type { LogMessage, LogLevel } from '../types';

interface LiveLogStreamProps {
  logs: LogMessage[];
}

const getLogLevelStyles = (level: LogLevel): string => {
  switch (level) {
    case 'INFO':
      return 'text-blue-400';
    case 'WARN':
      return 'text-yellow-400';
    case 'CRITICAL':
      return 'text-red-500 font-bold';
    case 'AUTOSCALE':
      return 'text-cyan-400';
    default:
      return 'text-gray-400';
  }
};

const LiveLogStream: React.FC<LiveLogStreamProps> = ({ logs }) => {
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="bg-black/50 p-4 rounded-xl border border-gray-700 shadow-2xl shadow-black/20 backdrop-blur-sm h-96 flex flex-col">
      <h2 className="text-xl font-bold text-gray-300 mb-2 flex-shrink-0">Live Event Log</h2>
      <div 
        ref={logContainerRef} 
        className="flex-grow overflow-y-auto pr-2 space-y-1 text-xs"
        style={{ scrollbarWidth: 'thin', scrollbarColor: '#4A5568 #1E1E1E' }}
      >
        {logs.map(log => (
          <div key={log.id} className="flex">
            <span className="text-gray-500 mr-2 flex-shrink-0">{`[${log.timestamp}]`}</span>
            <span className={`${getLogLevelStyles(log.level)} mr-2 font-semibold flex-shrink-0`}>{`[${log.level}]`}</span>
            <p className="text-gray-300 break-words">{log.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveLogStream;
