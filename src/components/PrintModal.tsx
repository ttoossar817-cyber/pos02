import React, { useState, useEffect } from 'react';
import { X, Printer, FileText, Ticket, Undo } from 'lucide-react';
import { SavedSale } from '../types';
import { useLanguage } from '../hooks/useLanguage';
import A4InvoicePreview from './A4InvoicePreview';
import TicketPreview from './TicketPreview';
import BRPreview from './BRPreview';

interface PrintModalProps {
  isOpen: boolean;
  onClose: () => void;
  saleData: SavedSale | null;
  printOptions: { a4: boolean; ticket: boolean; br: boolean; };
  initialPreview: 'A4' | 'Ticket' | 'BR' | null;
}

const PrintModal: React.FC<PrintModalProps> = ({ isOpen, onClose, saleData, printOptions, initialPreview }) => {
  const { t } = useLanguage();
  const [preview, setPreview] = useState<'A4' | 'Ticket' | 'BR' | null>(null);

  useEffect(() => {
    if (isOpen) {
      setPreview(initialPreview);
    } else {
      // Reset state when modal is closed to show options next time.
      const timer = setTimeout(() => setPreview(null), 300); // Delay to allow fade-out
      return () => clearTimeout(timer);
    }
  }, [isOpen, initialPreview]);

  if (!isOpen || !saleData) return null;

  const handlePrint = () => {
    window.print();
  };

  const renderPreview = () => {
    switch (preview) {
      case 'A4':
        return <A4InvoicePreview saleData={saleData} />;
      case 'Ticket':
        return <TicketPreview saleData={saleData} />;
      case 'BR':
        return <BRPreview saleData={saleData} />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[110]">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl h-[90vh] flex flex-col">
        <div className="p-4 bg-gray-100 border-b flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-800">{preview ? t('preview') : t('printOptions')}</h2>
          <div>
            {preview && (
              <button onClick={handlePrint} className="px-4 py-2 bg-blue-600 text-white rounded-md flex items-center space-x-2 hover:bg-blue-700 mr-4">
                <Printer size={18} />
                <span>{t('print')}</span>
              </button>
            )}
            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200">
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4">
          {!preview ? (
            <div className="flex flex-col items-center justify-center h-full space-y-6">
              <h3 className="text-2xl font-semibold">Vente finalisée avec succès!</h3>
              <p className="text-gray-600">Veuillez choisir un format d'impression.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-2xl">
                {printOptions.a4 && (
                  <button onClick={() => setPreview('A4')} className="p-8 bg-blue-500 text-white rounded-lg flex flex-col items-center justify-center space-y-2 hover:bg-blue-600 transition-transform transform hover:scale-105">
                    <FileText size={48} />
                    <span className="text-xl font-bold">A4</span>
                  </button>
                )}
                {printOptions.ticket && (
                  <button onClick={() => setPreview('Ticket')} className="p-8 bg-green-500 text-white rounded-lg flex flex-col items-center justify-center space-y-2 hover:bg-green-600 transition-transform transform hover:scale-105">
                    <Ticket size={48} />
                    <span className="text-xl font-bold">{t('ticket')}</span>
                  </button>
                )}
                {printOptions.br && (
                  <button onClick={() => setPreview('BR')} className="p-8 bg-orange-500 text-white rounded-lg flex flex-col items-center justify-center space-y-2 hover:bg-orange-600 transition-transform transform hover:scale-105">
                    <Undo size={48} />
                    <span className="text-xl font-bold">BR</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="printable-area">
              {renderPreview()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PrintModal;
