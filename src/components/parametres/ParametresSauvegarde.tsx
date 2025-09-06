import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Download, Upload } from 'lucide-react';

const ParametresSauvegarde: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div>
            <h2 className="text-xl font-semibold mb-6">{t('backupAndRestore')}</h2>
            <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                    <h3 className="font-medium mb-2">{t('createBackup')}</h3>
                    <p className="text-sm text-gray-500 mb-4">{t('backupDescription')}</p>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                        <Download size={18} />
                        <span>{t('backupNow')}</span>
                    </button>
                </div>
                <div className="p-4 border rounded-lg">
                    <h3 className="font-medium mb-2">{t('restoreBackup')}</h3>
                    <p className="text-sm text-gray-500 mb-4">{t('restoreDescription')}</p>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600">
                        <Upload size={18} />
                        <span>{t('restoreFromFile')}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ParametresSauvegarde;
