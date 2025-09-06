import React, { useState, useRef } from 'react';
import { X, Plus, Trash2, CheckCircle, Play, BarChart3, RefreshCw, Upload, Calculator, Minus } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import VariantsModal from './VariantsModal';
import { Variant, POSProduct } from '../types';
import { useAppContext } from '../context/AppContext';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const { addProduct } = useAppContext();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    reference: '',
    nom: '',
    codeBarre: '',
    famille: '',
    prixAchat: '0.00',
    marge: '0.00',
    margeDA: '0.00',
    prixVente: '0.00',
    unite: 'Pièce',
    tva: '19.00',
    prixVenteTTC: '0.00',
    // Production fields
    gestionStock: true,
    produitSemiFini: false,
    produitFini: true,
    quantite: '0.00',
    qteAlerte: '0.00',
    alertePeremption: '0',
    // Specs
    spec1: '',
    spec2: '',
    spec3: '',
    // Colisage
    prixColis: '0.00',
    qteColis: '1.00',
    qteColis2: '0.00',
    codeBarreColis: ''
  });

  const [barCodes, setBarCodes] = useState<string[]>([]);
  const [newBarCode, setNewBarCode] = useState('');
  const [productImage, setProductImage] = useState<string | null>(null);
  const [tarifs, setTarifs] = useState([
    { type: 'Gros', pourcentage: '10.00', prix: '0.00' },
    { type: 'Demi gros', pourcentage: '12.00', prix: '0.00' },
    { type: 'Super gros', pourcentage: '8.00', prix: '0.00' }
  ]);
  const [isVariantsModalOpen, setIsVariantsModalOpen] = useState(false);
  const [variants, setVariants] = useState<Variant[]>([]);

  if (!isOpen) return null;

  // Generate automatic reference
  const generateAutoRef = () => {
    const timestamp = Date.now().toString().slice(-6);
    const newRef = `REF${timestamp}`;
    setFormData(prev => ({ ...prev, reference: newRef }));
  };

  // Generate automatic barcode
  const generateAutoBarcode = () => {
    const timestamp = Date.now().toString();
    const newBarcode = `${timestamp.slice(-12)}`;
    setFormData(prev => ({ ...prev, codeBarre: newBarcode }));
  };

  // Calculate margin and selling price
  const calculateMargin = () => {
    const prixAchat = parseFloat(formData.prixAchat) || 0;
    const prixVente = parseFloat(formData.prixVente) || 0;
    
    if (prixAchat > 0) {
      const marge = ((prixVente - prixAchat) / prixAchat) * 100;
      const margeDA = prixVente - prixAchat;
      
      setFormData(prev => ({
        ...prev,
        marge: marge.toFixed(2),
        margeDA: margeDA.toFixed(2)
      }));
    }
  };

  // Calculate selling price from margin
  const calculatePriceFromMargin = () => {
    const prixAchat = parseFloat(formData.prixAchat) || 0;
    const marge = parseFloat(formData.marge) || 0;
    
    if (prixAchat > 0 && marge > 0) {
      const prixVente = prixAchat * (1 + marge / 100);
      setFormData(prev => ({
        ...prev,
        prixVente: prixVente.toFixed(2)
      }));
      calculateTTC();
    }
  };

  // Calculate TTC price
  const calculateTTC = () => {
    const prixVente = parseFloat(formData.prixVente) || 0;
    const tva = parseFloat(formData.tva) || 0;
    const prixTTC = prixVente * (1 + tva / 100);
    
    setFormData(prev => ({
      ...prev,
      prixVenteTTC: prixTTC.toFixed(2)
    }));
  };

  // Update tarifs when price changes
  const updateTarifs = () => {
    const prixVente = parseFloat(formData.prixVente) || 0;
    
    const updatedTarifs = tarifs.map(tarif => {
      const pourcentage = parseFloat(tarif.pourcentage) || 0;
      const prixTarif = prixVente * (1 - pourcentage / 100);
      return {
        ...tarif,
        prix: prixTarif.toFixed(2)
      };
    });
    
    setTarifs(updatedTarifs);
  };

  // Add barcode
  const addBarcode = () => {
    if (newBarCode.trim() && !barCodes.includes(newBarCode.trim())) {
      setBarCodes(prev => [...prev, newBarCode.trim()]);
      setNewBarCode('');
    }
  };

  // Remove barcode
  const removeBarcode = (index: number) => {
    setBarCodes(prev => prev.filter((_, i) => i !== index));
  };

  // Handle image upload
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProductImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Remove image
  const removeImage = () => {
    setProductImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Calculate colis quantity
  const calculateColisQuantity = () => {
    const qteStock = parseFloat(formData.quantite) || 0;
    const qteParColis = parseFloat(formData.qteColis) || 1;
    
    if (qteParColis > 0) {
      const nbColis = qteStock / qteParColis;
      setFormData(prev => ({
        ...prev,
        qteColis2: nbColis.toFixed(2)
      }));
    }
  };

  // Handle input change
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Auto-calculate when relevant fields change
    if (field === 'prixAchat' || field === 'prixVente') {
      setTimeout(() => {
        calculateMargin();
        calculateTTC();
        updateTarifs();
      }, 100);
    } else if (field === 'marge') {
      setTimeout(calculatePriceFromMargin, 100);
    } else if (field === 'tva') {
      setTimeout(calculateTTC, 100);
    } else if (field === 'quantite' || field === 'qteColis') {
      setTimeout(calculateColisQuantity, 100);
    }
  };

  // Handle checkbox change
  const handleCheckboxChange = (field: string, value: boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveVariants = (updatedVariants: Variant[]) => {
    setVariants(updatedVariants);
    const totalQuantity = updatedVariants.reduce((sum, v) => sum + (parseFloat(v.qte) || 0), 0);
    handleInputChange('quantite', totalQuantity.toFixed(2));
  };

  // Save product
  const saveProduct = () => {
    const newProduct: POSProduct = {
      id: `prod-${Date.now()}`,
      reference: formData.reference,
      designation: formData.nom,
      quantity: parseFloat(formData.quantite),
      prixAchat: parseFloat(formData.prixAchat),
      spec1: formData.spec1,
      spec2: formData.spec2,
      spec3: formData.spec3,
      prixGros: parseFloat(formData.prixVente),
    };
    
    addProduct(newProduct);
    console.log('Saving product:', newProduct);
    
    alert(language === 'ar' ? 'تم حفظ المنتج بنجاح!' : 'Produit enregistré avec succès!');
    onClose();
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      reference: '',
      nom: '',
      codeBarre: '',
      famille: '',
      prixAchat: '0.00',
      marge: '0.00',
      margeDA: '0.00',
      prixVente: '0.00',
      unite: 'Pièce',
      tva: '19.00',
      prixVenteTTC: '0.00',
      gestionStock: true,
      produitSemiFini: false,
      produitFini: true,
      quantite: '0.00',
      qteAlerte: '0.00',
      alertePeremption: '0',
      spec1: '',
      spec2: '',
      spec3: '',
      prixColis: '0.00',
      qteColis: '1.00',
      qteColis2: '0.00',
      codeBarreColis: ''
    });
    setBarCodes([]);
    setProductImage(null);
    setTarifs([
      { type: 'Gros', pourcentage: '10.00', prix: '0.00' },
      { type: 'Demi gros', pourcentage: '12.00', prix: '0.00' },
      { type: 'Super gros', pourcentage: '8.00', prix: '0.00' }
    ]);
    setVariants([]);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white w-[95%] h-[95%] rounded-lg shadow-xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
              <Plus size={20} />
            </div>
            <h2 className="text-xl font-bold">
              {language === 'ar' ? 'بطاقة المنتج' : 'Fiche Produit'}
            </h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-blue-700 rounded">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 grid grid-cols-12 gap-6 overflow-auto">
          {/* Left Column - Main Form */}
          <div className="col-span-5 space-y-4">
            {/* Reference */}
            <div>
              <label className="block text-sm font-medium mb-1">
                {language === 'ar' ? 'المرجع' : 'Référence'}
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.reference}
                  onChange={(e) => handleInputChange('reference', e.target.value)}
                  className="flex-1 p-2 border border-gray-300 rounded"
                  placeholder={language === 'ar' ? 'أدخل المرجع' : 'Entrez la référence'}
                />
                <button 
                  onClick={generateAutoRef}
                  className="px-3 py-2 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition-colors"
                  title={language === 'ar' ? 'توليد مرجع تلقائي' : 'Générer référence automatique'}
                >
                  Ref auto
                </button>
              </div>
            </div>

            {/* Nom */}
            <div>
              <label className="block text-sm font-medium mb-1">
                {language === 'ar' ? 'الاسم' : 'Nom'}
              </label>
              <input
                type="text"
                value={formData.nom}
                onChange={(e) => handleInputChange('nom', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded"
                placeholder={language === 'ar' ? 'أدخل اسم المنتج' : 'Entrez le nom du produit'}
              />
            </div>

            {/* Code barre */}
            <div>
              <label className="block text-sm font-medium mb-1">
                {language === 'ar' ? 'الباركود' : 'Code barre'}
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.codeBarre}
                  onChange={(e) => handleInputChange('codeBarre', e.target.value)}
                  className="flex-1 p-2 border border-gray-300 rounded"
                  placeholder={language === 'ar' ? 'أدخل الباركود' : 'Entrez le code barre'}
                />
                <button 
                  onClick={generateAutoBarcode}
                  className="px-3 py-2 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition-colors"
                  title={language === 'ar' ? 'توليد باركود تلقائي' : 'Générer code barre automatique'}
                >
                  CB Auto
                </button>
                <button 
                  onClick={() => {
                    if (formData.codeBarre.trim()) {
                      addBarcode();
                      setFormData(prev => ({ ...prev, codeBarre: '' }));
                    }
                  }}
                  className="p-2 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
                  title={language === 'ar' ? 'إضافة إلى قائمة الباركود' : 'Ajouter à la liste des codes barres'}
                >
                  <BarChart3 size={16} />
                </button>
              </div>
            </div>

            {/* Famille */}
            <div>
              <label className="block text-sm font-medium mb-1">
                {language === 'ar' ? 'العائلة' : 'Famille'}
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.famille}
                  onChange={(e) => handleInputChange('famille', e.target.value)}
                  className="flex-1 p-2 border border-gray-300 rounded"
                  placeholder={language === 'ar' ? 'أدخل العائلة' : 'Entrez la famille'}
                />
                <button 
                  onClick={() => setFormData(prev => ({ ...prev, famille: '' }))}
                  className="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                  title={language === 'ar' ? 'مسح' : 'Effacer'}
                >
                  <X size={16} />
                </button>
                <button 
                  className="p-2 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition-colors"
                  title={language === 'ar' ? 'إضافة عائلة جديدة' : 'Ajouter nouvelle famille'}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Prix row */}
            <div className="grid grid-cols-4 gap-2">
              <div>
                <label className="block text-sm font-medium mb-1">Prix d'achat</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.prixAchat}
                  onChange={(e) => handleInputChange('prixAchat', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded text-right"
                />
                <span className="text-xs text-gray-500">Da</span>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Marge %</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.marge}
                  onChange={(e) => handleInputChange('marge', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded text-right"
                />
                <button 
                  onClick={calculateMargin}
                  className="w-full mt-1 p-1 bg-blue-100 text-blue-600 rounded text-xs hover:bg-blue-200 transition-colors"
                  title="Calculer marge"
                >
                  <Calculator size={12} className="inline mr-1" />
                  Calc
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Marge DA</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.margeDA}
                  onChange={(e) => handleInputChange('margeDA', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded text-right"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Prix de vente</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.prixVente}
                  onChange={(e) => handleInputChange('prixVente', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded text-right bg-green-100"
                />
                <span className="text-xs text-gray-500">Da</span>
              </div>
            </div>

            {/* Unite and TVA row */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Unité</label>
                <div className="flex space-x-2">
                  <select
                    value={formData.unite}
                    onChange={(e) => handleInputChange('unite', e.target.value)}
                    className="flex-1 p-2 border border-gray-300 rounded"
                  >
                    <option value="Pièce">Pièce</option>
                    <option value="Kg">Kg</option>
                    <option value="Litre">Litre</option>
                    <option value="Mètre">Mètre</option>
                    <option value="M²">M²</option>
                    <option value="M³">M³</option>
                  </select>
                  <button className="p-2 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition-colors">
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">TVA</label>
                <select
                  value={formData.tva}
                  onChange={(e) => handleInputChange('tva', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded"
                >
                  <option value="0.00">0.00%</option>
                  <option value="9.00">9.00%</option>
                  <option value="19.00">19.00%</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Prix de vente TTC</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.prixVenteTTC}
                  onChange={(e) => handleInputChange('prixVenteTTC', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded text-right bg-yellow-100"
                  readOnly
                />
                <span className="text-xs text-gray-500">Da</span>
              </div>
            </div>

            {/* Tarifs Table */}
            <div className="border border-gray-300 rounded">
              <div className="bg-gray-100 p-2 font-medium flex justify-between items-center">
                <span>TARIFS (Gros - Demi Gros - Super Gros...)</span>
                <button 
                  onClick={updateTarifs}
                  className="px-2 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600 transition-colors"
                  title="Mettre à jour les tarifs"
                >
                  <RefreshCw size={12} />
                </button>
              </div>
              {tarifs.map((tarif, index) => (
                <div key={index} className="grid grid-cols-4 gap-2 p-2 border-t border-gray-200 items-center">
                  <input
                    type="text"
                    value={tarif.type}
                    onChange={(e) => {
                      const newTarifs = [...tarifs];
                      newTarifs[index].type = e.target.value;
                      setTarifs(newTarifs);
                    }}
                    className="p-1 border border-gray-200 rounded text-sm"
                  />
                  <input
                    type="number"
                    step="0.01"
                    value={tarif.pourcentage}
                    onChange={(e) => {
                      const newTarifs = [...tarifs];
                      newTarifs[index].pourcentage = e.target.value;
                      setTarifs(newTarifs);
                      updateTarifs();
                    }}
                    className="p-1 border border-gray-200 rounded text-sm text-center"
                  />
                  <input
                    type="number"
                    step="0.01"
                    value={tarif.prix}
                    onChange={(e) => {
                      const newTarifs = [...tarifs];
                      newTarifs[index].prix = e.target.value;
                      setTarifs(newTarifs);
                    }}
                    className="p-1 border border-gray-200 rounded text-sm text-right"
                  />
                  <button
                    onClick={() => {
                      const newTarifs = tarifs.filter((_, i) => i !== index);
                      setTarifs(newTarifs);
                    }}
                    className="p-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                    title="Supprimer ce tarif"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
              <div className="p-2 border-t border-gray-200">
                <button
                  onClick={() => {
                    setTarifs(prev => [...prev, { type: 'Nouveau', pourcentage: '0.00', prix: '0.00' }]);
                  }}
                  className="w-full p-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-sm"
                >
                  <Plus size={16} className="inline mr-1" />
                  Ajouter un tarif
                </button>
              </div>
            </div>
          </div>

          {/* Middle Column - Codes Barres */}
          <div className="col-span-3 space-y-4">
            <div className="border border-gray-300 rounded">
              <div className="bg-gray-100 p-3 font-medium text-center">
                Codes Barres
              </div>
              <div className="p-3">
                <div className="text-sm text-gray-600 mb-2">Liste des codes barres</div>
                
                {/* Add barcode input */}
                <div className="flex space-x-2 mb-3">
                  <input
                    type="text"
                    value={newBarCode}
                    onChange={(e) => setNewBarCode(e.target.value)}
                    placeholder="Nouveau code barre"
                    className="flex-1 p-2 border border-gray-300 rounded text-sm"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        addBarcode();
                      }
                    }}
                  />
                  <button
                    onClick={addBarcode}
                    className="p-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                    title="Ajouter code barre"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {/* Barcodes list */}
                {barCodes.map((code, index) => (
                  <div key={index} className="flex items-center space-x-2 mb-2">
                    <button 
                      onClick={() => removeBarcode(index)}
                      className="w-6 h-6 bg-red-500 rounded flex items-center justify-center hover:bg-red-600 transition-colors"
                      title="Supprimer"
                    >
                      <Minus size={16} className="text-white" />
                    </button>
                    <button 
                      onClick={() => setFormData(prev => ({ ...prev, codeBarre: code }))}
                      className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center text-white text-xs hover:bg-cyan-600 transition-colors"
                      title="Sélectionner ce code"
                    >
                      ●
                    </button>
                    <span className="text-sm bg-cyan-100 px-2 py-1 rounded flex-1">{code}</span>
                  </div>
                ))}

                {barCodes.length === 0 && (
                  <div className="text-center text-gray-400 py-4">
                    <BarChart3 size={32} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Aucun code barre ajouté</p>
                  </div>
                )}
              </div>
            </div>

            {/* Production Section */}
            <div className="border border-gray-300 rounded">
              <div className="bg-blue-600 text-white p-3 font-medium text-center">
                PRODUCTION
              </div>
              <div className="p-3 space-y-3">
                <div className="text-sm font-medium">Recette de Fabrication (BOM)</div>
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2">
                    <input 
                      type="checkbox" 
                      checked={formData.produitSemiFini}
                      onChange={(e) => handleCheckboxChange('produitSemiFini', e.target.checked)}
                      className="w-4 h-4" 
                    />
                    <span className="text-sm">PRODUIT SEMI FINI</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input 
                      type="checkbox" 
                      checked={formData.produitFini}
                      onChange={(e) => handleCheckboxChange('produitFini', e.target.checked)}
                      className="w-4 h-4" 
                    />
                    <span className="text-sm">PRODUIT FINI</span>
                  </label>
                </div>
                
                <label className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    checked={formData.gestionStock}
                    onChange={(e) => handleCheckboxChange('gestionStock', e.target.checked)}
                    className="w-4 h-4" 
                  />
                  <span className="text-sm">Gestion de stock</span>
                </label>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-xs mb-1">Quantité</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.quantite}
                      onChange={(e) => handleInputChange('quantite', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Qte d'alerte</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.qteAlerte}
                      onChange={(e) => handleInputChange('qteAlerte', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Alerte Péremption (jours)</label>
                    <input
                      type="number"
                      value={formData.alertePeremption}
                      onChange={(e) => handleInputChange('alertePeremption', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded text-sm"
                    />
                  </div>
                </div>

                <button 
                  onClick={() => setIsVariantsModalOpen(true)}
                  className="w-full bg-purple-600 text-white p-2 rounded text-sm font-medium hover:bg-purple-700 transition-colors"
                >
                  VARIANTES<br />TAILLES
                </button>
              </div>
            </div>

            {/* Rayonnage / Specificite */}
            <div className="border border-gray-300 rounded">
              <div className="bg-gray-100 p-2 font-medium">
                RAYONNAGE / SPECIFICITE
              </div>
              <div className="p-3 space-y-2">
                <div>
                  <label className="block text-xs mb-1">SPEC 1</label>
                  <input
                    type="text"
                    value={formData.spec1}
                    onChange={(e) => handleInputChange('spec1', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded text-sm"
                    placeholder="Magasin, Local..."
                  />
                </div>
                <div>
                  <label className="block text-xs mb-1">SPEC 2</label>
                  <input
                    type="text"
                    value={formData.spec2}
                    onChange={(e) => handleInputChange('spec2', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded text-sm"
                    placeholder="Rayon, Zone..."
                  />
                </div>
                <div>
                  <label className="block text-xs mb-1">SPEC 3</label>
                  <input
                    type="text"
                    value={formData.spec3}
                    onChange={(e) => handleInputChange('spec3', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded text-sm"
                    placeholder="Étagère, Position..."
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Logo and Colisage */}
          <div className="col-span-4 space-y-4">
            {/* Logo */}
            <div className="border border-gray-300 rounded">
              <div className="bg-gray-100 p-3 font-medium text-center flex justify-between items-center">
                <span>Logo</span>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-2 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600 transition-colors"
                >
                  <Upload size={12} className="inline mr-1" />
                  Upload
                </button>
              </div>
              <div className="p-4 h-48 flex items-center justify-center bg-gray-50 relative">
                {productImage ? (
                  <>
                    <img 
                      src={productImage} 
                      alt="Product" 
                      className="max-w-full max-h-full object-contain"
                    />
                    <button 
                      onClick={removeImage}
                      className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                      title="Supprimer l'image"
                    >
                      <X size={16} />
                    </button>
                  </>
                ) : (
                  <div className="text-center text-gray-400">
                    <Upload size={48} className="mx-auto mb-2" />
                    <p className="text-sm">Cliquez pour ajouter une image</p>
                    <p className="text-xs">JPG, PNG, GIF</p>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            {/* Colisage Section */}
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-gray-300 rounded">
                <div className="bg-yellow-100 p-2 text-center">
                  <div className="w-full h-20 bg-yellow-200 rounded flex items-center justify-center text-yellow-600">
                    <div className="text-center">
                      <div className="text-2xl">📦</div>
                      <div className="text-xs">Package</div>
                    </div>
                  </div>
                </div>
                <div className="p-2 text-xs">
                  <div className="text-gray-600">
                    Colis = Carton, Sac, Bidon<br />
                    Quantité, Sachet<br />
                    Spécifications<br />
                    Supplémentaires<br />
                    pour classifier ce<br />
                    produit. (Ex : Code<br />
                    Interne, Couleur,<br />
                    Etat : etc) ou pour<br />
                    stocker ce produit<br />
                    dans un<br />
                    emplacement<br />
                    spécial (Ex :<br />
                    Entrepôt, Rayon,<br />
                    Etagère...)
                  </div>
                </div>
              </div>

              <div className="border border-gray-300 rounded">
                <div className="bg-purple-600 text-white p-2 font-medium text-center">
                  COLISAGE
                </div>
                <div className="p-3 space-y-2">
                  <div>
                    <label className="block text-xs mb-1">Prix du Colis</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.prixColis}
                      onChange={(e) => handleInputChange('prixColis', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded text-sm"
                    />
                    <span className="text-xs text-gray-500">Da</span>
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Qte par Colis</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.qteColis}
                      onChange={(e) => handleInputChange('qteColis', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Qte de Colis</label>
                    <div className="flex space-x-1">
                      <input
                        type="number"
                        step="0.01"
                        value={formData.qteColis2}
                        onChange={(e) => handleInputChange('qteColis2', e.target.value)}
                        className="flex-1 p-2 border border-gray-300 rounded text-sm"
                        readOnly
                      />
                      <button 
                        onClick={calculateColisQuantity}
                        className="p-2 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition-colors"
                        title="Calculer la quantité de colis"
                      >
                        <RefreshCw size={14} />
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Code-barre Colis</label>
                    <div className="flex space-x-1">
                      <input
                        type="text"
                        value={formData.codeBarreColis}
                        onChange={(e) => handleInputChange('codeBarreColis', e.target.value)}
                        className="flex-1 p-2 border border-gray-300 rounded text-sm"
                        placeholder="Code barre du colis"
                      />
                      <button 
                        onClick={() => {
                          const newCode = `COLIS_${Date.now().toString().slice(-8)}`;
                          setFormData(prev => ({ ...prev, codeBarreColis: newCode }));
                        }}
                        className="p-2 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition-colors"
                        title="Générer code barre colis"
                      >
                        <BarChart3 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-100 p-4 flex justify-between items-center border-t">
          <div className="flex space-x-4">
            <div className="text-sm text-gray-600">
              Valeur achat: {(parseFloat(formData.prixAchat) * parseFloat(formData.quantite)).toFixed(2)} Da
            </div>
            <div className="text-sm text-gray-600">
              Valeur vente: {(parseFloat(formData.prixVente) * parseFloat(formData.quantite)).toFixed(2)} Da
            </div>
          </div>
          <div className="flex space-x-4">
            <button 
              onClick={onClose}
              className="px-6 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors flex items-center space-x-2"
            >
              <X size={18} />
              <span>{language === 'ar' ? 'إلغاء' : 'Annuler'}</span>
            </button>
            <button 
              onClick={saveProduct}
              className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors flex items-center space-x-2"
            >
              <CheckCircle size={18} />
              <span>{language === 'ar' ? 'حفظ' : 'Enregistrer'}</span>
            </button>
          </div>
        </div>
      </div>
      
      <VariantsModal 
        isOpen={isVariantsModalOpen}
        onClose={() => setIsVariantsModalOpen(false)}
        onSave={handleSaveVariants}
        initialVariants={variants}
      />
    </div>
  );
};

export default ProductModal;
