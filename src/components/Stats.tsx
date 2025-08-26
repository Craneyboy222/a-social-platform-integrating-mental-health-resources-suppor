import React from 'react';

interface StatsProps {
  title: string;
  value: number | string;
}

const Stats: React.FC<StatsProps> = ({ title, value }) => {
  return (
    <div className="shadow rounded-lg overflow-hidden">
      <div className="px-4 py-5 bg-white sm:p-6">
        <dt className="text-sm font-medium text-gray-500 truncate">
          {title}
        </dt>
        <dd className="mt-1 text-3xl font-semibold text-gray-900">
          {value}
        </dd>
      </div>
    </div>
  );
};

export default Stats;
