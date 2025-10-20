
import React from 'react';
import { Instance, InstanceState } from '../types';

interface InstanceCardProps {
  instance: Instance;
}

const ServerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`w-8 h-8 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
    <line x1="6" y1="6" x2="6.01" y2="6"></line>
    <line x1="6" y1="18" x2="6.01" y2="18"></line>
  </svg>
);


const InstanceCard: React.FC<InstanceCardProps> = ({ instance }) => {
  const getStatusStyles = () => {
    switch (instance.state) {
      case InstanceState.Running:
        return {
          bgColor: 'bg-green-500/10',
          borderColor: 'border-green-500',
          textColor: 'text-green-400',
          iconColor: 'text-green-400',
          dotColor: 'bg-green-500',
          text: 'Running'
        };
      case InstanceState.Pending:
        return {
          bgColor: 'bg-yellow-500/10',
          borderColor: 'border-yellow-500',
          textColor: 'text-yellow-400',
          iconColor: 'text-yellow-400 animate-pulse',
          dotColor: 'bg-yellow-500 animate-pulse',
          text: 'Pending'
        };
      case InstanceState.Terminating:
        return {
          bgColor: 'bg-red-500/10',
          borderColor: 'border-red-500',
          textColor: 'text-red-400',
          iconColor: 'text-red-400 animate-pulse',
          dotColor: 'bg-red-500',
          text: 'Terminating'
        };
    }
  };

  const styles = getStatusStyles();

  return (
    <div className={`
      p-3 rounded-lg border transition-all duration-300
      flex flex-col items-center justify-center space-y-2
      ${styles.bgColor} ${styles.borderColor}
    `}>
      <ServerIcon className={styles.iconColor} />
      <div className="text-center">
        <p className={`flex items-center gap-2 text-xs font-semibold ${styles.textColor}`}>
          <span className={`w-2 h-2 rounded-full ${styles.dotColor}`}></span>
          {styles.text}
        </p>
        <p className="text-gray-500 text-[10px]">{instance.id}</p>
      </div>
    </div>
  );
};

export default InstanceCard;
