import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TabNavigation from './components/TabNavigation';
import SalesTable from './components/SalesTable';
import DashboardStats from './components/DashboardStats';
import ArticlesPage from './components/ArticlesPage';
import DistributionPage from './components/DistributionPage';
import VenteStatsPage from './components/VenteStatsPage';
import ProductionPage from './components/ProductionPage';
import POSButton from './components/POSButton';
import POSPage from './components/POSPage';
import AccueilPage from './components/AccueilPage';
import AchatPage from './components/AchatPage';
import AjusteStockPage from './components/AjusteStockPage';
import ChargesPage from './components/ChargesPage';
import CaissePage from './components/CaissePage';
import ClientsPage from './components/ClientsPage';
import FournisseursPage from './components/FournisseursPage';
import RHPage from './components/RHPage';
import ParametresPage from './components/ParametresPage';
import LoginPage from './components/LoginPage';
import { useLanguage } from './hooks/useLanguage';
import { useAppContext } from './context/AppContext';

// Distribution Sub-Pages
import ChauffeursPage from './components/distribution/ChauffeursPage';
import CamionsPage from './components/distribution/CamionsPage';
import TourneesPage from './components/distribution/TourneesPage';
import PlaceholderPage from './components/distribution/PlaceholderPage';
import RetourAchatPage from './components/distribution/RetourAchatPage';
import RetourVentePage from './components/distribution/RetourVentePage';
import InventairePage from './components/distribution/InventairePage';
import ComptesPage from './components/distribution/ComptesPage';
import ObjectifsPage from './components/distribution/ObjectifsPage';
import RapportsPage from './components/distribution/RapportsPage';
import MagasinsPage from './components/distribution/MagasinsPage';

