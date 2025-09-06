import React, { useState } from 'react';
import { X, Plus, Trash2, CheckCircle, Search } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { CartItem } from '../types';

interface AchatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AchatModal: React.FC<AchatModalProps> = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const [supplier, setSupplier] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [items, setItems] = useState<Partial<CartItem>[]>([]);

  if (!isOpen) return null;

  const handleAddItem = () => {
    setItems([...items, { designation: '', quantity: 1, prixVente: 0, total: 0 }]);
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };
  
  const handleSave = () => {
    console.log({ supplier, invoiceNumber, items });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-4xl rounded-lg shadow-xl flex flex-col">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">{t('newPurchase')}</h2>
          <button onClick={onClose} className="p-2 hover:bg-blue-700 rounded-full">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 overflow-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">{t('supplier')}</label>
              <input type="text" value={supplier} onChange={e => setSupplier(e.target.value)} className="w-full p-2 border border-gray-300 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">{t('number')} {t('invoice')}</label>
              <input type="text" value={invoiceNumber} onChange={e => setInvoiceNumber(e.target.value)} className="w-full p-2 border border-gray-300 rounded" />
            </div>
             <div>
              <label className="block text-sm font-medium mb-1">{t('date')}</label>
              <input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="w-full p-2 border border-gray-300 rounded" />
            </div>
          </div>

          {/* Items Table */}
          <div className="border rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 text-left w-10"></th>
                  <th className="p-2 text-left">{t('designation')}</th>
                  <th className="p-2 text-right w-24">{t('quantity')}</th>
                  <th className="p-2 text-right w-32">{t('purchasePrice')}</th>
                  <th className="p-2 text-right w-32">{t('total')}</th>
                  <th className="p-2 text-center w-12"></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-2">
                        <button className="text-gray-500 hover:text-blue-600"><Search size={16}/></button>
                    </td>
                    <td className="p-2"><input type="text" className="w-full p-1 border rounded" placeholder={t('designation')} /></td>
                    <td className="p-2"><input type="number" className="w-full p-1 border rounded text-right" defaultValue={1} /></td>
                    <td className="p-2"><input type="number" className="w-full p-1 border rounded text-right" defaultValue={0} /></td>
                    <td className="p-2"><input type="number" className="w-full p-1 border rounded text-right bg-gray-100" readOnly /></td>
                    <td className="p-2 text-center">
                      <button onClick={() => handleRemoveItem(index)} className="text-red-500 hover:text-red-700">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-2">
              <button onClick={handleAddItem} className="flex items-center space-x-1 text-sm text-blue-600 hover:underline">
                <Plus size={16} />
                <span>{t('add')} {t('item')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-100 p-4 flex justify-end items-center border-t space-x-4">
            <button onClick={onClose} className="px-6 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">
              {t('cancel')}
            </button>
            <button onClick={handleSave} className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center space-x-2">
              <CheckCircle size={18} />
              <span>{t('add')}</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default AchatModal;
