import React from 'react';
import { DashboardStats as Stats } from '../types';
import { useLanguage } from '../hooks/useLanguage';

interface DashboardStatsProps {
  stats: Stats;
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ stats }) => {
  const { t, language } = useLanguage();

  const statCards = [
    { 
      label: t('revenue'), 
      value: stats.revenue, 
      bgColor: 'bg-blue-600',
      textColor: 'text-white'
    },
    { 
      label: t('benefits'), 
      value: stats.profit, 
      bgColor: 'bg-green-600',
      textColor: 'text-white'
    },
    { 
      label: t('discountC'), 
      value: stats.discount, 
      bgColor: 'bg-orange-600',
      textColor: 'text-white'
    },
    { 
      label: t('discountF'), 
      value: stats.remiseF, 
      bgColor: 'bg-purple-600',
      textColor: 'text-white'
    },
    { 
      label: t('charges'), 
      value: stats.charges, 
      bgColor: 'bg-red-600',
      textColor: 'text-white'
    },
    { 
      label: t('netBenefits'), 
      value: stats.netProfit, 
      bgColor: 'bg-green-700',
      textColor: 'text-white'
    },
  ];

  return (
    <div className="mt-6 bg-white">
      <div className={`grid grid-cols-6 gap-0 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
        {statCards.map((stat, index) => (
          <div key={index} className={`${stat.bgColor} ${stat.textColor} p-4 text-center`}>
            <div className="text-sm font-medium mb-1">{stat.label}</div>
            <div className="text-lg font-bold">
              {stat.value.toFixed(2)} {t('currency')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardStats;
