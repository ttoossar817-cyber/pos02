import React, { useState, useEffect, useRef } from 'react';
import { X, Check, Plus, Calendar, Upload } from 'lucide-react';
import { Variant, SpecialPrice } from '../types';

interface VariantDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (variant: Variant) => void;
  variantToEdit: Variant | null;
}

const defaultVariant: Omit<Variant, 'id'> = {
  libelle: '',
  qte: '0.00',
  prixAchat: '0.00',
  prixVente: '0.00',
  peremption: '',
  ecart: '0.00',
  reference: '',
  codebarrelot: '',
  specialPrices: [],
  image: null,
};

const VariantDetailModal: React.FC<VariantDetailModalProps> = ({ isOpen, onClose, onSave, variantToEdit }) => {
  const [variant, setVariant] = useState<Variant>(
    variantToEdit || { id: new Date().toISOString(), ...defaultVariant }
  );
  const [specialPrices, setSpecialPrices] = useState<SpecialPrice[]>(variantToEdit?.specialPrices || [{ id: '1', name: 'special', price: '0.00' }]);
  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (variantToEdit) {
      setVariant(variantToEdit);
      setSpecialPrices(variantToEdit.specialPrices || [{ id: '1', name: 'special', price: '0.00' }]);
    } else {
      setVariant({ id: new Date().toISOString(), ...defaultVariant });
      setSpecialPrices([{ id: '1', name: 'special', price: '0.00' }]);
    }
  }, [variantToEdit, isOpen]);

  if (!isOpen) return null;

  const handleInputChange = (field: keyof Variant, value: string) => {
    setVariant(prev => ({ ...prev, [field]: value }));
  };
  
  const handleSpecialPriceChange = (id: string, field: 'name' | 'price', value: string) => {
    setSpecialPrices(prev =>
      prev.map(p => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  const handleRefAuto = () => {
    handleInputChange('reference', `REF-VAR-${Date.now().toString().slice(-5)}`);
  };

  const handleCBAuto = () => {
    handleInputChange('codebarrelot', `CB-VAR-${Date.now().toString().slice(-8)}`);
  };

  const handleAddSpecialPrice = () => {
    setSpecialPrices(prev => [...prev, { id: new Date().toISOString(), name: '', price: '0.00' }]);
  };

  const handleRemoveSpecialPrice = (id: string) => {
    setSpecialPrices(prev => prev.filter(p => p.id !== id));
  };
  
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleInputChange('image', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onSave({ ...variant, specialPrices });
  };

  const FieldSet: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
    <fieldset className="border border-gray-400 p-2 rounded-md">
      <legend className="text-sm px-1 text-gray-600 -translate-y-1">{label}</legend>
      {children}
    </fieldset>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[70]">
      <div className="bg-gray-200 w-[700px] rounded-lg shadow-2xl flex flex-col">
        <div className="p-3 bg-gray-100 border-b">
          <h3 className="font-bold text-gray-700">Variantes de produit (taille, couleur...) sur Dolisoft PRO</h3>
        </div>

        <div className="p-4 grid grid-cols-3 gap-4">
          {/* Left and Middle Column */}
          <div className="col-span-2 grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <FieldSet label="VARIANTE / LOT">
                <input type="text" value={variant.libelle} onChange={e => handleInputChange('libelle', e.target.value)} className="w-full bg-transparent outline-none p-1" placeholder="XXL-XL-L-S-42-41-40-Noir-Rouge-Bleu..." />
              </FieldSet>
            </div>
            <div>
              <FieldSet label="PRIX D'ACHAT">
                <input type="text" value={variant.prixAchat} onChange={e => handleInputChange('prixAchat', e.target.value)} className="w-full bg-transparent outline-none p-1 text-right" />
              </FieldSet>
            </div>
            <div>
              <FieldSet label="PRIX DE VENTE">
                <input type="text" value={variant.prixVente} onChange={e => handleInputChange('prixVente', e.target.value)} className="w-full bg-transparent outline-none p-1 text-right" />
              </FieldSet>
            </div>
            <div className="col-span-2">
              <FieldSet label="Reference">
                <div className="flex">
                  <input type="text" value={variant.reference || ''} onChange={e => handleInputChange('reference', e.target.value)} className="w-full bg-transparent outline-none p-1" />
                  <button onClick={handleRefAuto} className="text-xs bg-gray-600 text-white px-2 rounded-sm">Ref auto</button>
                </div>
              </FieldSet>
            </div>
            <div className="col-span-2">
              <FieldSet label="Codebarrelot">
                <div className="flex">
                  <input type="text" value={variant.codebarrelot || ''} onChange={e => handleInputChange('codebarrelot', e.target.value)} className="w-full bg-transparent outline-none p-1" />
                  <button onClick={handleCBAuto} className="text-xs bg-gray-600 text-white px-2 rounded-sm">CB Auto</button>
                </div>
              </FieldSet>
            </div>
            <div className="col-span-2 bg-cyan-500 text-white font-bold p-2 text-center">Prix de vente</div>
            <div className="col-span-2 -mt-4">
              {specialPrices.map(sp => (
                <div key={sp.id} className="grid grid-cols-3 gap-2 items-center p-1 bg-gray-100 border-b">
                  <input 
                    type="text" 
                    value={sp.name} 
                    onChange={(e) => handleSpecialPriceChange(sp.id, 'name', e.target.value)}
                    className="col-span-2 bg-transparent outline-none p-1" 
                    placeholder="Nom du prix" 
                  />
                  <div className="flex items-center">
                    <input 
                      type="text" 
                      value={sp.price} 
                      onChange={(e) => handleSpecialPriceChange(sp.id, 'price', e.target.value)}
                      className="w-full bg-transparent outline-none p-1 text-right" 
                    />
                    <button onClick={() => handleRemoveSpecialPrice(sp.id)} className="ml-2 text-red-500">X</button>
                  </div>
                </div>
              ))}
              <div className="flex justify-end mt-1">
                <button onClick={handleAddSpecialPrice} className="w-8 h-8 bg-green-500 text-white rounded flex items-center justify-center">+</button>
              </div>
            </div>
            <div className="col-span-2">
              <FieldSet label="DATE DE PEREMPTION">
                <div className="flex items-center">
                  <input type="date" value={variant.peremption} onChange={e => handleInputChange('peremption', e.target.value)} className="w-full bg-transparent outline-none p-1" />
                  <Calendar size={16} className="text-gray-500" />
                </div>
              </FieldSet>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <FieldSet label="QUANTITE">
                <input type="text" value={variant.qte} onChange={e => handleInputChange('qte', e.target.value)} className="w-full bg-transparent outline-none p-1 text-right" />
              </FieldSet>
            </div>
            <div>
              <FieldSet label="Ecart">
                <input type="text" value={variant.ecart || ''} onChange={e => handleInputChange('ecart', e.target.value)} className="w-full bg-transparent outline-none p-1 text-right" />
              </FieldSet>
            </div>
            <div
              onClick={() => imageInputRef.current?.click()}
              className="w-full h-40 border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center cursor-pointer bg-white relative"
            >
              <input type="file" ref={imageInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
              {variant.image ? (
                <>
                  <img src={variant.image} alt="Variant" className="max-w-full max-h-full object-contain" />
                  <button onClick={(e) => { e.stopPropagation(); handleInputChange('image', ''); }} className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">X</button>
                </>
              ) : (
                <div className="text-center text-gray-500">
                  <Upload size={32} />
                  <p className="text-sm">Image</p>
                </div>
              )}
            </div>
            <div className="flex justify-end space-x-4 mt-4">
              <button onClick={onClose} className="text-red-500 hover:text-red-700">
                <X size={64} />
              </button>
              <button onClick={handleSave} className="text-green-500 hover:text-green-700">
                <Check size={64} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VariantDetailModal;
