import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Plus, ShoppingCart } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import AchatModal from '../AchatModal';

const AchatTab: React.FC = () => {
    const { t } = useLanguage();
    const { purchases } = useAppContext();
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <div className="p-4 animate-fade-in">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">{t('purchase')}</h3>
                    <button onClick={() => setIsModalOpen(true)} className="flex items-center space-x-1 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                        <Plus size={16} /><span>{t('newPurchase')}</span>
                    </button>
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
                            </tr>
                        </thead>
                        <tbody>
                            {purchases.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-gray-400">
                                        <ShoppingCart size={40} className="mx-auto mb-2" />
                                        {t('noDataAvailable')}
                                    </td>
                                </tr>
                            ) : (
                                purchases.map(p => (
                                    <tr key={p.id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{p.invoiceNumber}</td>
                                        <td className="p-3">{p.date}</td>
                                        <td className="p-3">{p.supplier}</td>
                                        <td className="p-3 text-right">{p.totalAmount.toFixed(2)} {t('currency')}</td>
                                        <td className="p-3 text-center">
                                            <span className={`px-2 py-1 text-xs rounded-full ${
                                                p.status === 'Payée' ? 'bg-green-200 text-green-800' :
                                                p.status === 'Partiellement Payée' ? 'bg-yellow-200 text-yellow-800' :
                                                'bg-red-200 text-red-800'
                                            }`}>{p.status}</span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <AchatModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
};

export default AchatTab;
