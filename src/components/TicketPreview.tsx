import React from 'react';
import { SavedSale } from '../types';
import { useLanguage } from '../hooks/useLanguage';

interface TicketPreviewProps {
  saleData: SavedSale;
}

const TicketPreview: React.FC<TicketPreviewProps> = ({ saleData }) => {
  const { t } = useLanguage();

  const hr = () => <div className="border-t border-dashed border-black my-2"></div>;

  return (
    <div className="bg-white p-4 max-w-sm mx-auto font-mono text-black text-sm">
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
      <div className="text-center">
        <h2 className="text-lg font-bold">{t('companyName')}</h2>
        <p>Adresse, Ville</p>
        <p>Tel: +213 123 456 789</p>
      </div>
      {hr()}
      <div className="flex justify-between">
        <span>{t('date')}:</span>
        <span>{new Date(saleData.date).toLocaleString()}</span>
      </div>
      <div className="flex justify-between">
        <span>{t('number')}:</span>
        <span>{saleData.invoiceNumber}</span>
      </div>
      <div className="flex justify-between">
        <span>{t('client')}:</span>
        <span>{saleData.client}</span>
      </div>
      {hr()}
      <div>
        <div className="grid grid-cols-12 font-bold">
          <div className="col-span-5">Article</div>
          <div className="col-span-2 text-center">Qte</div>
          <div className="col-span-2 text-right">Prix</div>
          <div className="col-span-3 text-right">Total</div>
        </div>
        {hr()}
        {saleData.items.map(item => (
          <div key={item.id} className="grid grid-cols-12 text-xs">
            <div className="col-span-12">{item.designation}</div>
            <div className="col-span-5"></div>
            <div className="col-span-2 text-center">{item.quantity.toFixed(2)}</div>
            <div className="col-span-2 text-right">{item.prixVente.toFixed(2)}</div>
            <div className="col-span-3 text-right">{item.total.toFixed(2)}</div>
          </div>
        ))}
      </div>
      {hr()}
      <div className="space-y-1">
        <div className="flex justify-between">
          <span>Sous-Total:</span>
          <span>{(saleData.total + saleData.remise).toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>{t('remise')}:</span>
          <span>-{saleData.remise.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-base">
          <span>TOTAL:</span>
          <span>{saleData.total.toFixed(2)}</span>
        </div>
      </div>
      {hr()}
      <div className="space-y-1">
        <div className="flex justify-between">
          <span>{t('versement')}:</span>
          <span>{saleData.versement.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>{t('rendu')}:</span>
          <span>{saleData.rendu.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>{t('reste')}:</span>
          <span>{saleData.reste.toFixed(2)}</span>
        </div>
      </div>
      {hr()}
      <p className="text-center text-xs">{t('thankYou')}</p>
    </div>
  );
};

export default TicketPreview;
