import React, { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { ShoppingCart, DollarSign, Users, Plus, Edit, Trash2, Printer, Search, Filter } from 'lucide-react';
import { PurchaseInvoice } from '../types';
import AchatModal from './AchatModal';

const StatCard: React.FC<{ label: string; value: string; icon: React.ElementType; color: string; }> = ({ label, value, icon: Icon, color }) => (
    <div className="bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-${color}-100 text-${color}-600`}>
            <Icon size={24} />
        </div>
        <div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

const AchatPage: React.FC = () => {
    const { t, language } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    // Placeholder data
    const invoices: PurchaseInvoice[] = [];

    return (
        <div className={`flex-1 p-6 bg-gray-50 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('purchaseManagement')}</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                <StatCard label={t('totalPurchases')} value={`0.00 ${t('currency')}`} icon={ShoppingCart} color="blue" />
                <StatCard label={t('pendingSuppliers')} value="0" icon={Users} color="orange" />
                <StatCard label={t('benefits')} value={`0.00 ${t('currency')}`} icon={DollarSign} color="green" />
            </div>

            <div className="bg-white rounded-lg shadow-sm">
                <div className="p-4 border-b flex justify-between items-center">
                    <h3 className="text-lg font-semibold">{t('purchaseInvoices')}</h3>
                    <div className="flex space-x-2">
                        <button onClick={() => setIsModalOpen(true)} className="flex items-center space-x-1 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                            <Plus size={16} /><span>{t('newPurchase')}</span>
                        </button>
                        <button className="flex items-center space-x-1 px-3 py-2 bg-blue-500 text-white rounded text-sm hover:bg-blue-600">
                            <Edit size={16} /><span>{t('modify')}</span>
                        </button>
                        <button className="flex items-center space-x-1 px-3 py-2 bg-red-500 text-white rounded text-sm hover:bg-red-600">
                            <Trash2 size={16} /><span>{t('delete')}</span>
                        </button>
                         <button className="flex items-center space-x-1 px-3 py-2 bg-gray-600 text-white rounded text-sm hover:bg-gray-700">
                            <Printer size={16} /><span>{t('print')}</span>
                        </button>
                    </div>
                </div>
                <div className="p-4 border-b">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <input type="text" placeholder={`${t('search')}...`} className="p-2 border rounded w-full col-span-1 md:col-span-2" />
                        <select className="p-2 border rounded w-full"><option>{t('all')} {t('fournisseurs')}</option></select>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center justify-center hover:bg-blue-700">
                            <Filter size={16} className="mr-2" />
                            <span>{t('filter')}</span>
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
                            </tr>
                        </thead>
                        <tbody>
                            {invoices.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-gray-400">
                                        <ShoppingCart size={40} className="mx-auto mb-2" />
                                        {t('noDataAvailable')}
                                    </td>
                                </tr>
                            ) : (
                                invoices.map(invoice => (
                                    <tr key={invoice.id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{invoice.invoiceNumber}</td>
                                        <td className="p-3">{invoice.date}</td>
                                        <td className="p-3">{invoice.supplier}</td>
                                        <td className="p-3 text-right">{invoice.totalAmount.toFixed(2)} {t('currency')}</td>
                                        <td className="p-3 text-center">
                                            <span className={`px-2 py-1 text-xs rounded-full ${
                                                invoice.status === 'Payée' ? 'bg-green-200 text-green-800' :
                                                invoice.status === 'Partiellement Payée' ? 'bg-yellow-200 text-yellow-800' :
                                                'bg-red-200 text-red-800'
                                            }`}>{invoice.status}</span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <AchatModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

// Dummy colors for Tailwind
// bg-blue-100 text-blue-600
// bg-orange-100 text-orange-600
// bg-green-100 text-green-600

export default AchatPage;
