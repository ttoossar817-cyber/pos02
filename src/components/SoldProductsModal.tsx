import React, { useMemo } from 'react';
import { X, Package } from 'lucide-react';
import { SavedSale, CartItem } from '../types';
import { useLanguage } from '../hooks/useLanguage';

interface SoldProductsModalProps {
  isOpen: boolean;
  onClose: () => void;
  sales: SavedSale[];
}

interface AggregatedProduct {
  id: string;
  designation: string;
  totalQuantity: number;
  totalRevenue: number;
}

const SoldProductsModal: React.FC<SoldProductsModalProps> = ({ isOpen, onClose, sales }) => {
  const { t } = useLanguage();

  const aggregatedData = useMemo(() => {
    const productMap = new Map<string, AggregatedProduct>();

    sales.forEach(sale => {
      sale.items.forEach(item => {
        const existing = productMap.get(item.reference);
        if (existing) {
          existing.totalQuantity += item.quantity;
          existing.totalRevenue += item.total;
        } else {
          productMap.set(item.reference, {
            id: item.reference,
            designation: item.designation,
            totalQuantity: item.quantity,
            totalRevenue: item.total,
          });
        }
      });
    });

    return Array.from(productMap.values());
  }, [sales]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[110]">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-5xl h-[90vh] flex flex-col">
        <div className="p-4 bg-gray-100 border-b flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-800">{t('soldProducts')}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200">
            <X size={24} />
          </button>
        </div>
        <div className="flex-1 overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-gray-200">
              <tr>
                <th className="p-3 text-left">{t('reference')}</th>
                <th className="p-3 text-left">{t('designation')}</th>
                <th className="p-3 text-right">{t('quantity')}</th>
                <th className="p-3 text-right">{t('revenue')}</th>
              </tr>
            </thead>
            <tbody>
              {aggregatedData.length > 0 ? (
                aggregatedData.map(product => (
                  <tr key={product.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{product.id}</td>
                    <td className="p-3">{product.designation}</td>
                    <td className="p-3 text-right">{product.totalQuantity.toFixed(2)}</td>
                    <td className="p-3 text-right font-semibold">{product.totalRevenue.toFixed(2)} {t('currency')}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center p-8 text-gray-500">
                    <div className="flex flex-col items-center">
                        <Package size={48} className="mb-2 text-gray-400" />
                        <span>{t('noDataAvailable')}</span>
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

export default SoldProductsModal;
