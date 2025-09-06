import React from 'react';
import { X, Download, Trash2, ShoppingCart } from 'lucide-react';
import { SavedSale } from '../types';
import { useLanguage } from '../hooks/useLanguage';

interface SuspendedSalesModalProps {
  isOpen: boolean;
  onClose: () => void;
  sales: SavedSale[];
  onLoad: (saleId: string) => void;
  onDelete: (saleId: string) => void;
}

const SuspendedSalesModal: React.FC<SuspendedSalesModalProps> = ({ isOpen, onClose, sales, onLoad, onDelete }) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[110]">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl h-[70vh] flex flex-col">
        <div className="p-4 bg-gray-100 border-b flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-800">{t('suspendedSales')}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200">
            <X size={24} />
          </button>
        </div>
        <div className="flex-1 overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-gray-200">
              <tr>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Client</th>
                <th className="p-3 text-right">Items</th>
                <th className="p-3 text-right">Total</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sales.length > 0 ? (
                sales.map(sale => (
                  <tr key={sale.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{new Date(sale.date).toLocaleTimeString()}</td>
                    <td className="p-3">{sale.client}</td>
                    <td className="p-3 text-right">{sale.items.length}</td>
                    <td className="p-3 text-right font-semibold">{sale.total.toFixed(2)} {t('currency')}</td>
                    <td className="p-3 text-center space-x-2">
                      <button onClick={() => onLoad(sale.id)} className="text-green-600 hover:text-green-800" title={t('loadSale')}>
                        <Download size={18} />
                      </button>
                      <button onClick={() => onDelete(sale.id)} className="text-red-600 hover:text-red-800" title={t('delete')}>
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center p-8 text-gray-500">
                    <div className="flex flex-col items-center">
                      <ShoppingCart size={48} className="mb-2 text-gray-400" />
                      <span>{t('noSuspendedSales')}</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SuspendedSalesModal;
