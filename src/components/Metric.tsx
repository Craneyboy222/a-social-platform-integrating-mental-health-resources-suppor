import React from 'react';

interface MetricProps {
  label: string;
  value: number;
  change: number;
}

const Metric: React.FC<MetricProps> = ({ label, value, change }) => {
  const isPositive = change >= 0;
  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <div className="text-sm font-medium text-gray-500">{label}</div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className={`text-sm ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
        {isPositive ? '+' : ''}{change}%
      </div>
    </div>
  );
};

export default Metric;
