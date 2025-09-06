import React from 'react';
import { SaleItem } from '../types';
import { useLanguage } from '../hooks/useLanguage';
import { useAppContext } from '../context/AppContext';

const SalesTable: React.FC = () => {
  const { t, language } = useLanguage();
  const { sales } = useAppContext();

  const items: SaleItem[] = sales.flatMap(sale => 
    sale.items.map(cartItem => ({
      id: cartItem.id,
      designation: cartItem.designation,
      quantity: cartItem.quantity,
      unitPrice: cartItem.prixVente,
      total: cartItem.total,
      profit: cartItem.total * 0.2, // Simplified
      date: new Date(sale.date).toLocaleDateString(),
      invoiceNumber: sale.invoiceNumber,
      client: sale.client,
    }))
  );
  
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => sum + item.total, 0);
  const totalProfit = items.reduce((sum, item) => sum + item.profit, 0);

  return (
    <div className={`bg-white ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-teal-600 text-white">
              <th className="p-3 text-left border-r border-teal-500">
                <div className="flex items-center">
                  <span>{t('designation')}</span>
                  <span className="ml-2">⚡</span>
                </div>
              </th>
              <th className="p-3 text-center border-r border-teal-500">
                <div className="flex items-center justify-center">
                  <span>{t('quantity')}</span>
                  <span className="ml-2">⚡</span>
                </div>
              </th>
              <th className="p-3 text-center border-r border-teal-500">
                <div className="flex items-center justify-center">
                  <span>{t('salePrice')}</span>
                  <span className="ml-2">⚡</span>
                </div>
              </th>
              <th className="p-3 text-center border-r border-teal-500">
                <div className="flex items-center justify-center">
                  <span>{t('total')}</span>
                  <span className="ml-2">⚡</span>
                </div>
              </th>
              <th className="p-3 text-center border-r border-teal-500">
                <div className="flex items-center justify-center">
                  <span>{t('profit')}</span>
                  <span className="ml-2">⚡</span>
                </div>
              </th>
              <th className="p-3 text-center border-r border-teal-500">
                <div className="flex items-center justify-center">
                  <span>{t('date')}</span>
                  <span className="ml-2">⚡</span>
                </div>
              </th>
              <th className="p-3 text-center border-r border-teal-500">
                <div className="flex items-center justify-center">
                  <span>{t('number')}</span>
                  <span className="ml-2">⚡</span>
                </div>
              </th>
              <th className="p-3 text-center">
                <div className="flex items-center justify-center">
                  <span>{t('client')}</span>
                  <span className="ml-2">⚡</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={item.id} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                <td className="p-3">
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-2">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <span className="text-sm">{item.designation}</span>
                  </div>
                </td>
                <td className="p-3 text-center text-sm">{item.quantity.toFixed(2)}</td>
                <td className="p-3 text-center text-sm">{item.unitPrice.toFixed(2)} {t('currency')}</td>
                <td className="p-3 text-center text-sm font-medium">{item.total.toFixed(2)} {t('currency')}</td>
                <td className="p-3 text-center text-sm text-green-600">{item.profit.toFixed(2)} {t('currency')}</td>
                <td className="p-3 text-center text-sm">{item.date}</td>
                <td className="p-3 text-center text-sm">{item.invoiceNumber}</td>
                <td className="p-3 text-center text-sm">{item.client}</td>
              </tr>
            ))}
            <tr className="bg-gray-100 font-semibold">
              <td className="p-3">{t('sum')}</td>
              <td className="p-3 text-center">{totalQuantity.toFixed(2)}</td>
              <td className="p-3 text-center">-</td>
              <td className="p-3 text-center">{totalAmount.toFixed(2)} {t('currency')}</td>
              <td className="p-3 text-center text-green-600">{totalProfit.toFixed(2)} {t('currency')}</td>
              <td className="p-3 text-center">-</td>
              <td className="p-3 text-center">-</td>
              <td className="p-3 text-center">-</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesTable;
