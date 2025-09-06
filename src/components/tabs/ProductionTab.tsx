import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Plus, Factory } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import ProductionOrderModal from '../ProductionOrderModal';

const ProductionTab: React.FC = () => {
    const { t } = useLanguage();
    const { productionOrders } = useAppContext();
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <div className="p-4 animate-fade-in">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">{t('production')}</h3>
                    <button onClick={() => setIsModalOpen(true)} className="flex items-center space-x-1 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                        <Plus size={16} /><span>{t('newOrder')}</span>
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 font-semibold text-left">{t('number')}</th>
                                <th className="p-3 font-semibold text-left">{t('date')}</th>
                                <th className="p-3 font-semibold text-left">{t('product')}</th>
                                <th className="p-3 font-semibold text-right">{t('quantity')}</th>
                                <th className="p-3 font-semibold text-center">{t('status')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {productionOrders.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-gray-400">
                                        <Factory size={40} className="mx-auto mb-2" />
                                        {t('noDataAvailable')}
                                    </td>
                                </tr>
                            ) : (
                                productionOrders.map((order, index) => (
                                    <tr key={index} className="border-b hover:bg-gray-50">
                                        <td className="p-3">OF-{index + 1}</td>
                                        <td className="p-3">{order.startDate}</td>
                                        <td className="p-3">{order.product}</td>
                                        <td className="p-3 text-right">{order.quantity}</td>
                                        <td className="p-3 text-center">En cours</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <ProductionOrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
};

export default ProductionTab;
