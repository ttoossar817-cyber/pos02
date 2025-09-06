import React, { useState } from 'react';
import { Plus, Edit, Trash2, Copy, X, Check } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { Variant } from '../types';
import VariantDetailModal from './VariantDetailModal';

interface VariantsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (variants: Variant[]) => void;
  initialVariants: Variant[];
}

const VariantsModal: React.FC<VariantsModalProps> = ({ isOpen, onClose, onSave, initialVariants }) => {
  const { t, language } = useLanguage();
  const [variants, setVariants] = useState<Variant[]>(initialVariants);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [variantToEdit, setVariantToEdit] = useState<Variant | null>(null);

  if (!isOpen) return null;

  const handleAddNew = () => {
    setVariantToEdit(null);
    setIsDetailModalOpen(true);
  };

  const handleEdit = () => {
    const selected = variants.find(v => v.id === selectedVariantId);
    if (selected) {
        setVariantToEdit(selected);
        setIsDetailModalOpen(true);
    }
  };

  const handleSaveVariantDetail = (variantDetail: Variant) => {
    const exists = variants.some(v => v.id === variantDetail.id);
    if (exists) {
        setVariants(variants.map(v => v.id === variantDetail.id ? variantDetail : v));
    } else {
        setVariants([...variants, variantDetail]);
    }
    setIsDetailModalOpen(false);
  };

  const handleRemoveVariant = () => {
    if (selectedVariantId) {
      setVariants(variants.filter(v => v.id !== selectedVariantId));
      setSelectedVariantId(null);
    }
  };

  const handleDuplicateVariant = () => {
    const selectedVariant = variants.find(v => v.id === selectedVariantId);
    if (selectedVariant) {
      const duplicatedVariant: Variant = {
        ...selectedVariant,
        id: new Date().toISOString(),
        libelle: `${selectedVariant.libelle} (copie)`,
      };
      setVariants([...variants, duplicatedVariant]);
      setSelectedVariantId(duplicatedVariant.id);
    }
  };

  const handleInputChange = (id: string, field: keyof Omit<Variant, 'id'>, value: string) => {
    setVariants(variants.map(v => v.id === id ? { ...v, [field]: value } : v));
  };

  const handleConfirmSave = () => {
    onSave(variants);
    onClose();
  };

  const totalPurchaseValue = variants.reduce((sum, v) => sum + ((parseFloat(v.prixAchat) || 0) * (parseFloat(v.qte) || 0)), 0);
  const totalSaleValue = variants.reduce((sum, v) => sum + ((parseFloat(v.prixVente) || 0) * (parseFloat(v.qte) || 0)), 0);


  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[60]">
        <div className="bg-white w-[80%] max-w-4xl h-[80%] rounded-lg shadow-xl flex flex-col">
          {/* Header */}
          <div className="p-4 bg-gray-100 border-b flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800">
              {language === 'ar' ? 'المتغيرات والأحجام' : 'Variantes et Tailles'}
            </h2>
            <div className="flex space-x-2">
              <button onClick={handleAddNew} className="flex items-center space-x-1 px-3 py-2 bg-cyan-500 text-white rounded text-sm hover:bg-cyan-600">
                <Plus size={16} />
                <span>{language === 'ar' ? 'جديد' : 'Nouveau'}</span>
              </button>
              <button onClick={handleEdit} disabled={!selectedVariantId} className="flex items-center space-x-1 px-3 py-2 bg-cyan-500 text-white rounded text-sm hover:bg-cyan-600 disabled:bg-gray-400">
                <Edit size={16} />
                <span>{language === 'ar' ? 'تعديل' : 'Modifier'}</span>
              </button>
              <button onClick={handleRemoveVariant} disabled={!selectedVariantId} className="flex items-center space-x-1 px-3 py-2 bg-cyan-500 text-white rounded text-sm hover:bg-cyan-600 disabled:bg-gray-400">
                <Trash2 size={16} />
                <span>{language === 'ar' ? 'حذف' : 'Supprimer'}</span>
              </button>
              <button onClick={handleDuplicateVariant} disabled={!selectedVariantId} className="flex items-center space-x-1 px-3 py-2 bg-cyan-500 text-white rounded text-sm hover:bg-cyan-600 disabled:bg-gray-400">
                <Copy size={16} />
                <span>{language === 'ar' ? 'تكرار' : 'Dupliquer'}</span>
              </button>
            </div>
          </div>

          {/* Table Content */}
          <div className="flex-1 overflow-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-cyan-500 text-white">
                <tr>
                  <th className="p-2 text-left w-12">N°</th>
                  <th className="p-2 text-left">{language === 'ar' ? 'التسمية' : 'Libelle'}</th>
                  <th className="p-2 text-right w-24">{language === 'ar' ? 'الكمية' : 'Qté'}</th>
                  <th className="p-2 text-right w-32">{language === 'ar' ? 'سعر الشراء' : 'Prix d\'achat'}</th>
                  <th className="p-2 text-right w-32">{language === 'ar' ? 'سعر البيع' : 'Prix de vente'}</th>
                  <th className="p-2 text-center w-32">{language === 'ar' ? 'انتهاء الصلاحية' : 'Péremption'}</th>
                </tr>
              </thead>
              <tbody>
                {variants.length > 0 ? (
                  variants.map((variant, index) => (
                    <tr 
                      key={variant.id} 
                      onClick={() => setSelectedVariantId(variant.id)}
                      onDoubleClick={handleEdit}
                      className={`cursor-pointer hover:bg-cyan-50 ${selectedVariantId === variant.id ? 'bg-cyan-100' : 'odd:bg-white even:bg-gray-50'}`}
                    >
                      <td className="p-1 text-center">{index + 1}</td>
                      <td className="p-1">
                        <input type="text" value={variant.libelle} onChange={(e) => handleInputChange(variant.id, 'libelle', e.target.value)} className="w-full bg-transparent p-1 border border-transparent focus:border-cyan-500 focus:bg-white rounded outline-none" />
                      </td>
                      <td className="p-1">
                        <input type="text" value={variant.qte} onChange={(e) => handleInputChange(variant.id, 'qte', e.target.value)} className="w-full bg-transparent p-1 border border-transparent focus:border-cyan-500 focus:bg-white rounded outline-none text-right" />
                      </td>
                      <td className="p-1">
                        <input type="text" value={variant.prixAchat} onChange={(e) => handleInputChange(variant.id, 'prixAchat', e.target.value)} className="w-full bg-transparent p-1 border border-transparent focus:border-cyan-500 focus:bg-white rounded outline-none text-right" />
                      </td>
                      <td className="p-1">
                        <input type="text" value={variant.prixVente} onChange={(e) => handleInputChange(variant.id, 'prixVente', e.target.value)} className="w-full bg-transparent p-1 border border-transparent focus:border-cyan-500 focus:bg-white rounded outline-none text-right" />
                      </td>
                      <td className="p-1">
                        <input type="date" value={variant.peremption} onChange={(e) => handleInputChange(variant.id, 'peremption', e.target.value)} className="w-full bg-transparent p-1 border border-transparent focus:border-cyan-500 focus:bg-white rounded outline-none text-center" />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center text-gray-500 p-8">
                      {language === 'ar' ? 'لا توجد متغيرات. انقر على "جديد" للبدء.' : 'Aucune variante. Cliquez sur "Nouveau" pour commencer.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="p-4 bg-gray-100 border-t flex items-center justify-between">
            <div className="text-sm font-medium">
              <span>{language === 'ar' ? 'المجموع' : 'Somme'}: </span>
              <span className="text-blue-600">{language === 'ar' ? 'شراء' : 'Achat'}: {totalPurchaseValue.toFixed(2)} {t('currency')}</span>
              <span className="mx-2">|</span>
              <span className="text-green-600">{language === 'ar' ? 'بيع' : 'Vente'}: {totalSaleValue.toFixed(2)} {t('currency')}</span>
            </div>
            <div className="flex space-x-4">
              <button onClick={onClose} className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700">
                <X size={24} />
              </button>
              <button onClick={handleConfirmSave} className="p-2 bg-green-600 text-white rounded-full hover:bg-green-700">
                <Check size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <VariantDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        onSave={handleSaveVariantDetail}
        variantToEdit={variantToEdit}
      />
    </>
  );
};

export default VariantsModal;
