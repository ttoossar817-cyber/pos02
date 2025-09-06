import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { ArrowLeft, Plus, Edit, Trash2, Undo2, DollarSign } from 'lucide-react';
import { RetourAchat } from '../../types';
import RetourAchatModal from './RetourAchatModal';

const StatCard: React.FC<{ label: string; value: string; icon: React.ElementType; color: string }> = ({ label, value, icon: Icon, color }) => (
    <div className="bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-${color}-100 text-${color}-600`}><Icon size={24} /></div>
        <div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

interface RetourAchatPageProps {
  onBack: () => void;
}

const RetourAchatPage: React.FC<RetourAchatPageProps> = ({ onBack }) => {
    const { t, language } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const retours: RetourAchat[] = [];

    return (
        <div className={`flex-1 p-6 bg-gray-50 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            <div className="flex items-center mb-6">
                <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-200 mr-4">
                    <ArrowLeft />
                </button>
                <h1 className="text-2xl font-bold text-gray-800">{t('retourAchatManagement')}</h1>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <StatCard label={t('total')} value={String(retours.length)} icon={Undo2} color="orange" />
                <StatCard label={t('totalValue')} value={`0.00 ${t('currency')}`} icon={DollarSign} color="red" />
            </div>

            <div className="bg-white rounded-lg shadow-sm">
                <div className="p-4 border-b flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Liste des Retours Fournisseurs</h3>
                    <div className="flex space-x-2">
                        <button onClick={() => setIsModalOpen(true)} className="flex items-center space-x-1 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                            <Plus size={16} /><span>{t('newRetourAchat')}</span>
                        </button>
                        <button className="flex items-center space-x-1 px-3 py-2 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 disabled:bg-gray-400" disabled>
                            <Edit size={16} /><span>{t('modify')}</span>
                        </button>
                        <button className="flex items-center space-x-1 px-3 py-2 bg-red-500 text-white rounded text-sm hover:bg-red-600 disabled:bg-gray-400" disabled>
                            <Trash2 size={16} /><span>{t('delete')}</span>
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 font-semibold text-left">{t('number')}</th>
                                <th className="p-3 font-semibold text-left">{t('date')}</th>
                                <th className="p-3 font-semibold text-left">{t('supplier')}</th>
                                <th className="p-3 font-semibold text-right">{t('amount')}</th>
                                <th className="p-3 font-semibold text-center">{t('status')}</th>
                                <th className="p-3 font-semibold text-center">{t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {retours.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="p-8 text-center text-gray-400">
                                        <Undo2 size={40} className="mx-auto mb-2" />
                                        {t('noDataAvailable')}
                                    </td>
                                </tr>
                            ) : (
                                retours.map(r => (
                                    <tr key={r.id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{r.numero}</td>
                                        <td className="p-3">{r.date}</td>
                                        <td className="p-3">{r.fournisseur}</td>
                                        <td className="p-3 text-right">{r.montant.toFixed(2)} {t('currency')}</td>
                                        <td className="p-3 text-center">
                                            <span className={`px-2 py-1 text-xs rounded-full ${
                                                r.statut === 'Validé' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'
                                            }`}>{r.statut}</span>
                                        </td>
                                        <td className="p-3 text-center">...</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <RetourAchatModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

export default RetourAchatPage;