// Vente Tabs
import RetourVenteTab from './components/tabs/RetourVenteTab';
import SortieStockTab from './components/tabs/SortieStockTab';
import AchatTab from './components/tabs/AchatTab';
import RetourAchatTab from './components/tabs/RetourAchatTab';
import EntreeStockTab from './components/tabs/EntreeStockTab';
import ProductionTab from './components/tabs/ProductionTab';
import GeneralesTab from './components/tabs/GeneralesTab';


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeMenuItem, setActiveMenuItem] = useState('accueil');
  const [activeSubPage, setActiveSubPage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('vente');
  const [isPosOpen, setIsPosOpen] = useState(false);
  const { language, t } = useLanguage();
  const { sales } = useAppContext();
  
  const dashboardStats = {
    revenue: sales.reduce((sum, s) => sum + s.total, 0),
    profit: sales.reduce((sum, s) => sum + s.total * 0.2, 0), // Simplified profit calculation
    discount: sales.reduce((sum, s) => sum + s.remise, 0),
    remiseF: 0,
    charges: 0,
    netProfit: sales.reduce((sum, s) => sum + s.total * 0.2, 0),
  };

  const handleLogin = (password: string) => {
    // In a real app, you'd verify the password against a hash
    if (password === 'admin') {
      setIsAuthenticated(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveMenuItem('accueil');
  };

  const handleSidebarClick = (item: string) => {
    if (item === 'deconnexion') {
      handleLogout();
      return;
    }
    setActiveMenuItem(item);
    setActiveSubPage(null); // Reset sub-page when changing main menu
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderVenteContent = () => {
    switch (activeTab) {
      case 'vente':
        return (
          <>
            <SalesTable />
            <DashboardStats stats={dashboardStats} />
          </>
        );
      case 'retourVente': return <RetourVenteTab />;
      case 'sortieStock': return <SortieStockTab />;
      case 'achat': return <AchatTab />;
      case 'retourAchat': return <RetourAchatTab />;
      case 'entreeStock': return <EntreeStockTab />;
      case 'production': return <ProductionTab />;
      case 'generales': return <GeneralesTab />;
      default:
        return (
          <div className={`text-center py-20 text-gray-500 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            <p className="text-lg">
              {language === 'ar' 
                ? 'هذا القسم قيد التطوير' 
                : 'Cette section est en cours de développement'
              }
            </p>
          </div>
        );
    }
  };

  const renderContent = () => {
    switch (activeMenuItem) {
      case 'accueil':
        return <AccueilPage onNavigate={handleSidebarClick} onOpenPOS={() => setIsPosOpen(true)} />;
      case 'articles':
        return <ArticlesPage />;
      case 'production':
        return <ProductionPage />;
      case 'distribution':
        if (!activeSubPage) {
          return <DistributionPage onSwitchMain={handleSidebarClick} onNavigateSub={setActiveSubPage} />;
        }
        
        const renderSubPage = (Component: React.FC<{ onBack: () => void }>, title: string) => {
            if (!Component) {
                return <PlaceholderPage onBack={() => setActiveSubPage(null)} title={title} />;
            }
            return <Component onBack={() => setActiveSubPage(null)} />;
        };

        switch (activeSubPage) {
            case 'chauffeurs': return renderSubPage(ChauffeursPage, t('chauffeurs'));
            case 'camions': return renderSubPage(CamionsPage, t('camions'));
            case 'tournees': return renderSubPage(TourneesPage, t('tournees'));
            case 'retourAchat': return renderSubPage(RetourAchatPage, t('returnPurchase'));
            case 'retourVente': return renderSubPage(RetourVentePage, t('returnSale'));
            case 'inventaire': return renderSubPage(InventairePage, t('inventaire'));
            case 'comptes': return renderSubPage(ComptesPage, t('comptes'));
            case 'objectifs': return renderSubPage(ObjectifsPage, t('objectifs'));
            case 'rapports': return renderSubPage(RapportsPage, t('rapports'));
            case 'magasins': return renderSubPage(MagasinsPage, t('magasins'));
            
            // Add other placeholder pages here
            case 'transfertEntreStock': return <PlaceholderPage onBack={() => setActiveSubPage(null)} title={t('transfertEntreStock')} />;
            case 'tables': return <PlaceholderPage onBack={() => setActiveSubPage(null)} title={t('tables')} />;
            case 'synchronisation': return <PlaceholderPage onBack={() => setActiveSubPage(null)} title={t('synchronisation')} />;
            default: return <DistributionPage onSwitchMain={handleSidebarClick} onNavigateSub={setActiveSubPage} />;
        }
      case 'achat':
        return <AchatPage />;
      case 'ajusteStock':
        return <AjusteStockPage />;
      case 'charges':
        return <ChargesPage />;
      case 'caisse':
        return <CaissePage />;
      case 'clients':
        return <ClientsPage />;
      case 'fournisseurs':
        return <FournisseursPage />;
      case 'rh':
        return <RHPage />;
      case 'parametres':
        return <ParametresPage />;
      case 'statistiques':
        return <VenteStatsPage />;
      case 'vente':
         return (
          <div className="flex-1 p-6">
            <div className="bg-white rounded-lg shadow-sm">
              <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
              {renderVenteContent()}
            </div>
          </div>
        );
      default:
        return (
          <div className={`flex-1 p-6 text-center py-20 text-gray-500 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            <p className="text-lg">
              {language === 'ar' 
                ? 'هذا القسم قيد التطوير' 
                : 'Cette section est en cours de développement'
              }
            </p>
          </div>
        );
    }
  };

  const showHeader = !['distribution', 'vente', 'accueil', 'production', 'achat', 'ajusteStock', 'charges', 'caisse', 'clients', 'fournisseurs', 'rh', 'parametres', 'statistiques'].includes(activeMenuItem) && !activeSubPage;

  return (
    <>
      <div className={`min-h-screen bg-gray-100 flex ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
        <Sidebar activeItem={activeMenuItem} onItemClick={handleSidebarClick} />
        
        <div className="flex-1 flex flex-col">
          {showHeader && <Header />}
          {renderContent()}
        </div>
      </div>
      <POSButton onClick={() => setIsPosOpen(true)} />
      {isPosOpen && <POSPage onClose={() => setIsPosOpen(false)} />}
    </>
  );
}

export default App;
