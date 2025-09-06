import React, { useState } from 'react';
import { X, CheckCircle, Search } from 'lucide-react';
import { useLanguage } from '../../../hooks/useLanguage';
import { StockAdjustment } from '../../../types';
import { useAppContext } from '../../../context/AppContext';

interface StockMovementModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'Entrée' | 'Sortie';
}

const StockMovementModal: React.FC<StockMovementModalProps> = ({ isOpen, onClose, type }) => {
  const { t } = useLanguage();
  const { addStockMovement, products } = useAppContext();
  const [productRef, setProductRef] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [reason, setReason] = useState('');

  if (!isOpen) return null;

  const title = type === 'Entrée' ? t('stockIn') : t('stockOut');

  const handleSave = () => {
    const product = products.find(p => p.reference === productRef);
    if (!product) {
      alert('Produit non trouvé');
      return;
    }

    const newMovement: StockAdjustment = {
      id: `SM-${Date.now()}`,
      date: new Date().toLocaleDateString(),
      productRef: product.reference,
      productName: product.designation,
      oldQty: product.quantity,
      newQty: type === 'Entrée' ? product.quantity + quantity : product.quantity - quantity,
      reason: reason,
      user: 'Admin',
    };
    addStockMovement(newMovement);
    // Note: In a real app, you'd also update the product's quantity in the context.
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-lg shadow-xl flex flex-col">
        <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">{title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-blue-700 rounded-full"><X size={20} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">{t('product')}</label>
            <div className="flex">
              <input type="text" value={productRef} onChange={e => setProductRef(e.target.value)} placeholder={t('reference')} className="w-full p-2 border border-gray-300 rounded-l-md" />
              <button className="bg-gray-200 px-4 rounded-r-md"><Search size={18} /></button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{t('quantity')}</label>
            <input type="number" value={quantity} onChange={e => setQuantity(Number(e.target.value))} className="w-full p-2 border border-gray-300 rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{t('reason')}</label>
            <input type="text" value={reason} onChange={e => setReason(e.target.value)} className="w-full p-2 border border-gray-300 rounded" />
          </div>
        </div>
        <div className="bg-gray-100 p-4 flex justify-end items-center border-t space-x-4">
          <button onClick={onClose} className="px-6 py-2 bg-gray-200 rounded hover:bg-gray-300">{t('cancel')}</button>
          <button onClick={handleSave} className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center space-x-2">
            <CheckCircle size={18} /><span>{t('validate')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StockMovementModal;
