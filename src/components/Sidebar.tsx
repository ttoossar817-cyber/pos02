import React from 'react';
import { 
  Home, 
  Package, 
  Factory, 
  ShoppingCart, 
  ShoppingBag, 
  BarChart3, 
  CreditCard, 
  Banknote, 
  Users, 
  TrendingUp, 
  Settings, 
  HelpCircle,
  Truck,
  LogOut,
  Building2
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

interface SidebarProps {
  activeItem: string;
  onItemClick: (item: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem, onItemClick }) => {
  const { t, language } = useLanguage();
  
  const menuItems = [
    { id: 'accueil', icon: Home, label: t('accueil'), color: 'bg-green-500' },
    { id: 'articles', icon: Package, label: t('articles'), color: 'bg-orange-500' },
    { id: 'production', icon: Factory, label: t('production'), color: 'bg-teal-500' },
    { id: 'vente', icon: ShoppingCart, label: t('vente'), color: 'bg-yellow-500' },
    { id: 'achat', icon: ShoppingBag, label: t('achat'), color: 'bg-yellow-600' },
    { id: 'ajusteStock', icon: BarChart3, label: t('ajusteStock'), color: 'bg-blue-500' },
    { id: 'charges', icon: CreditCard, label: t('charges'), color: 'bg-pink-500' },
    { id: 'caisse', icon: Banknote, label: t('caisse'), color: 'bg-gray-600' },
    { id: 'clients', icon: Users, label: t('clients'), color: 'bg-indigo-500' },
    { id: 'fournisseurs', icon: Building2, label: t('fournisseurs'), color: 'bg-slate-700' },
    { id: 'rh', icon: Users, label: t('rh'), color: 'bg-blue-600' },
    { id: 'distribution', icon: Truck, label: t('distribution'), color: 'bg-yellow-400' },
    { id: 'statistiques', icon: TrendingUp, label: t('statistiques'), color: 'bg-purple-500' },
    { id: 'parametres', icon: Settings, label: t('parametres'), color: 'bg-gray-500' },
    { id: 'aPropos', icon: HelpCircle, label: t('aPropos'), color: 'bg-blue-400' },
  ];

  const deconnexionItem = { id: 'deconnexion', icon: LogOut, label: t('deconnexion'), color: 'bg-gray-800' };

  return (
    <div className={`w-48 bg-gray-800 text-white min-h-screen flex flex-col justify-between ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <div>
        {menuItems.map((item) => (
          <div
            key={item.id}
            onClick={() => onItemClick(item.id)}
            className={`flex items-center p-3 cursor-pointer hover:bg-gray-700 transition-colors ${
              activeItem === item.id ? 'bg-gray-600' : ''
            } ${language === 'ar' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded flex items-center justify-center ${item.color} ${
              language === 'ar' ? 'ml-3' : 'mr-3'
            }`}>
              <item.icon size={16} className="text-white" />
            </div>
            <span className="text-sm font-medium">{item.label}</span>
          </div>
        ))}
      </div>
      <div>
        <div
          key={deconnexionItem.id}
          onClick={() => onItemClick(deconnexionItem.id)}
          className={`flex items-center p-3 cursor-pointer hover:bg-gray-700 transition-colors ${
            activeItem === deconnexionItem.id ? 'bg-gray-600' : ''
          } ${language === 'ar' ? 'flex-row-reverse' : ''}`}
        >
          <div className={`w-8 h-8 rounded flex items-center justify-center ${
            language === 'ar' ? 'ml-3' : 'mr-3'
          }`}>
            <deconnexionItem.icon size={16} className="text-white" />
          </div>
          <span className="text-sm font-medium">{deconnexionItem.label}</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
