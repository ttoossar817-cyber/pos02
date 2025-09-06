import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { ArrowLeft, Wrench } from 'lucide-react';

interface PlaceholderPageProps {
  onBack: () => void;
  title: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ onBack, title }) => {
  const { t } = useLanguage();

  return (
    <div className="flex-1 p-6 bg-gray-50 flex flex-col">
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-200 mr-4">
          <ArrowLeft />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center bg-white rounded-lg shadow-sm">
        <Wrench size={64} className="text-gray-300 mb-4" />
        <h2 className="text-2xl font-semibold text-gray-600">{t('pageUnderConstruction')}</h2>
        <p className="text-gray-400 mt-2">Cette section sera bientôt disponible.</p>
      </div>
    </div>
  );
};

export default PlaceholderPage;
