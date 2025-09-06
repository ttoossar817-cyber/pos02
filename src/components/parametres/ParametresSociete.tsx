import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Save } from 'lucide-react';

const ParametresSociete: React.FC = () => {
    const { t } = useLanguage();

    const InputField = ({ label, placeholder, value }: { label: string, placeholder: string, value?: string }) => (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input
                type="text"
                placeholder={placeholder}
                defaultValue={value}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
        </div>
    );

    return (
        <div>
            <h2 className="text-xl font-semibold mb-6">{t('companyInfo')}</h2>
            <div className="space-y-4">
                <InputField label={t('companyName')} placeholder="Nom de votre entreprise" value="QUINCAILLERIE GENERALE EL FIRDAOUS" />
                <InputField label={t('address')} placeholder="Adresse complète" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField label={t('phone')} placeholder="Numéro de téléphone" />
                    <InputField label={t('email')} placeholder="Adresse email" />
                </div>
                <InputField label="N° RC" placeholder="Numéro de Registre de Commerce" />
                <InputField label="NIF" placeholder="Numéro d'Identification Fiscale" />
                <div className="flex justify-end mt-6">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                        <Save size={18} />
                        <span>{t('saveChanges')}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ParametresSociete;
