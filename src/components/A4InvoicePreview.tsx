import React from 'react';
import { SavedSale } from '../types';
import { useLanguage } from '../hooks/useLanguage';

interface A4InvoicePreviewProps {
  saleData: SavedSale;
}

const A4InvoicePreview: React.FC<A4InvoicePreviewProps> = ({ saleData }) => {
  const { t, language } = useLanguage();

  return (
    <div className="bg-white p-8 max-w-4xl mx-auto border border-gray-300 shadow-lg">
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .printable-area, .printable-area * {
            visibility: visible;
          }
          .printable-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-blue-600">{t('companyName')}</h1>
          <p>Adresse de l'entreprise, Ville, Code Postal</p>
          <p>Tél: +213 123 456 789</p>
          <p>Email: contact@elfirdaous.dz</p>
        </div>
        <h2 className="text-4xl font-light text-gray-500 uppercase">{t('invoice')}</h2>
      </div>

      {/* Invoice Details */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <h3 className="text-gray-500 font-semibold mb-2">{t('invoiceTo')}:</h3>
          <p className="font-bold">{saleData.client}</p>
          <p>Adresse du client, Ville</p>
        </div>
        <div className="text-right">
          <p><span className="font-semibold">{t('number')}:</span> {saleData.invoiceNumber}</p>
          <p><span className="font-semibold">{t('date')}:</span> {new Date(saleData.date).toLocaleDateString()}</p>
        </div>
      </div>

      {/* Items Table */}
      <table className="w-full mb-8">
        <thead>
          <tr className="bg-gray-800 text-white">
            <th className="p-3 text-left">{t('item')}</th>
            <th className="p-3 text-right">{t('quantity')}</th>
            <th className="p-3 text-right">{t('salePrice')}</th>
            <th className="p-3 text-right">{t('total')}</th>
          </tr>
        </thead>
        <tbody>
          {saleData.items.map(item => (
            <tr key={item.id} className="border-b">
              <td className="p-3">{item.designation}</td>
              <td className="p-3 text-right">{item.quantity.toFixed(2)}</td>
              <td className="p-3 text-right">{item.prixVente.toFixed(2)} {t('currency')}</td>
              <td className="p-3 text-right">{item.total.toFixed(2)} {t('currency')}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="flex justify-end mb-8">
        <div className="w-full max-w-xs space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">{t('subtotal')}:</span>
            <span>{(saleData.total + saleData.remise).toFixed(2)} {t('currency')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">{t('remise')}:</span>
            <span>- {saleData.remise.toFixed(2)} {t('currency')}</span>
          </div>
          <div className="flex justify-between font-bold text-xl border-t pt-2 mt-2">
            <span>{t('grandTotal')}:</span>
            <span className="text-blue-600">{saleData.total.toFixed(2)} {t('currency')}</span>
          </div>
           <div className="flex justify-between">
            <span className="text-gray-600">{t('versement')}:</span>
            <span>{saleData.versement.toFixed(2)} {t('currency')}</span>
          </div>
           <div className="flex justify-between">
            <span className="text-gray-600">{t('rendu')}:</span>
            <span>{saleData.rendu.toFixed(2)} {t('currency')}</span>
          </div>
           <div className="flex justify-between">
            <span className="text-gray-600">{t('reste')}:</span>
            <span>{saleData.reste.toFixed(2)} {t('currency')}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-gray-500 text-sm border-t pt-4">
        <p>{t('thankYou')}</p>
        <p>Termes et conditions applicables.</p>
      </div>
    </div>
  );
};

export default A4InvoicePreview;
