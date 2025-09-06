import React from 'react';
import {
  Users,
  Building2,
  ArrowRightLeft,
  User,
  ShoppingCart,
  ShoppingBag,
  Banknote,
  Truck,
  Undo2,
  Redo2,
  ClipboardList,
  Wallet,
  Map,
  Trophy,
  FileText,
  Store,
  BarChart,
  Settings,
  Smartphone,
  Server,
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

interface DistributionPageProps {
  onSwitchMain: (item: string) => void;
  onNavigateSub: (subPage: string) => void;
}

const DistributionPage: React.FC<DistributionPageProps> = ({ onSwitchMain, onNavigateSub }) => {
  const { t, language } = useLanguage();

  const gridItems = [
    { id: 'clients', label: t('clients'), icon: Users, color: 'bg-teal-500', action: () => onSwitchMain('clients') },
    { id: 'fournisseurs', label: t('fournisseurs'), icon: Building2, color: 'bg-slate-700', action: () => onSwitchMain('fournisseurs') },
    { id: 'transfertEntreStock', label: t('transfertEntreStock'), icon: ArrowRightLeft, color: 'bg-purple-600', action: () => onNavigateSub('transfertEntreStock') },
    { id: 'chauffeurs', label: t('chauffeurs'), icon: User, color: 'bg-teal-500', action: () => onNavigateSub('chauffeurs') },
    { id: 'achats', label: t('achat'), icon: ShoppingCart, color: 'bg-red-500', action: () => onSwitchMain('achat') },
    { id: 'ventes', label: t('vente'), icon: ShoppingBag, color: 'bg-slate-500', action: () => onSwitchMain('vente') },
    { id: 'caisse', label: t('caisse'), icon: Banknote, color: 'bg-blue-500', action: () => onSwitchMain('caisse') },
    { id: 'camions', label: t('camions'), icon: Truck, color: 'bg-red-500', action: () => onNavigateSub('camions') },
    { id: 'retourAchat', label: t('returnPurchase'), icon: Undo2, color: 'bg-gray-700', action: () => onNavigateSub('retourAchat') },
    { id: 'retourVente', label: t('returnSale'), icon: Redo2, color: 'bg-cyan-500', action: () => onNavigateSub('retourVente') },
    { id: 'inventaire', label: t('inventaire'), icon: ClipboardList, color: 'bg-orange-500', action: () => onNavigateSub('inventaire') },
    { id: 'comptes', label: t('comptes'), icon: Wallet, color: 'bg-gray-700', action: () => onNavigateSub('comptes') },
    { id: 'tournees', label: t('tournees'), icon: Map, color: 'bg-green-500', action: () => onNavigateSub('tournees') },
    { id: 'objectifs', label: t('objectifs'), icon: Trophy, color: 'bg-cyan-500', action: () => onNavigateSub('objectifs') },
    { id: 'rapports', label: t('rapports'), icon: FileText, color: 'bg-gray-500', action: () => onNavigateSub('rapports') },
    { id: 'magasins', label: t('magasins'), icon: Store, color: 'bg-green-500', action: () => onNavigateSub('magasins') },
    { id: 'statistiques', label: t('statistiques'), icon: BarChart, color: 'bg-orange-400', action: () => onSwitchMain('statistiques') },
    { id: 'tables', label: t('tables'), icon: Server, color: 'bg-red-600', action: () => onNavigateSub('tables') },
    { id: 'parametres', label: t('parametres'), icon: Settings, color: 'bg-yellow-500', action: () => onSwitchMain('parametres') },
    { id: 'synchronisation', label: t('synchronisation'), icon: Smartphone, color: 'bg-orange-400', action: () => onNavigateSub('synchronisation') },
  ];

  return (
    <div className={`flex-1 p-8 bg-gray-100 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Dolisoft Distribution 2025</h1>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
        {gridItems.map((item) => (
          <button
            key={item.id}
            onClick={item.action}
            className={`flex flex-col items-center justify-center p-6 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 ${item.color} text-white h-32`}
          >
            <item.icon size={36} className="mb-2" />
            <span className="text-base font-semibold text-center">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default DistributionPage;
