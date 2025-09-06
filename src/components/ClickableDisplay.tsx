import React from 'react';

interface ClickableDisplayProps {
  label: string;
  value: number;
  currency: string;
  onClick: () => void;
}

const ClickableDisplay: React.FC<ClickableDisplayProps> = ({ label, value, currency, onClick }) => {
  return (
    <div className="flex justify-between items-center space-x-4 cursor-pointer group" onClick={onClick}>
      <span>{label}</span>
      <span className="font-digital text-black text-2xl group-hover:bg-yellow-100 px-2 rounded">
        {value.toFixed(2)} {currency}
      </span>
    </div>
  );
};

export default ClickableDisplay;
