import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  POSProduct,
  CartItem,
  SavedSale,
  PurchaseInvoice,
  StockAdjustment,
  Charge,
  CaisseEntry,
  Client,
  Fournisseur,
  Employe,
  Chauffeur,
  Camion,
  Tournee,
  RetourAchat,
  RetourVente,
  Inventaire,
  Compte,
  Objectif,
  Magasin,
} from '../types';

interface AppState {
  products: POSProduct[];
  sales: SavedSale[];
  suspendedSales: SavedSale[];
  purchases: PurchaseInvoice[];
  salesReturns: RetourVente[];
  purchaseReturns: RetourAchat[];
  stockMovements: StockAdjustment[];
  productionOrders: any[]; // Replace with a proper type later
}

interface AppContextType extends AppState {
  addProduct: (product: POSProduct) => void;
  addSale: (sale: SavedSale) => void;
  addSuspendedSale: (sale: SavedSale) => void;
  loadSuspendedSale: (saleId: string) => SavedSale | undefined;
  removeSuspendedSale: (saleId: string) => void;
  addPurchase: (purchase: PurchaseInvoice) => void;
  addSalesReturn: (salesReturn: RetourVente) => void;
  addPurchaseReturn: (purchaseReturn: RetourAchat) => void;
  addStockMovement: (movement: StockAdjustment) => void;
  addProductionOrder: (order: any) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>({
    products: [
       {
        id: 'prod-001',
        reference: 'REF-00001',
        designation: 'PRISE CONNECTÉE WI-FI ÉTANCHE - EXTÉRIEUR & INTÉRIEUR',
        quantity: 37.00,
        prixAchat: 1200.00,
        spec1: 'NOIR',
        spec2: 'PRISE EU',
        spec3: 'DEPOT 02 ETA',
        prixGros: 1600.0,
      },
      {
        id: 'prod-002',
        reference: 'REF-00002',
        designation: 'AMPOULE LED INTELLIGENTE RGB',
        quantity: 150.00,
        prixAchat: 850.00,
        spec1: 'BLANC',
        spec2: 'E27',
        spec3: 'DEPOT 01',
        prixGros: 1100.0,
      },
    ],
    sales: [],
    suspendedSales: [],
    purchases: [],
    salesReturns: [],
    purchaseReturns: [],
    stockMovements: [],
    productionOrders: [],
  });

  const addProduct = (product: POSProduct) => {
    setState(prevState => ({
      ...prevState,
      products: [...prevState.products, product],
    }));
  };

  const addSale = (sale: SavedSale) => {
    setState(prevState => ({
      ...prevState,
      sales: [...prevState.sales, sale],
    }));
  };

  const addSuspendedSale = (sale: SavedSale) => {
    setState(prevState => ({
        ...prevState,
        suspendedSales: [...prevState.suspendedSales, sale]
    }));
  };
  
  const removeSuspendedSale = (saleId: string) => {
    setState(prevState => ({
        ...prevState,
        suspendedSales: prevState.suspendedSales.filter(s => s.id !== saleId)
    }));
  };

  const loadSuspendedSale = (saleId: string): SavedSale | undefined => {
      const saleToLoad = state.suspendedSales.find(s => s.id === saleId);
      if(saleToLoad) {
          removeSuspendedSale(saleId);
      }
      return saleToLoad;
  };

  const addPurchase = (purchase: PurchaseInvoice) => {
    setState(prevState => ({ ...prevState, purchases: [...prevState.purchases, purchase] }));
  };

  const addSalesReturn = (salesReturn: RetourVente) => {
    setState(prevState => ({ ...prevState, salesReturns: [...prevState.salesReturns, salesReturn] }));
  };

  const addPurchaseReturn = (purchaseReturn: RetourAchat) => {
    setState(prevState => ({ ...prevState, purchaseReturns: [...prevState.purchaseReturns, purchaseReturn] }));
  };

  const addStockMovement = (movement: StockAdjustment) => {
    setState(prevState => ({ ...prevState, stockMovements: [...prevState.stockMovements, movement] }));
  };
  
  const addProductionOrder = (order: any) => {
    setState(prevState => ({ ...prevState, productionOrders: [...prevState.productionOrders, order] }));
  };

  const value = {
    ...state,
    addProduct,
    addSale,
    addSuspendedSale,
    loadSuspendedSale,
    removeSuspendedSale,
    addPurchase,
    addSalesReturn,
    addPurchaseReturn,
    addStockMovement,
    addProductionOrder,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
