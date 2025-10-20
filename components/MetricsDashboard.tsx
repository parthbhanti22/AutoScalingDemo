import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Metrics } from '../types';
import MetricCard from './MetricCard';

interface MetricsDashboardProps {
  metrics: Metrics;
}

const Chart: React.FC<{ data: any[], dataKey: string, stroke: string, name: string, unit: string }> = ({ data, dataKey, stroke, name, unit }) => (
  <ResponsiveContainer width="100%" height={250}>
    <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
      <XAxis dataKey="time" stroke="#A0AEC0" fontSize={12} />
      <YAxis stroke="#A0AEC0" fontSize={12} unit={unit} />
      <Tooltip
        contentStyle={{
          backgroundColor: '#1E1E1E',
          borderColor: '#4A5568',
          color: '#E2E8F0'
        }}
        itemStyle={{ color: '#E2E8F0' }}
        labelStyle={{ color: '#A0AEC0' }}
      />
      <Legend wrapperStyle={{ color: '#A0AEC0' }} />
      <Line type="monotone" dataKey={dataKey} name={name} stroke={stroke} strokeWidth={2} dot={false} isAnimationActive={false} />
    </LineChart>
  </ResponsiveContainer>
);

const MetricsDashboard: React.FC<MetricsDashboardProps> = ({ metrics }) => {
  const latestCpu = metrics.cpu[metrics.cpu.length - 1]?.value ?? 0;
  const latestNetwork = metrics.networkIn[metrics.networkIn.length - 1]?.value ?? 0;
  const latestRequests = metrics.requestCount[metrics.requestCount.length - 1]?.value ?? 0;

  return (
    <div className="space-y-6">
        <div>
            <h2 className="text-xl sm:text-2xl font-bold text-cyan-400">Live AWS Metrics</h2>
            <p className="text-sm text-gray-400">Real-time data from the simulated environment.</p>
        </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <MetricCard title="Avg. CPU Utilization" value={`${latestCpu.toFixed(2)}%`} trend={metrics.cpu.slice(-10)} />
        <MetricCard title="Network In (GB/min)" value={`${latestNetwork.toFixed(2)}`} trend={metrics.networkIn.slice(-10)} />
        <MetricCard title="Requests/sec" value={`${latestRequests.toFixed(0)}`} trend={metrics.requestCount.slice(-10)} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-1 rounded-lg p-4 bg-gray-900/50 border border-gray-700/50">
          <h3 className="text-lg font-semibold text-cyan-300 mb-2">CPU Utilization (%)</h3>
          <Chart data={metrics.cpu} dataKey="value" stroke="#2dd4bf" name="CPU" unit="%" />
        </div>
        <div className="xl:col-span-1 rounded-lg p-4 bg-gray-900/50 border border-gray-700/50">
          <h3 className="text-lg font-semibold text-amber-300 mb-2">Network In (GB/min)</h3>
          <Chart data={metrics.networkIn} dataKey="value" stroke="#facc15" name="Network In" unit="" />
        </div>
        <div className="xl:col-span-1 rounded-lg p-4 bg-gray-900/50 border border-gray-700/50">
          <h3 className="text-lg font-semibold text-rose-400 mb-2">Request Count</h3>
          <Chart data={metrics.requestCount} dataKey="value" stroke="#fb7185" name="Requests" unit="" />
        </div>
      </div>
    </div>
  );
};

export default MetricsDashboard;