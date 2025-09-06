import React, { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Banknote, Plus, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { CaisseEntry } from '../types';
import CaisseModal from './CaisseModal';

const StatCard: React.FC<{ label: string; value: string; icon: React.ElementType; color: string }> = ({ label, value, icon: Icon, color }) => (
    <div className={`bg-white p-4 rounded-lg shadow-sm border-l-4 border-${color}-500 flex items-center space-x-4`}>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-${color}-100 text-${color}-600`}><Icon size={24} /></div>
        <div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

const CaissePage: React.FC = () => {
    const { t, language } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState<'Entrée' | 'Sortie'>('Entrée');
    const entries: CaisseEntry[] = []; // Placeholder data

    const openModal = (type: 'Entrée' | 'Sortie') => {
        setModalType(type);
        setIsModalOpen(true);
    };

    return (
        <div className={`flex-1 p-6 bg-gray-50 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('caisseManagement')}</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <StatCard label={t('currentBalance')} value={`0.00 ${t('currency')}`} icon={Banknote} color="blue" />
                <StatCard label={t('entriesToday')} value={`0.00 ${t('currency')}`} icon={ArrowUpCircle} color="green" />
                <StatCard label={t('exitsToday')} value={`0.00 ${t('currency')}`} icon={ArrowDownCircle} color="red" />
            </div>

            <div className="bg-white rounded-lg shadow-sm">
                <div className="p-4 border-b flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Mouvements de Caisse</h3>
                    <div className="flex space-x-2">
                        <button onClick={() => openModal('Entrée')} className="flex items-center space-x-1 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                            <Plus size={16} /><span>{t('newEntry')}</span>
                        </button>
                         <button onClick={() => openModal('Sortie')} className="flex items-center space-x-1 px-3 py-2 bg-red-500 text-white rounded text-sm hover:bg-red-600">
                            <Plus size={16} /><span>{t('newExit')}</span>
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 font-semibold text-left">{t('date')}</th>
                                <th className="p-3 font-semibold text-left">{t('type')}</th>
                                <th className="p-3 font-semibold text-left">{t('designation')}</th>
                                <th className="p-3 font-semibold text-right">{t('amount')}</th>
                                <th className="p-3 font-semibold text-left">{t('user')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {entries.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-gray-400">
                                        <Banknote size={40} className="mx-auto mb-2" />
                                        {t('noDataAvailable')}
                                    </td>
                                </tr>
                            ) : (
                                entries.map(entry => (
                                    <tr key={entry.id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{entry.date}</td>
                                        <td className={`p-3 font-semibold ${entry.type === 'Entrée' ? 'text-green-600' : 'text-red-600'}`}>{entry.type}</td>
                                        <td className="p-3">{entry.description}</td>
                                        <td className="p-3 text-right">{entry.amount.toFixed(2)} {t('currency')}</td>
                                        <td className="p-3">{entry.user}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <CaisseModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} type={modalType} />
        </div>
    );
};

// Dummy colors for Tailwind
// border-blue-500 bg-blue-100 text-blue-600
// border-green-500 bg-green-100 text-green-600
// border-red-500 bg-red-100 text-red-600

export default CaissePage;
