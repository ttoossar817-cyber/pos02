import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { ArrowLeft, FileText, BarChart2, ShoppingCart, DollarSign, Package } from 'lucide-react';
import RapportModal from './RapportModal';

const ReportCard: React.FC<{ title: string; icon: React.ElementType; color: string; onClick: () => void }> = ({ title, icon: Icon, color, onClick }) => (
    <button onClick={onClick} className={`bg-white p-6 rounded-lg shadow-sm flex flex-col items-center justify-center space-y-3 hover:shadow-md hover:-translate-y-1 transition-all`}>
        <div className={`w-16 h-16 rounded-full flex items-center justify-center bg-${color}-100 text-${color}-600`}>
            <Icon size={32} />
        </div>
        <span className="font-semibold text-gray-700 text-center">{title}</span>
    </button>
);

interface RapportsPageProps {
  onBack: () => void;
}

const RapportsPage: React.FC<RapportsPageProps> = ({ onBack }) => {
    const { t, language } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedReport, setSelectedReport] = useState('');

    const handleReportClick = (title: string) => {
        setSelectedReport(title);
        setIsModalOpen(true);
    };

    const reports = [
        { id: 'ventes', title: t('rapportVentes'), icon: BarChart2, color: 'blue' },
        { id: 'achats', title: t('rapportAchats'), icon: ShoppingCart, color: 'orange' },
        { id: 'benefices', title: t('analyseBenefices'), icon: DollarSign, color: 'green' },
        { id: 'stock', title: t('etatStock'), icon: Package, color: 'purple' },
    ];

    return (
        <div className={`flex-1 p-6 bg-gray-50 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            <div className="flex items-center mb-6">
                <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-200 mr-4">
                    <ArrowLeft />
                </button>
                <h1 className="text-2xl font-bold text-gray-800">{t('rapportsManagement')}</h1>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="mb-6">
                    <h3 className="text-lg font-semibold">Générer un Rapport</h3>
                    <p className="text-sm text-gray-500">Sélectionnez un type de rapport pour commencer.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {reports.map(report => (
                        <ReportCard key={report.id} {...report} onClick={() => handleReportClick(report.title)} />
                    ))}
                </div>
            </div>
            <RapportModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} reportType={selectedReport} />
        </div>
    );
};

export default RapportsPage;
