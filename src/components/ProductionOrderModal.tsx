import React, { useState } from 'react';
import { X, CheckCircle, Plus } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

interface ProductionOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProductionOrderModal: React.FC<ProductionOrderModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);

  if (!isOpen) return null;

  const handleCreate = () => {
    if (product && quantity) {
      alert(`Ordre de fabrication créé pour ${quantity} x ${product}, débutant le ${startDate}`);
      onClose();
    } else {
      alert('Veuillez remplir tous les champs.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-lg shadow-xl flex flex-col">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">{t('createProductionOrder')}</h2>
          <button onClick={onClose} className="p-2 hover:bg-blue-700 rounded-full">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">{t('productToProduce')}</label>
            <select value={product} onChange={e => setProduct(e.target.value)} className="w-full p-2 border border-gray-300 rounded">
              <option value="">-- Choisir un produit --</option>
              <option value="PROD-FINI-01">Produit Fini A</option>
              <option value="PROD-FINI-02">Produit Fini B</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{t('quantityToProduce')}</label>
            <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} className="w-full p-2 border border-gray-300 rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{t('startDate')}</label>
            <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full p-2 border border-gray-300 rounded" />
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-100 p-4 flex justify-end items-center border-t space-x-4">
          <button onClick={onClose} className="px-6 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">
            {t('cancel')}
          </button>
          <button onClick={handleCreate} className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center space-x-2">
            <CheckCircle size={18} />
            <span>{t('create')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductionOrderModal;
