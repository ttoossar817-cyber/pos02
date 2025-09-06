import React, { useState } from 'react';
import { Plus, Edit, Trash2, Printer, Search } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import ProductModal from './ProductModal';
import { useAppContext } from '../context/AppContext';
import { POSProduct } from '../types';

const ArticlesPage: React.FC = () => {
  const { t, language } = useLanguage();
  const { products, addProduct } = useAppContext();
  const [activeTab, setActiveTab] = useState('spec1');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const tabs = [
    { id: 'spec1', label: t('spec1') },
    { id: 'spec2', label: t('spec2') },
    { id: 'spec3', label: t('spec3') },
  ];

  const handleSaveProduct = (productData: Omit<POSProduct, 'id'>) => {
    const newProduct: POSProduct = {
      id: `prod-${Date.now()}`,
      ...productData,
    };
    addProduct(newProduct);
    setIsModalOpen(false);
  };

  return (
    <div className={`flex-1 p-6 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <div className="bg-white rounded-lg shadow-sm">
        {/* Top Controls Section */}
        <div className="p-4 border-b border-gray-200">
          <div className={`grid grid-cols-12 gap-4 items-center ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            {/* Stock Available */}
            <div className="col-span-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder={t('availableStock')}
                  className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  readOnly
                />
                <div className="absolute right-2 top-2 w-4 h-4 bg-cyan-500 rounded"></div>
              </div>
            </div>

            {/* Family Selection */}
            <div className="col-span-3">
              <div className="relative">
                <select className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none">
                  <option>{t('noFamily')}</option>
                </select>
                <div className="absolute right-2 top-2 w-4 h-4 bg-cyan-500 rounded"></div>
                <div className="absolute right-8 top-3 text-red-500 text-sm">×</div>
              </div>
            </div>

            {/* Search */}
            <div className="col-span-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder={t('search')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </div>

            {/* CN Code */}
            <div className="col-span-1">
              <input
                type="text"
                placeholder="CN"
                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-cyan-500 text-center"
              />
              <div className="absolute right-2 top-2 w-4 h-4 bg-cyan-500 rounded"></div>
            </div>

            {/* Action Buttons */}
            <div className="col-span-3">
              <div className={`flex space-x-2 ${language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="flex-1 flex items-center justify-center p-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                >
                  <Plus size={16} className={`${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span className="text-sm">{t('add')}</span>
                </button>
                <button className="flex-1 flex items-center justify-center p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
                  <Edit size={16} className={`${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span className="text-sm">{t('modify')}</span>
                </button>
                <button className="flex-1 flex items-center justify-center p-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors">
                  <Trash2 size={16} className={`${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span className="text-sm">{t('delete')}</span>
                </button>
                <button className="flex-1 flex items-center justify-center p-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors">
                  <Printer size={16} className={`${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span className="text-sm">{t('print')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className={`border-b border-gray-200 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
          <div className={`flex space-x-0 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-cyan-500 text-cyan-600 bg-cyan-50'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="sticky top-0">
              <tr className="bg-cyan-500 text-white">
                <th className={`p-3 border-r border-cyan-400 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                  <div className="flex items-center">
                    <span>{t('reference')}</span>
                    <Search size={16} className="ml-2 text-cyan-200" />
                  </div>
                </th>
                <th className={`p-3 border-r border-cyan-400 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                  <div className="flex items-center">
                    <span>{t('label')}</span>
                    <Search size={16} className="ml-2 text-cyan-200" />
                  </div>
                </th>
                <th className="p-3 text-center border-r border-cyan-400">
                  <div className="flex items-center justify-center">
                    <span>{t('quantity')}</span>
                    <Search size={16} className="ml-2 text-cyan-200" />
                  </div>
                </th>
                <th className="p-3 text-center border-r border-cyan-400">
                  <div className="flex items-center justify-center">
                    <span>{t('purchasePrice')}</span>
                    <Search size={16} className="ml-2 text-cyan-200" />
                  </div>
                </th>
                <th className="p-3 text-center border-r border-cyan-400">
                  <div className="flex items-center justify-center">
                    <span>{t('purchaseValue')}</span>
                    <Search size={16} className="ml-2 text-cyan-200" />
                  </div>
                </th>
                <th className="p-3 text-center border-r border-cyan-400">
                  <div className="flex items-center justify-center">
                    <span>{t('salePrice')}</span>
                    <Search size={16} className="ml-2 text-cyan-200" />
                  </div>
                </th>
                <th className="p-3 text-center border-r border-cyan-400">
                  <div className="flex items-center justify-center">
                    <span>{t('saleValue')}</span>
                    <Search size={16} className="ml-2 text-cyan-200" />
                  </div>
                </th>
                <th className="p-3 text-center border-r border-cyan-400">
                  <div className="flex items-center justify-center">
                    <span>{t('spec1')}</span>
                    <Search size={16} className="ml-2 text-cyan-200" />
                  </div>
                </th>
                <th className="p-3 text-center">
                  <div className="flex items-center justify-center">
                    <span>{t('spec2')}</span>
                    <Search size={16} className="ml-2 text-cyan-200" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={9} className="p-8 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                        <Search size={32} className="text-gray-400" />
                      </div>
                      <p className="text-lg font-medium">
                        {language === 'ar' 
                          ? 'لا توجد مواد للعرض' 
                          : 'Aucun article à afficher'
                        }
                      </p>
                      <p className="text-sm text-gray-400 mt-2">
                        {language === 'ar' 
                          ? 'انقر على "إضافة" لإدخال المواد الجديدة' 
                          : 'Cliquez sur "Ajouter" pour saisir de nouveaux articles'
                        }
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                products.map((product, index) => (
                  <tr key={product.id} className={`border-b border-gray-200 hover:bg-gray-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <td className="p-3">{product.reference}</td>
                    <td className="p-3">{product.designation}</td>
                    <td className="p-3 text-center">{product.quantity}</td>
                    <td className="p-3 text-center">{product.prixAchat.toFixed(2)} {t('currency')}</td>
                    <td className="p-3 text-center">{(product.prixAchat * product.quantity).toFixed(2)} {t('currency')}</td>
                    <td className="p-3 text-center">{product.prixGros.toFixed(2)} {t('currency')}</td>
                    <td className="p-3 text-center">{(product.prixGros * product.quantity).toFixed(2)} {t('currency')}</td>
                    <td className="p-3 text-center">{product.spec1}</td>
                    <td className="p-3 text-center">{product.spec2}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Modal */}
      <ProductModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default ArticlesPage;
