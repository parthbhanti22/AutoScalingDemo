
import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import type { MetricPoint } from '../types';

interface MetricCardProps {
  title: string;
  value: string;
  trend: MetricPoint[];
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, trend }) => {
  const isUp = (trend[trend.length - 1]?.value || 0) > (trend[trend.length - 2]?.value || 0);
  const color = trend.length < 2 ? 'gray' : isUp ? '#f87171' : '#4ade80';

  return (
    <div className="bg-gray-900/50 border border-gray-700/50 rounded-lg p-4 flex justify-between items-center">
      <div>
        <h4 className="text-gray-400 text-sm">{title}</h4>
        <p className="text-2xl sm:text-3xl font-bold text-white">{value}</p>
      </div>
      <div className="w-24 h-12">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trend}>
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MetricCard;
