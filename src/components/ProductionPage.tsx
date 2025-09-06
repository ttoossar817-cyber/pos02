import React, { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Factory, FileText, Package, Plus, Search, Settings, Trash2, Edit, Printer } from 'lucide-react';
import ProductionOrderModal from './ProductionOrderModal';

interface StatCardProps {
    label: string;
    value: string;
    icon: React.ElementType;
    color: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon: Icon, color }) => (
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

const ProductionPage: React.FC = () => {
    const { t, language } = useLanguage();
    const [activeTab, setActiveTab] = useState('orders');
    const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

    const renderContent = () => {
        switch (activeTab) {
            case 'orders':
                return <ProductionOrdersTable onNewOrder={() => setIsOrderModalOpen(true)} />;
            case 'bom':
                return <BomTable />;
            case 'raw_materials':
                return <RawMaterialsTable />;
            default:
                return null;
        }
    };

    return (
        <>
            <div className={`flex-1 p-6 bg-gray-50 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('production')}</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    <StatCard label={t('activeProductionOrders')} value="12" icon={FileText} color="blue" />
                    <StatCard label={t('finishedGoodsToday')} value="250" icon={Package} color="green" />
                    <StatCard label={t('rawMaterialConsumption')} value="1,250 Kg" icon={Factory} color="orange" />
                </div>

                <div className="bg-white rounded-lg shadow-sm">
                    <div className="border-b border-gray-200">
                        <nav className={`flex space-x-4 p-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <button onClick={() => setActiveTab('orders')} className={`px-3 py-2 font-medium text-sm rounded-md ${activeTab === 'orders' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
                                {t('productionOrders')}
                            </button>
                            <button onClick={() => setActiveTab('bom')} className={`px-3 py-2 font-medium text-sm rounded-md ${activeTab === 'bom' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
                                {t('boms')}
                            </button>
                            <button onClick={() => setActiveTab('raw_materials')} className={`px-3 py-2 font-medium text-sm rounded-md ${activeTab === 'raw_materials' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
                                {t('rawMaterials')}
                            </button>
                        </nav>
                    </div>
                    <div className="p-4">
                        {renderContent()}
                    </div>
                </div>
            </div>
            <ProductionOrderModal isOpen={isOrderModalOpen} onClose={() => setIsOrderModalOpen(false)} />
        </>
    );
};

const ProductionOrdersTable: React.FC<{onNewOrder: () => void}> = ({ onNewOrder }) => {
    const { t } = useLanguage();
    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">{t('productionOrders')}</h3>
                <div className="flex space-x-2">
                    <button onClick={onNewOrder} className="flex items-center space-x-1 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                        <Plus size={16} /><span>{t('newOrder')}</span>
                    </button>
                </div>
            </div>
            <TablePlaceholder headers={['OF Numéro', 'Produit Fini', 'Quantité à produire', 'Statut', 'Date de début', 'Actions']} />
        </div>
    )
};

const BomTable: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">{t('boms')}</h3>
                <div className="flex space-x-2">
                    <button className="flex items-center space-x-1 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                        <Plus size={16} /><span>{t('newBom')}</span>
                    </button>
                </div>
            </div>
            <TablePlaceholder headers={['Code Produit Fini', 'Désignation', 'Qté Matières', 'Dernière Modification', 'Actions']} />
        </div>
    )
};

const RawMaterialsTable: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">{t('rawMaterials')}</h3>
            </div>
            <TablePlaceholder headers={['Code Matière', 'Désignation', 'Stock Actuel', 'Unité', 'Coût Moyen', 'Fournisseur Principal']} />
        </div>
    )
};

const TablePlaceholder: React.FC<{headers: string[]}> = ({ headers }) => (
    <div className="overflow-x-auto">
        <table className="w-full text-sm">
            <thead className="bg-gray-100">
                <tr>
                    {headers.map(h => <th key={h} className="p-3 font-semibold text-left">{h}</th>)}
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td colSpan={headers.length} className="p-8 text-center text-gray-400">
                        <Factory size={40} className="mx-auto mb-2" />
                        Aucune donnée disponible.
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
);

// Dummy color classes to ensure Tailwind includes them.
// bg-blue-100 text-blue-600
// bg-green-100 text-green-600
// bg-orange-100 text-orange-600

export default ProductionPage;
