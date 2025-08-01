import React from 'react';

interface StatsBoxProps {
  value: string | number;
  label: string;
}

const StatsBox: React.FC<StatsBoxProps> = ({ value, label }) => {
  return (
    <div className="bg-gray-100 p-3 rounded-lg text-center">
      <p className="text-2xl font-bold text-gray-800">{value}</p>
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  );
};

export default StatsBox;