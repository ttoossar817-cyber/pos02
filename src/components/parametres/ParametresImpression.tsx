import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Save } from 'lucide-react';

const ParametresImpression: React.FC = () => {
    const { t } = useLanguage();
    const [printDefaults, setPrintDefaults] = useState({
        a4: true,
        ticket: true,
        br: false,
    });

    const handleToggle = (option: keyof typeof printDefaults) => {
        setPrintDefaults(prev => ({ ...prev, [option]: !prev[option] }));
    };

    const ToggleSwitch = ({ label, isChecked, onToggle }: { label: string, isChecked: boolean, onToggle: () => void }) => (
        <div className="flex items-center justify-between p-4 border rounded-lg">
            <span className="font-medium">{label}</span>
            <button
                onClick={onToggle}
                className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${isChecked ? 'bg-blue-600' : 'bg-gray-300'}`}
            >
                <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${isChecked ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
        </div>
    );

    return (
        <div>
            <h2 className="text-xl font-semibold mb-6">{t('defaultPrintOptions')}</h2>
            <div className="space-y-4">
                <ToggleSwitch label={t('printA4')} isChecked={printDefaults.a4} onToggle={() => handleToggle('a4')} />
                <ToggleSwitch label={t('printTicket')} isChecked={printDefaults.ticket} onToggle={() => handleToggle('ticket')} />
                <ToggleSwitch label={t('printBR')} isChecked={printDefaults.br} onToggle={() => handleToggle('br')} />
            </div>
            <div className="flex justify-end mt-6">
                <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                    <Save size={18} />
                    <span>{t('saveChanges')}</span>
                </button>
            </div>
        </div>
    );
};

export default ParametresImpression;
