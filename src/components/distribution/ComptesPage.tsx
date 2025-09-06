import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { ArrowLeft, Plus, Wallet } from 'lucide-react';
import { Compte } from '../../types';
import CompteModal from './CompteModal';

interface ComptesPageProps {
  onBack: () => void;
}

const ComptesPage: React.FC<ComptesPageProps> = ({ onBack }) => {
    const { t, language } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const comptes: Compte[] = [];

    return (
        <div className={`flex-1 p-6 bg-gray-50 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            <div className="flex items-center mb-6">
                <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-200 mr-4">
                    <ArrowLeft />
                </button>
                <h1 className="text-2xl font-bold text-gray-800">{t('comptesManagement')}</h1>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm">
                <div className="p-4 border-b flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Liste des Comptes</h3>
                    <div className="flex space-x-2">
                        <button onClick={() => setIsModalOpen(true)} className="flex items-center space-x-1 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                            <Plus size={16} /><span>{t('newCompte')}</span>
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 font-semibold text-left">{t('code')}</th>
                                <th className="p-3 font-semibold text-left">{t('label')}</th>
                                <th className="p-3 font-semibold text-left">{t('type')}</th>
                                <th className="p-3 font-semibold text-right">{t('balance')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {comptes.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-gray-400">
                                        <Wallet size={40} className="mx-auto mb-2" />
                                        {t('noDataAvailable')}
                                    </td>
                                </tr>
                            ) : (
                                comptes.map(c => (
                                    <tr key={c.id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{c.code}</td>
                                        <td className="p-3">{c.libelle}</td>
                                        <td className="p-3">{c.type}</td>
                                        <td className="p-3 text-right">{c.solde.toFixed(2)} {t('currency')}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <CompteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

export default ComptesPage;
