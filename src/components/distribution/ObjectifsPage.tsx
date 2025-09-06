import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { ArrowLeft, Plus, Edit, Trophy, TrendingUp, Percent } from 'lucide-react';
import { Objectif } from '../../types';
import ObjectifModal from './ObjectifModal';

const StatCard: React.FC<{ label: string; value: string; icon: React.ElementType; color: string }> = ({ label, value, icon: Icon, color }) => (
    <div className="bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-${color}-100 text-${color}-600`}><Icon size={24} /></div>
        <div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

const ProgressBar: React.FC<{ value: number }> = ({ value }) => (
    <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${value}%` }}></div>
    </div>
);

interface ObjectifsPageProps {
  onBack: () => void;
}

const ObjectifsPage: React.FC<ObjectifsPageProps> = ({ onBack }) => {
    const { t, language } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const objectifs: Objectif[] = [];

    return (
        <div className={`flex-1 p-6 bg-gray-50 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            <div className="flex items-center mb-6">
                <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-200 mr-4">
                    <ArrowLeft />
                </button>
                <h1 className="text-2xl font-bold text-gray-800">{t('objectifsManagement')}</h1>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <StatCard label={t('objectifMensuel')} value={`0 ${t('currency')}`} icon={Trophy} color="yellow" />
                <StatCard label={t('realisation')} value={`0 ${t('currency')}`} icon={TrendingUp} color="green" />
                <StatCard label={t('tauxAtteinte')} value="0%" icon={Percent} color="blue" />
            </div>

            <div className="bg-white rounded-lg shadow-sm">
                <div className="p-4 border-b flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Liste des Objectifs</h3>
                    <div className="flex space-x-2">
                        <button onClick={() => setIsModalOpen(true)} className="flex items-center space-x-1 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                            <Plus size={16} /><span>{t('newObjectif')}</span>
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 font-semibold text-left">Titre</th>
                                <th className="p-3 font-semibold text-left">Période</th>
                                <th className="p-3 font-semibold text-right">{t('cible')}</th>
                                <th className="p-3 font-semibold text-right">{t('actuel')}</th>
                                <th className="p-3 font-semibold text-left">{t('progression')}</th>
                                <th className="p-3 font-semibold text-center">{t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {objectifs.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="p-8 text-center text-gray-400">
                                        <Trophy size={40} className="mx-auto mb-2" />
                                        {t('noDataAvailable')}
                                    </td>
                                </tr>
                            ) : (
                                objectifs.map(obj => {
                                    const progress = obj.cible > 0 ? (obj.actuel / obj.cible) * 100 : 0;
                                    return (
                                    <tr key={obj.id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{obj.titre}</td>
                                        <td className="p-3">{obj.periode}</td>
                                        <td className="p-3 text-right">{obj.cible.toFixed(2)}</td>
                                        <td className="p-3 text-right">{obj.actuel.toFixed(2)}</td>
                                        <td className="p-3"><ProgressBar value={progress} /></td>
                                        <td className="p-3 text-center">...</td>
                                    </tr>
                                )})
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <ObjectifModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

export default ObjectifsPage;
