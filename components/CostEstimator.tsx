import React from 'react';
import type { Instance } from '../types';
import { InstanceState } from '../types';

interface CostEstimatorProps {
  instances: Instance[];
}

const CostEstimator: React.FC<CostEstimatorProps> = ({ instances }) => {
  const runningInstances = instances.filter(i => i.state === InstanceState.Running).length;
  const pendingInstances = instances.filter(i => i.state === InstanceState.Pending).length;

  // Mock cost per instance per hour in USD
  const HOURLY_COST_PER_INSTANCE = 0.05;

  const hourlyCost = (runningInstances + pendingInstances) * HOURLY_COST_PER_INSTANCE;
  const dailyCost = hourlyCost * 24;

  const DollarSignIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM6.75 7.25a.75.75 0 000 1.5h.585a1.85 1.85 0 011.85 1.85v.23C9.185 11.82 8.18 12.5 7 12.5a.75.75 0 000 1.5c1.51 0 2.665-.91 2.925-2.213A3.35 3.35 0 0012 9.65V9.5a1.85 1.85 0 00-1.85-1.85H9.25a.75.75 0 000-1.5h.335A1.85 1.85 0 0111.435 8H12a.75.75 0 000-1.5c-1.51 0-2.665.91-2.925 2.213A3.35 3.35 0 007 10.35V10.5a1.85 1.85 0 01-1.85 1.85H4.75a.75.75 0 000 1.5h.585a.35.35 0 00.35-.35v-.23C5.815 12.18 6.82 11.5 8 11.5a.75.75 0 000-1.5c-1.18 0-2.185.68-2.335 1.637A3.35 3.35 0 008 13.5v.15a1.85 1.85 0 011.85 1.85h.935a.75.75 0 000-1.5H10a.35.35 0 00-.35.35v.15c0 .82.68 1.5 1.5 1.5a.75.75 0 000-1.5c-.18 0-.335-.15-.335-.35v-.15A1.85 1.85 0 009.135 10H8a.75.75 0 000 1.5c1.18 0 2.185-.68 2.335-1.637A3.35 3.35 0 008 6.5V6.35A1.85 1.85 0 016.15 4.5h-.935a.75.75 0 000 1.5H6a.35.35 0 00.35-.35V5.5c0-.82-.68-1.5-1.5-1.5a.75.75 0 000 1.5c.18 0 .335.15.335.35v.15z" />
    </svg>
  );

  return (
    <div className="bg-gray-800/50 p-4 sm:p-6 rounded-xl border border-gray-700 shadow-2xl shadow-black/20 backdrop-blur-sm">
      <h2 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
        <DollarSignIcon className="w-6 h-6" />
        Cost Analysis
      </h2>
      <div className="space-y-3">
        <div className="flex justify-between items-baseline">
          <span className="text-gray-400">Active Instances:</span>
          <span className="text-2xl font-bold text-white">{runningInstances + pendingInstances}</span>
        </div>
        <div className="flex justify-between items-baseline">
          <span className="text-gray-400">Est. Hourly Cost:</span>
          <span className="text-2xl font-bold text-white">${hourlyCost.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-baseline">
          <span className="text-gray-400">Est. Daily Cost:</span>
          <span className="text-2xl font-bold text-white">${dailyCost.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default CostEstimator;
