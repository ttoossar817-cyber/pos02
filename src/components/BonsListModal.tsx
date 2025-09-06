import React from 'react';
import { X, Eye } from 'lucide-react';
import { SavedSale } from '../types';
import { useLanguage } from '../hooks/useLanguage';

interface BonsListModalProps {
  isOpen: boolean;
  onClose: () => void;
  sales: SavedSale[];
}

const BonsListModal: React.FC<BonsListModalProps> = ({ isOpen, onClose, sales }) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[110]">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-5xl h-[90vh] flex flex-col">
        <div className="p-4 bg-gray-100 border-b flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-800">{t('salesList')}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200">
            <X size={24} />
          </button>
        </div>
        <div className="flex-1 overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-gray-200">
              <tr>
                <th className="p-3 text-left">{t('number')}</th>
                <th className="p-3 text-left">{t('date')}</th>
                <th className="p-3 text-left">{t('client')}</th>
                <th className="p-3 text-right">{t('total')}</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sales.length > 0 ? (
                sales.map(sale => (
                  <tr key={sale.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{sale.invoiceNumber}</td>
                    <td className="p-3">{new Date(sale.date).toLocaleString()}</td>
                    <td className="p-3">{sale.client}</td>
                    <td className="p-3 text-right font-semibold">{sale.total.toFixed(2)} {t('currency')}</td>
                    <td className="p-3 text-center">
                      <button className="text-blue-600 hover:text-blue-800"><Eye size={18} /></button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center p-8 text-gray-500">{t('noDataAvailable')}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BonsListModal;
