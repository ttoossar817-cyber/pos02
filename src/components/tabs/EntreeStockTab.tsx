import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Plus, ArrowDownCircle } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import StockMovementModal from './modals/StockMovementModal';

const EntreeStockTab: React.FC = () => {
    const { t } = useLanguage();
    const { stockMovements } = useAppContext();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const entrees = stockMovements.filter(m => m.newQty > m.oldQty);

    return (
        <>
            <div className="p-4 animate-fade-in">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">{t('stockIn')}</h3>
                    <button onClick={() => setIsModalOpen(true)} className="flex items-center space-x-1 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                        <Plus size={16} /><span>{t('add')}</span>
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 font-semibold text-left">{t('date')}</th>
                                <th className="p-3 font-semibold text-left">{t('product')}</th>
                                <th className="p-3 font-semibold text-right">{t('quantity')}</th>
                                <th className="p-3 font-semibold text-left">{t('reason')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {entrees.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-gray-400">
                                        <ArrowDownCircle size={40} className="mx-auto mb-2" />
                                        {t('noDataAvailable')}
                                    </td>
                                </tr>
                            ) : (
                                entrees.map(m => (
                                    <tr key={m.id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{m.date}</td>
                                        <td className="p-3">{m.productName}</td>
                                        <td className="p-3 text-right text-green-600">+{m.newQty - m.oldQty}</td>
                                        <td className="p-3">{m.reason}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            {isModalOpen && <StockMovementModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} type="Entrée" />}
        </>
    );
};

export default EntreeStockTab;
