import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { X, Check, AlertTriangle } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, title, message, onConfirm, onCancel }) => {
  const { t } = useLanguage();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[120]">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div className="p-4 border-b flex items-center space-x-2">
          <AlertTriangle className="text-yellow-500" />
          <h3 className="text-lg font-bold">{title}</h3>
        </div>
        <div className="p-6">
          <p>{message}</p>
        </div>
        <div className="p-4 bg-gray-50 border-t flex justify-end space-x-4">
          <button onClick={onCancel} className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 flex items-center space-x-2">
            <X size={18} />
            <span>{t('no')}</span>
          </button>
          <button onClick={onConfirm} className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 flex items-center space-x-2">
            <Check size={18} />
            <span>{t('yes')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
