import React from 'react';
import { MonitorSmartphone } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

interface POSButtonProps {
  onClick: () => void;
}

const POSButton: React.FC<POSButtonProps> = ({ onClick }) => {
  const { t } = useLanguage();

  return (
    <button
      onClick={onClick}
      className="fixed top-4 right-4 z-40 flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-transform transform hover:scale-110"
      title={t('pos')}
    >
      <MonitorSmartphone size={28} />
    </button>
  );
};

export default POSButton;
