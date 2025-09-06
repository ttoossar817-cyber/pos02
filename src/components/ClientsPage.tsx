import React, { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Users, Plus, Edit, Trash2, Search, DollarSign } from 'lucide-react';
import { Client } from '../types';
import ClientModal from './ClientModal';

const StatCard: React.FC<{ label: string; value: string; icon: React.ElementType; color: string }> = ({ label, value, icon: Icon, color }) => (
    <div className="bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-${color}-100 text-${color}-600`}><Icon size={24} /></div>
        <div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

const ClientsPage: React.FC = () => {
    const { t, language } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const clients: Client[] = []; // Placeholder data

    return (
        <div className={`flex-1 p-6 bg-gray-50 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('clientManagement')}</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <StatCard label={t('clientCount')} value={String(clients.length)} icon={Users} color="blue" />
                <StatCard label={t('clientBalance')} value={`0.00 ${t('currency')}`} icon={DollarSign} color="green" />
            </div>

            <div className="bg-white rounded-lg shadow-sm">
                <div className="p-4 border-b flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Liste des Clients</h3>
                    <div className="flex space-x-2">
                        <button onClick={() => setIsModalOpen(true)} className="flex items-center space-x-1 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                            <Plus size={16} /><span>{t('newClient')}</span>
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
                                <th className="p-3 font-semibold text-left">{t('code')}</th>
                                <th className="p-3 font-semibold text-left">{t('name')}</th>
                                <th className="p-3 font-semibold text-left">{t('phone')}</th>
                                <th className="p-3 font-semibold text-right">{t('balance')}</th>
                                <th className="p-3 font-semibold text-center">{t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {clients.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-gray-400">
                                        <Users size={40} className="mx-auto mb-2" />
                                        {t('noDataAvailable')}
                                    </td>
                                </tr>
                            ) : (
                                clients.map(client => (
                                    <tr key={client.id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{client.code}</td>
                                        <td className="p-3">{client.name}</td>
                                        <td className="p-3">{client.phone}</td>
                                        <td className="p-3 text-right">{client.balance.toFixed(2)} {t('currency')}</td>
                                        <td className="p-3 text-center">...</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <ClientModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

// Dummy colors for Tailwind
// bg-blue-100 text-blue-600
// bg-green-100 text-green-600

export default ClientsPage;
