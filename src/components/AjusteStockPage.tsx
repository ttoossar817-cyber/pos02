import React, { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Package, Search, Check, X, History } from 'lucide-react';
import { StockAdjustment } from '../types';

const AjusteStockPage: React.FC = () => {
    const { t, language } = useLanguage();
    const [selectedProduct, setSelectedProduct] = useState<{ name: string; currentStock: number } | null>(null);
    const [newQuantity, setNewQuantity] = useState('');
    const [reason, setReason] = useState('');

    // Placeholder data
    const adjustments: StockAdjustment[] = [];

    const handleSearch = () => {
        // In a real app, this would fetch product data
        setSelectedProduct({ name: 'Cable rigide 1.5mm² (100m)', currentStock: 50 });
    };

    const handleValidate = () => {
        if (selectedProduct && newQuantity && reason) {
            alert(`Ajustement pour ${selectedProduct.name} validé ! Nouvelle quantité : ${newQuantity}. Motif : ${reason}`);
            // Here you would save the adjustment and update the history
            setSelectedProduct(null);
            setNewQuantity('');
            setReason('');
        } else {
            alert('Veuillez remplir tous les champs.');
        }
    };

    return (
        <div className={`flex-1 p-6 bg-gray-50 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('stockAdjustment')}</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Adjustment Form */}
                <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">{t('searchProduct')}</label>
                        <div className="flex">
                            <input type="text" className="w-full p-2 border border-gray-300 rounded-l-md focus:ring-blue-500 focus:border-blue-500" placeholder={t('reference') + ' / ' + t('label')} />
                            <button onClick={handleSearch} className="bg-blue-600 text-white px-4 rounded-r-md hover:bg-blue-700">
                                <Search size={20} />
                            </button>
                        </div>
                    </div>

                    {selectedProduct && (
                        <div className="space-y-4 animate-fade-in">
                             <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                <p className="font-semibold text-blue-800">{selectedProduct.name}</p>
                                <p className="text-sm text-gray-600">{t('currentStock')}: <span className="font-bold">{selectedProduct.currentStock}</span></p>
                            </div>
                            <div>
                                <label htmlFor="newQuantity" className="block text-sm font-medium text-gray-700">{t('newQuantity')}</label>
                                <input type="number" id="newQuantity" value={newQuantity} onChange={e => setNewQuantity(e.target.value)} className="mt-1 w-full p-2 border border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label htmlFor="reason" className="block text-sm font-medium text-gray-700">{t('adjustmentReason')}</label>
                                <textarea id="reason" value={reason} onChange={e => setReason(e.target.value)} rows={3} className="mt-1 w-full p-2 border border-gray-300 rounded-md"></textarea>
                            </div>
                            <div className="flex space-x-4">
                                <button onClick={handleValidate} className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                                    <Check size={20} /><span>{t('validate')}</span>
                                </button>
                                <button onClick={() => setSelectedProduct(null)} className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
                                    <X size={20} /><span>{t('cancel')}</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* History Table */}
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm">
                     <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
                        <History size={20} className="mr-2" />
                        {t('adjustmentHistory')}
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="p-3 font-semibold text-left">{t('date')}</th>
                                    <th className="p-3 font-semibold text-left">{t('product')}</th>
                                    <th className="p-3 font-semibold text-right">{t('oldQuantity')}</th>
                                    <th className="p-3 font-semibold text-right">{t('newQuantity')}</th>
                                    <th className="p-3 font-semibold text-left">{t('reason')}</th>
                                    <th className="p-3 font-semibold text-left">{t('user')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {adjustments.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="p-8 text-center text-gray-400">
                                            <Package size={40} className="mx-auto mb-2" />
                                            {t('noDataAvailable')}
                                        </td>
                                    </tr>
                                ) : (
                                    adjustments.map(adj => (
                                        <tr key={adj.id} className="border-b hover:bg-gray-50">
                                            <td className="p-3">{adj.date}</td>
                                            <td className="p-3">{adj.productName}</td>
                                            <td className="p-3 text-right">{adj.oldQty}</td>
                                            <td className="p-3 text-right">{adj.newQty}</td>
                                            <td className="p-3">{adj.reason}</td>
                                            <td className="p-3">{adj.user}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AjusteStockPage;
