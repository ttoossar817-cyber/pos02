import React, { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Settings, User, Building, Printer, Database } from 'lucide-react';
import ParametresGeneral from './parametres/ParametresGeneral';
import ParametresSociete from './parametres/ParametresSociete';
import ParametresUtilisateurs from './parametres/ParametresUtilisateurs';
import ParametresImpression from './parametres/ParametresImpression';
import ParametresSauvegarde from './parametres/ParametresSauvegarde';

const ParametresPage: React.FC = () => {
    const { t, language } = useLanguage();
    const [activeTab, setActiveTab] = useState('general');

    const tabs = [
        { id: 'general', label: t('general'), icon: Settings },
        { id: 'utilisateurs', label: t('users'), icon: User },
        { id: 'societe', label: t('company'), icon: Building },
        { id: 'impression', label: t('impression'), icon: Printer },
        { id: 'sauvegarde', label: t('backup'), icon: Database },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'general': return <ParametresGeneral />;
            case 'societe': return <ParametresSociete />;
            case 'utilisateurs': return <ParametresUtilisateurs />;
            case 'impression': return <ParametresImpression />;
            case 'sauvegarde': return <ParametresSauvegarde />;
            default: return <ParametresGeneral />;
        }
    };

    return (
        <div className={`flex-1 p-6 bg-gray-50 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('parametres')}</h1>
            <div className="flex flex-col md:flex-row gap-6">
                <aside className="md:w-1/4">
                    <nav className="space-y-1">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center p-3 rounded-lg text-sm font-medium transition-colors ${
                                    activeTab === tab.id
                                        ? 'bg-blue-600 text-white'
                                        : 'text-gray-600 hover:bg-gray-200'
                                } ${language === 'ar' ? 'flex-row-reverse' : ''}`}
                            >
                                <tab.icon size={20} className={language === 'ar' ? 'ml-3' : 'mr-3'} />
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </nav>
                </aside>
                <main className="flex-1 bg-white p-6 rounded-lg shadow-sm">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default ParametresPage;
