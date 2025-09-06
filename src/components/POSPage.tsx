import React, { useState, useEffect } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import {
  X, Search, Download, Plus, Edit2, Trash2, Printer, List, ChevronLeft, ChevronRight, ShoppingCart, FileText, Pause, RefreshCw, Check, Car
} from 'lucide-react';
import { POSProduct, CartItem, SavedSale } from '../types';
import { useAppContext } from '../context/AppContext';
import CalculatorModal from './CalculatorModal';
import TotalDisplayRow from './TotalDisplayRow';
import PrintModal from './PrintModal';
import BonsListModal from './BonsListModal';
import SoldProductsModal from './SoldProductsModal';
import ConfirmationModal from './ConfirmationModal';
import SuspendedSalesModal from './SuspendedSalesModal';

interface POSPageProps {
  onClose: () => void;
}

const POSPage: React.FC<POSPageProps> = ({ onClose }) => {
  const { t, language } = useLanguage();
  const { 
    products, 
    sales, 
    suspendedSales, 
    addSale, 
    addSuspendedSale, 
    loadSuspendedSale,
    removeSuspendedSale 
  } = useAppContext();
  
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [remise, setRemise] = useState(0);
  const [versement, setVersement] = useState(0);
  const [rendu, setRendu] = useState(0);
  const [reste, setReste] = useState(0);
  const [invoiceCounter, setInvoiceCounter] = useState(sales.length + 1);
  const [client, setClient] = useState('Client Comptoir');

  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [calculatorConfig, setCalculatorConfig] = useState<{
    initialValue: number;
    onSave: (value: number) => void;
  } | null>(null);

  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [lastSale, setLastSale] = useState<SavedSale | null>(null);
  const [isBonsListOpen, setIsBonsListOpen] = useState(false);
  const [isSoldProductsOpen, setIsSoldProductsOpen] = useState(false);
  const [isSuspendedListOpen, setIsSuspendedListOpen] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  } | null>(null);

  const [printOptions, setPrintOptions] = useState({ a4: true, ticket: true, br: false });
  const [initialPrintPreview, setInitialPrintPreview] = useState<'A4' | 'Ticket' | 'BR' | null>(null);

  const handlePrintOptionChange = (option: 'a4' | 'ticket' | 'br') => {
    setPrintOptions(prev => ({ ...prev, [option]: !prev[option] }));
  };

  useEffect(() => {
    const newTotal = cartItems.reduce((sum, item) => sum + item.total, 0);
    setTotal(newTotal);
  }, [cartItems]);

  useEffect(() => {
    const finalTotal = total - remise;
    if (versement >= finalTotal) {
      setRendu(versement - finalTotal);
      setReste(0);
    } else {
      setRendu(0);
      setReste(finalTotal - versement);
    }
  }, [total, remise, versement]);

  const resetSale = () => {
    setCartItems([]);
    setRemise(0);
    setVersement(0);
    setClient(t('clientComptoir'));
    setInvoiceCounter(prev => prev + 1);
  };

  const handleFinalizeSale = () => {
    if (cartItems.length === 0) return;

    const newSale: SavedSale = {
      id: `SALE-${Date.now()}`,
      invoiceNumber: `INV-${String(invoiceCounter).padStart(5, '0')}`,
      items: cartItems,
      total: total - remise,
      remise,
      versement,
      rendu,
      reste,
      date: new Date(),
      client,
    };
    addSale(newSale);
    setLastSale(newSale);
    
    const activeOptions = Object.entries(printOptions)
      .filter(([, isActive]) => isActive)
      .map(([key]) => key);

    if (activeOptions.length === 1) {
      const key = activeOptions[0];
      if (key === 'a4') setInitialPrintPreview('A4');
      else if (key === 'ticket') setInitialPrintPreview('Ticket');
      else if (key === 'br') setInitialPrintPreview('BR');
    } else {
      setInitialPrintPreview(null);
    }

    setIsPrintModalOpen(true);
    resetSale();
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            handleFinalizeSale();
        }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
        window.removeEventListener('keydown', handleKeyDown);
    };
  }, [cartItems, total, remise, versement, client, printOptions]);

  const handleSuspendSale = () => {
    if (cartItems.length === 0) return;
    const suspendedSale: SavedSale = {
      id: `SUSPENDED-${Date.now()}`,
      invoiceNumber: `En attente`,
      items: cartItems,
      total: total - remise,
      remise,
      versement,
      rendu,
      reste,
      date: new Date(),
      client,
    };
    addSuspendedSale(suspendedSale);
    resetSale();
  };

  const handleClearCart = () => {
    if (cartItems.length === 0) return;
    setConfirmation({
        isOpen: true,
        title: t('confirmClearCartTitle'),
        message: t('confirmClearCartBody'),
        onConfirm: () => {
            setCartItems([]);
            setRemise(0);
            setVersement(0);
            setConfirmation(null);
        },
    });
  };

  const handleLoadSuspendedSale = (saleId: string) => {
    const saleToLoad = loadSuspendedSale(saleId);
    if (!saleToLoad) return;

    const load = () => {
        setCartItems(saleToLoad.items);
        setRemise(saleToLoad.remise);
        setVersement(saleToLoad.versement);
        setClient(saleToLoad.client);
        setIsSuspendedListOpen(false);
        setConfirmation(null);
    };

    if (cartItems.length > 0) {
        setConfirmation({
            isOpen: true,
            title: t('loadSale'),
            message: t('confirmLoadSaleBody'),
            onConfirm: load,
        });
    } else {
        load();
    }
  };

  const openCalculator = (initialValue: number, onSave: (value: number) => void) => {
    setCalculatorConfig({ initialValue, onSave });
    setIsCalculatorOpen(true);
  };

  const handleCalculatorSave = (value: number) => {
    if (calculatorConfig) {
      calculatorConfig.onSave(value);
    }
    setIsCalculatorOpen(false);
    setCalculatorConfig(null);
  };

  const updateCartItemQuantity = (itemId: string, newQuantity: number) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId
          ? { ...item, quantity: newQuantity, total: newQuantity * item.prixVente }
          : item
      )
    );
  };

  const handleAddProductToCart = (product: POSProduct) => {
    const newCartItem: CartItem = {
      id: `${product.id}-${Date.now()}`,
      lot: '',
      quantity: 1,
      unite: 'UNITE',
      colis: 0,
      reference: product.reference,
      designation: product.designation,
      prixVente: product.prixGros,
      total: product.prixGros,
      qteParColis: 0,
      prixVenteColis: 0,
    };
    setCartItems(prevItems => [...prevItems, newCartItem]);
  };

  const NumpadButton: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
    <button className={`bg-white border border-gray-300 rounded-md text-xl font-bold text-gray-800 hover:bg-gray-100 transition-colors ${className}`}>
      {children}
    </button>
  );

  return (
    <>
      <div className="fixed inset-0 bg-gray-100 z-50 flex flex-col font-sans">
        {/* Top Header */}
        <div className="bg-white border-b px-4 py-2 flex items-center justify-between">
          <h2 className="text-lg font-bold text-blue-600">Dolisoft PRO: {t('pos')}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-red-100 text-red-500">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Main Content */}
          <div className="flex-1 flex flex-col p-2 space-y-1">
            {/* Filters */}
            <div className="bg-white border rounded-md p-2 flex items-center space-x-2 text-sm">
              <div className="flex-1 flex items-center space-x-2">
                <label>{t('availableStock')}</label>
                <select className="border rounded px-2 py-1"><option>{t('aucun')}</option></select>
                <label>{t('noFamily')}</label>
                <select className="border rounded px-2 py-1"><option>{t('aucun')}</option></select>
              </div>
              <div className="relative">
                <input type="text" placeholder={t('search')} className="border rounded pl-8 pr-2 py-1 w-48" />
                <Search size={16} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
              <input type="text" placeholder="CN" className="border rounded px-2 py-1 w-16 text-center" />
              <select className="border rounded px-2 py-1"><option>SPEC1</option></select>
              <select className="border rounded px-2 py-1"><option>SPEC2</option></select>
              <select className="border rounded px-2 py-1"><option>SPEC3</option></select>
              <select className="border rounded px-2 py-1"><option>{t('gros')}</option></select>
            </div>

            {/* Top Table: Product Browser */}
            <div className="flex-1 bg-white border rounded overflow-auto relative">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-blue-100 text-blue-800">
                  <tr>
                    {['reference', 'designation', 'quantity', 'purchasePrice', 'spec1', 'spec2', 'spec3', 'gros'].map(h => (
                      <th key={h} className={`p-2 font-semibold border-r border-blue-200 ${language === 'ar' ? 'text-right' : 'text-left'}`}>{t(h as any)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product.id} onDoubleClick={() => handleAddProductToCart(product)} className="hover:bg-blue-50 cursor-pointer">
                      <td className="p-2 border-b">{product.reference}</td>
                      <td className="p-2 border-b">{product.designation}</td>
                      <td className="p-2 border-b text-right">{product.quantity.toFixed(2)}</td>
                      <td className="p-2 border-b text-right">{product.prixAchat.toFixed(2)} {t('currency')}</td>
                      <td className="p-2 border-b">{product.spec1}</td>
                      <td className="p-2 border-b">{product.spec2}</td>
                      <td className="p-2 border-b">{product.spec3}</td>
                      <td className="p-2 border-b text-right">{product.prixGros.toFixed(2)} {t('currency')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Middle Actions */}
            <div className="bg-white border rounded-md p-1 flex items-center space-x-2 text-sm">
              <button className="p-2 hover:bg-gray-100 rounded"><Download size={18} /></button>
              <button className="p-2 hover:bg-gray-100 rounded"><Plus size={18} /></button>
              <button className="p-2 hover:bg-gray-100 rounded"><Edit2 size={18} /></button>
              <button className="p-2 hover:bg-gray-100 rounded"><Trash2 size={18} /></button>
              <button className="p-2 hover:bg-gray-100 rounded"><Printer size={18} /></button>
              <button className="p-2 hover:bg-gray-100 rounded"><List size={18} /></button>
              <div className="flex-grow"></div>
              <label>{t('client')}</label>
              <select value={client} onChange={e => setClient(e.target.value)} className="border rounded px-2 py-1">
                <option>{t('clientComptoir')}</option>
                <option>Client 2</option>
              </select>
              <button className="bg-cyan-500 text-white px-3 py-1 rounded text-xs hover:bg-cyan-600">{t('options')}</button>
            </div>

            {/* Bottom Table: Cart */}
            <div className="flex-1 bg-white border rounded overflow-auto relative">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-cyan-600 text-white">
                  <tr>
                    {['Lot', t('quantity'), t('unite'), t('colis'), t('reference'), t('designation'), t('salePrice'), t('total'), t('qteParColis'), t('prixVenteColis')].map(h => (
                      <th key={h} className={`p-2 font-semibold border-r border-cyan-500 ${language === 'ar' ? 'text-right' : 'text-left'}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {cartItems.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="h-full text-center text-gray-400 py-10">
                        <ShoppingCart size={48} className="mx-auto mb-2" />
                        <p>{t('posEmptyCart')}</p>
                      </td>
                    </tr>
                  ) : (
                    cartItems.map(item => (
                      <tr key={item.id} className="hover:bg-cyan-50">
                          <td className="p-2 border-b">{item.lot}</td>
                          <td 
                            className="p-2 border-b text-right cursor-pointer hover:bg-yellow-100"
                            onClick={() => openCalculator(item.quantity, (newValue) => updateCartItemQuantity(item.id, newValue))}
                          >
                            {item.quantity.toFixed(2)}
                          </td>
                          <td className="p-2 border-b">{item.unite}</td>
                          <td className="p-2 border-b text-right">{item.colis}</td>
                          <td className="p-2 border-b">{item.reference}</td>
                          <td className="p-2 border-b">{item.designation}</td>
                          <td className="p-2 border-b text-right">{item.prixVente.toFixed(2)} {t('currency')}</td>
                          <td className="p-2 border-b text-right font-bold">{item.total.toFixed(2)} {t('currency')}</td>
                          <td className="p-2 border-b text-right">{item.qteParColis}</td>
                          <td className="p-2 border-b text-right">{item.prixVenteColis.toFixed(2)} {t('currency')}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="bg-white border rounded-md p-2 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Search size={20} className="text-gray-500" />
                <input type="text" value={new Date().toLocaleDateString()} readOnly className="border rounded px-2 py-1 w-28 text-center" />
                <label>N°</label>
                <input type="text" value={invoiceCounter} readOnly placeholder={t('number')} className="border rounded px-2 py-1 w-24" />
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-lg font-bold text-gray-700">{t('total')}</span>
                <div className="font-digital text-5xl font-bold text-black">
                  {(total - remise).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
              <div className="text-right text-sm space-y-1 w-64">
                <TotalDisplayRow label={t('remise')} value={remise} currency={t('currency')} color="text-orange-400" onClick={() => openCalculator(remise, setRemise)} />
                <TotalDisplayRow label={t('versement')} value={versement} currency={t('currency')} color="text-green-600" onClick={() => openCalculator(versement, setVersement)} />
                <TotalDisplayRow label={t('rendu')} subLabel={t('leReste')} value={rendu} currency={t('currency')} color="text-blue-600" />
                <TotalDisplayRow label={t('reste')} value={reste} currency={t('currency')} color="text-red-600" />
              </div>
              <div className="text-center">
                <div className="text-green-600 font-bold text-2xl">{t('vente').toUpperCase()}</div>
                <div className="text-xs text-gray-500">{t('typeDocument')}</div>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="retour" />
                <label htmlFor="retour">{t('retour')}</label>
              </div>
              <div className="text-sm font-semibold">
                <Clock />
              </div>
            </div>
            <div className="bg-white border rounded-md px-4 py-2">
              <label className="text-sm font-semibold">{t('codeBarre')}</label>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="w-[300px] bg-gray-200 border-l p-2 flex flex-col space-y-2">
            <div className="grid grid-cols-3 gap-2 flex-grow-[2]">
              <NumpadButton>7</NumpadButton>
              <NumpadButton>8</NumpadButton>
              <NumpadButton>9</NumpadButton>
              <NumpadButton>4</NumpadButton>
              <NumpadButton>5</NumpadButton>
              <NumpadButton>6</NumpadButton>
              <NumpadButton>1</NumpadButton>
              <NumpadButton>2</NumpadButton>
              <NumpadButton>3</NumpadButton>
              <NumpadButton><ChevronLeft size={24} className="mx-auto" /></NumpadButton>
              <NumpadButton>0</NumpadButton>
              <NumpadButton>C</NumpadButton>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button className="bg-blue-500 text-white p-2 rounded-md text-center"><span className="text-xs">F2</span> {t('qte')}</button>
              <button className="bg-gray-700 text-white p-2 rounded-md text-center"><span className="text-xs">F3</span> {t('prix')}</button>
            </div>
            <div className="flex justify-around items-center bg-white p-2 rounded-md border">
              <button onClick={() => setIsSuspendedListOpen(true)} className="text-gray-600 hover:text-blue-600 relative" title={t('suspendedSales')}>
                <ShoppingCart size={28} />
                {suspendedSales.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{suspendedSales.length}</span>
                )}
              </button>
              <button className="text-gray-600 hover:text-blue-600"><FileText size={28} /></button>
              <button className="bg-red-500 text-white px-3 py-1 text-sm rounded">{t('supp')}</button>
            </div>
            <input type="text" className="border rounded p-2 w-full" />
            <div className="flex justify-around items-center bg-white p-2 rounded-md border">
              <button className="text-gray-600 hover:text-blue-600"><X size={28} /></button>
              <button onClick={handleSuspendSale} className="text-gray-600 hover:text-blue-600" title={t('suspendSale')}><Pause size={28} /></button>
              <button className="text-gray-600 hover:text-blue-600"><RefreshCw size={28} /></button>
              <button onClick={handleClearCart} className="text-gray-600 hover:text-red-600" title={t('clearCart')}><Trash2 size={28} /></button>
            </div>
            <button onClick={() => setIsSoldProductsOpen(true)} className="w-full bg-gray-300 p-2 rounded-md text-gray-800 font-semibold flex justify-between items-center">{t('produitsVendus')} <ChevronRight size={20} /></button>
            <div className="flex items-center justify-between bg-white p-1 rounded-md border">
              <button><ChevronLeft size={24} /></button>
              <button onClick={() => setIsBonsListOpen(true)} className="font-semibold text-sm">{t('listeDesBons')}</button>
              <button><ChevronRight size={24} /></button>
            </div>
            <div className="bg-white p-2 rounded-md border text-sm">
              <div className="flex items-center justify-between">
                <span className="font-semibold">{t('impression')}</span>
                <button className="text-gray-400"><Printer size={24} /></button>
              </div>
              <div className="flex flex-col space-y-1 mt-2">
                <label className="flex items-center">
                  <input type="checkbox" checked={printOptions.a4} onChange={() => handlePrintOptionChange('a4')} className="mr-2" /> A4
                </label>
                <label className="flex items-center">
                  <input type="checkbox" checked={printOptions.ticket} onChange={() => handlePrintOptionChange('ticket')} className="mr-2" /> {t('ticket')}
                </label>
                <label className="flex items-center">
                  <input type="checkbox" checked={printOptions.br} onChange={() => handlePrintOptionChange('br')} className="mr-2" /> BR <Car size={16} className="inline ml-1" />
                </label>
              </div>
            </div>
            <button onClick={handleFinalizeSale} className="w-full bg-green-500 text-white p-4 rounded-md flex items-center justify-center text-xl font-bold hover:bg-green-600 relative">
              <Check size={28} className="mr-2" />
              <span className="text-xs absolute left-2 top-1">F1</span>
              <span>FAITES</span>
            </button>
          </aside>
        </div>
      </div>
      <CalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
        onSave={handleCalculatorSave}
        initialValue={calculatorConfig?.initialValue || 0}
      />
      <PrintModal 
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        saleData={lastSale}
        printOptions={printOptions}
        initialPreview={initialPrintPreview}
      />
      <BonsListModal
        isOpen={isBonsListOpen}
        onClose={() => setIsBonsListOpen(false)}
        sales={sales}
      />
      <SoldProductsModal
        isOpen={isSoldProductsOpen}
        onClose={() => setIsSoldProductsOpen(false)}
        sales={sales}
      />
      <SuspendedSalesModal
        isOpen={isSuspendedListOpen}
        onClose={() => setIsSuspendedListOpen(false)}
        sales={suspendedSales}
        onLoad={handleLoadSuspendedSale}
        onDelete={removeSuspendedSale}
      />
      <ConfirmationModal
        isOpen={confirmation?.isOpen || false}
        title={confirmation?.title || ''}
        message={confirmation?.message || ''}
        onConfirm={() => confirmation?.onConfirm()}
        onCancel={() => setConfirmation(null)}
      />
    </>
  );
};

const Clock = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);
  return <>{time.toLocaleTimeString()}</>;
}

export default POSPage;
