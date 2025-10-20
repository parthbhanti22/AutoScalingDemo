
import React from 'react';

interface AttackSimulatorProps {
  isAttacking: boolean;
  onToggleAttack: () => void;
}

const AttackSimulator: React.FC<AttackSimulatorProps> = ({ isAttacking, onToggleAttack }) => {
  const buttonClasses = `
    relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold
    text-white transition-all duration-300 rounded-md
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900
    w-full sm:w-auto overflow-hidden group
    ${isAttacking 
      ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500' 
      : 'bg-green-600 hover:bg-green-700 focus:ring-green-500'
    }
  `;

  return (
    <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 shadow-2xl shadow-black/20 backdrop-blur-sm flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="text-center sm:text-left">
        <h2 className="text-2xl font-bold">Attack Control Panel</h2>
        <p className="text-gray-400 mt-1">
          {isAttacking 
            ? 'Simulating high traffic load on the servers.' 
            : 'System nominal. Ready to simulate traffic.'
          }
        </p>
      </div>
      <button onClick={onToggleAttack} className={buttonClasses}>
        <span className={`absolute bottom-0 left-0 w-full h-1/2 transition-all duration-300 ${isAttacking ? 'bg-red-700 group-hover:h-full' : 'bg-green-700 group-hover:h-full'}`}></span>
        <span className="relative">
          {isAttacking ? 'Stop Simulation' : 'Start DDoS Simulation'}
        </span>
      </button>
    </div>
  );
};

export default AttackSimulator;
