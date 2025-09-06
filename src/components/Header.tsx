import React from 'react';
import { Calendar, Youtube, Grid, Languages } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const Header: React.FC = () => {
  const { t, language, toggleLanguage } = useLanguage();
  
  return (
    <div className={`bg-white border-b border-gray-200 p-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <div className="flex items-center justify-between">
        <div className={`flex items-center space-x-4 ${language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''}`}>
          <div className="flex space-x-2">
            <div className="w-8 h-6 bg-cyan-400 rounded flex items-center justify-center text-white text-xs font-bold">
              2.1
            </div>
            <div className="w-8 h-6 bg-cyan-600 rounded flex items-center justify-center text-white text-xs font-bold">
              18
            </div>
          </div>
        </div>
        
        <h1 className="text-xl font-bold text-blue-600">{t('companyName')}</h1>
        
        <div className={`flex items-center space-x-4 ${language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''}`}>
          <button
            onClick={toggleLanguage}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            title={language === 'ar' ? 'تغيير إلى الفرنسية' : 'Changer vers l\'arabe'}
          >
            <Languages size={20} className="text-gray-600" />
          </button>
          <span className="text-blue-600 font-semibold">{t('administrator')}</span>
        </div>
      </div>
      
      <div className={`flex items-center justify-between mt-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
        <div className={`flex items-center space-x-4 ${language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''}`}>
          <div className={`flex items-center space-x-2 ${language === 'ar' ? 'space-x-reverse' : ''}`}>
            <span className="text-sm">{t('from')}</span>
            <div className="flex items-center space-x-1 bg-gray-100 p-2 rounded">
              <span className="text-sm">18/07/2025</span>
              <Calendar size={16} className="text-gray-500" />
            </div>
          </div>
          
          <div className={`flex items-center space-x-2 ${language === 'ar' ? 'space-x-reverse' : ''}`}>
            <span className="text-sm">{t('to')}</span>
            <div className="flex items-center space-x-1 bg-gray-100 p-2 rounded">
              <span className="text-sm">18/07/2025</span>
              <Calendar size={16} className="text-gray-500" />
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button className="p-2 bg-orange-400 rounded">
              <div className="w-4 h-4 bg-white rounded"></div>
            </button>
            <button className="p-2 bg-gray-200 rounded">
              <Grid size={16} className="text-gray-600" />
            </button>
            <button className="p-2 bg-red-500 rounded">
              <Youtube size={16} className="text-white" />
            </button>
          </div>
        </div>
        
        <div className={`flex items-center space-x-6 ${language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''}`}>
          <div className="text-sm">
            <span className="text-gray-600">{t('user')} {t('all')}</span>
          </div>
          <div className="text-sm">
            <span className="text-gray-600">{t('product')} {t('all')}</span>
          </div>
          <div className={`flex items-center space-x-2 ${language === 'ar' ? 'space-x-reverse' : ''}`}>
            <div className="w-4 h-4 bg-teal-500 rounded-full"></div>
            <span className="text-sm text-blue-600">{t('added')}</span>
          </div>
          <div className={`flex items-center space-x-2 ${language === 'ar' ? 'space-x-reverse' : ''}`}>
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <span className="text-sm">{t('modification')}</span>
          </div>
          <div className="text-sm">
            <span className="text-gray-600">Qte 0,00</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
