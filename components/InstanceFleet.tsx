import React from 'react';
import type { Instance } from '../types';
import InstanceCard from './InstanceCard';

interface InstanceFleetProps {
  instances: Instance[];
}

const InstanceFleet: React.FC<InstanceFleetProps> = ({ instances }) => {
  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-bold text-amber-400 mb-4">EC2 Instance Fleet</h2>
      {instances.length === 0 ? (
        <div className="flex items-center justify-center h-48 bg-gray-900/50 rounded-lg border-2 border-dashed border-gray-700">
          <p className="text-gray-500">No active instances. Start the simulation to scale up.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {instances.map(instance => (
            <InstanceCard key={instance.id} instance={instance} />
          ))}
        </div>
      )}
    </div>
  );
};

export default InstanceFleet;