import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import MetricsDashboard from './components/MetricsDashboard';
import AttackSimulator from './components/AttackSimulator';
import InstanceFleet from './components/InstanceFleet';
import LiveLogStream from './components/LiveLogStream';
import CostEstimator from './components/CostEstimator';
import { useMockMetrics } from './hooks/useMockMetrics';

const App: React.FC = () => {
  const [isAttacking, setIsAttacking] = useState(false);
  const { metrics, instances, logs, clearMetrics } = useMockMetrics(isAttacking);

  const handleToggleAttack = useCallback(() => {
    setIsAttacking(prevState => !prevState);
    if (isAttacking) { // If stopping the attack
      clearMetrics();
    }
  }, [isAttacking, clearMetrics]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-mono flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8 space-y-8">
        <AttackSimulator isAttacking={isAttacking} onToggleAttack={handleToggleAttack} />
        
        <div className="bg-gray-800/50 p-4 sm:p-6 rounded-xl border border-gray-700 shadow-2xl shadow-black/20 backdrop-blur-sm">
          <MetricsDashboard metrics={metrics} />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-gray-800/50 p-4 sm:p-6 rounded-xl border border-gray-700 shadow-2xl shadow-black/20 backdrop-blur-sm">
            <InstanceFleet instances={instances} />
          </div>
          <div className="lg:col-span-1 flex flex-col gap-6">
            <CostEstimator instances={instances} />
            <LiveLogStream logs={logs} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;