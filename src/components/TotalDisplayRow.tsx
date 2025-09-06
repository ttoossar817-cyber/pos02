import React from 'react';

interface TotalDisplayRowProps {
  label: string;
  subLabel?: string;
  value: number;
  currency: string;
  color: string;
  onClick?: () => void;
}

const TotalDisplayRow: React.FC<TotalDisplayRowProps> = ({ label, subLabel, value, currency, color, onClick }) => {
  const isClickable = !!onClick;

  return (
    <div 
      className={`flex justify-between items-center space-x-4 ${isClickable ? 'cursor-pointer group' : ''}`} 
      onClick={onClick}
    >
      <div className={`${color}`}>
        <span>{label}</span>
        {subLabel && <div className="text-xs -mt-1">{subLabel}</div>}
      </div>
      <span className={`font-digital text-2xl ${color} ${isClickable ? 'group-hover:bg-yellow-100' : ''} px-2 rounded`}>
        {value.toFixed(2)} {currency}
      </span>
    </div>
  );
};

export default TotalDisplayRow;
