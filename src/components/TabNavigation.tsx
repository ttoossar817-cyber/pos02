import React from 'react';
import { useLanguage } from '../hooks/useLanguage';

interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onTabChange }) => {
  const { t, language } = useLanguage();
  
  const tabs = [
    { id: 'vente', label: t('sale') },
    { id: 'retourVente', label: t('returnSale') },
    { id: 'sortieStock', label: t('stockOut') },
    { id: 'achat', label: t('purchase') },
    { id: 'retourAchat', label: t('returnPurchase') },
    { id: 'entreeStock', label: t('stockIn') },
    { id: 'production', label: t('production') },
    { id: 'generales', label: t('general') },
  ];

  return (
    <div className={`border-b border-gray-200 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <div className={`flex space-x-0 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600 bg-blue-50'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TabNavigation;
