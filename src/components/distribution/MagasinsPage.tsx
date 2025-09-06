import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { ArrowLeft, Plus, Edit, Trash2, Store } from 'lucide-react';
import { Magasin } from '../../types';
import MagasinModal from './MagasinModal';

interface MagasinsPageProps {
  onBack: () => void;
}

const MagasinsPage: React.FC<MagasinsPageProps> = ({ onBack }) => {
    const { t, language } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const magasins: Magasin[] = [];

    return (
        <div className={`flex-1 p-6 bg-gray-50 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            <div className="flex items-center mb-6">
                <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-200 mr-4">
                    <ArrowLeft />
                </button>
                <h1 className="text-2xl font-bold text-gray-800">{t('magasinsManagement')}</h1>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm">
                <div className="p-4 border-b flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Liste des Magasins / Dépôts</h3>
                    <div className="flex space-x-2">
                        <button onClick={() => setIsModalOpen(true)} className="flex items-center space-x-1 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                            <Plus size={16} /><span>{t('newMagasin')}</span>
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 font-semibold text-left">{t('code')}</th>
                                <th className="p-3 font-semibold text-left">{t('name')}</th>
                                <th className="p-3 font-semibold text-left">{t('address')}</th>
                                <th className="p-3 font-semibold text-left">{t('responsable')}</th>
                                <th className="p-3 font-semibold text-center">{t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {magasins.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-gray-400">
                                        <Store size={40} className="mx-auto mb-2" />
                                        {t('noDataAvailable')}
                                    </td>
                                </tr>
                            ) : (
                                magasins.map(m => (
                                    <tr key={m.id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{m.code}</td>
                                        <td className="p-3">{m.nom}</td>
                                        <td className="p-3">{m.adresse}</td>
                                        <td className="p-3">{m.responsable}</td>
                                        <td className="p-3 text-center">...</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <MagasinModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

export default MagasinsPage;
