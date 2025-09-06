import React from 'react';
import { X, CheckCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

interface TourneeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TourneeModal: React.FC<TourneeModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-lg shadow-xl flex flex-col">
        <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">{t('newTournee')}</h2>
          <button onClick={onClose} className="p-2 hover:bg-blue-700 rounded-full"><X size={20} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">{t('chauffeur')}</label>
              <select className="w-full p-2 border border-gray-300 rounded">
                <option>Choisir un chauffeur</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">{t('camion')}</label>
              <select className="w-full p-2 border border-gray-300 rounded">
                <option>Choisir un camion</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{t('date')}</label>
            <input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="w-full p-2 border border-gray-300 rounded" />
          </div>
           <div>
            <label className="block text-sm font-medium mb-1">{t('status')}</label>
            <select className="w-full p-2 border border-gray-300 rounded">
                <option>Prévue</option>
                <option>En cours</option>
                <option>Terminée</option>
                <option>Annulée</option>
            </select>
          </div>
        </div>
        <div className="bg-gray-100 p-4 flex justify-end items-center border-t space-x-4">
          <button onClick={onClose} className="px-6 py-2 bg-gray-200 rounded hover:bg-gray-300">{t('cancel')}</button>
          <button onClick={onClose} className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center space-x-2">
            <CheckCircle size={18} /><span>{t('add')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TourneeModal;
