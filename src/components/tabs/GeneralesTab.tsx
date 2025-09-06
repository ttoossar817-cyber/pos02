import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Settings } from 'lucide-react';

const GeneralesTab: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="p-4 animate-fade-in">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">{t('general')}</h3>
            </div>
            <div className="p-8 text-center text-gray-400 border-2 border-dashed rounded-lg">
                <Settings size={40} className="mx-auto mb-2" />
                <p>{t('general')} - {t('pageUnderConstruction')}</p>
            </div>
        </div>
    );
};

export default GeneralesTab;
