import React, { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { CreditCard, Plus, Edit, Trash2, Search, DollarSign, Tag } from 'lucide-react';
import { Charge } from '../types';
import ChargeModal from './ChargeModal';

const StatCard: React.FC<{ label: string; value: string; icon: React.ElementType; color: string }> = ({ label, value, icon: Icon, color }) => (
    <div className="bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-${color}-100 text-${color}-600`}><Icon size={24} /></div>
        <div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

const ChargesPage: React.FC = () => {
    const { t, language } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const charges: Charge[] = []; // Placeholder data

    return (
        <div className={`flex-1 p-6 bg-gray-50 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('chargeManagement')}</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <StatCard label={t('totalChargesMonth')} value={`0.00 ${t('currency')}`} icon={DollarSign} color="red" />
                <StatCard label={t('mainCategory')} value="N/A" icon={Tag} color="purple" />
            </div>

            <div className="bg-white rounded-lg shadow-sm">
                <div className="p-4 border-b flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Liste des Charges</h3>
                    <div className="flex space-x-2">
                        <button onClick={() => setIsModalOpen(true)} className="flex items-center space-x-1 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                            <Plus size={16} /><span>{t('newCharge')}</span>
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
                                <th className="p-3 font-semibold text-left">{t('date')}</th>
                                <th className="p-3 font-semibold text-left">{t('category')}</th>
                                <th className="p-3 font-semibold text-left">{t('designation')}</th>
                                <th className="p-3 font-semibold text-right">{t('amount')}</th>
                                <th className="p-3 font-semibold text-center">{t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {charges.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-gray-400">
                                        <CreditCard size={40} className="mx-auto mb-2" />
                                        {t('noDataAvailable')}
                                    </td>
                                </tr>
                            ) : (
                                charges.map(charge => (
                                    <tr key={charge.id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{charge.date}</td>
                                        <td className="p-3">{charge.category}</td>
                                        <td className="p-3">{charge.description}</td>
                                        <td className="p-3 text-right">{charge.amount.toFixed(2)} {t('currency')}</td>
                                        <td className="p-3 text-center">...</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <ChargeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

// Dummy colors for Tailwind
// bg-red-100 text-red-600
// bg-purple-100 text-purple-600

export default ChargesPage;
