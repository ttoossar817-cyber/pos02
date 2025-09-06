import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Languages, Moon, Sun } from 'lucide-react';

const ParametresGeneral: React.FC = () => {
    const { t, language, toggleLanguage } = useLanguage();
    const [theme, setTheme] = React.useState('light');

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
        // In a real app, you'd also apply the theme class to the html element
    };

    return (
        <div>
            <h2 className="text-xl font-semibold mb-6">{t('generalSettings')}</h2>
            <div className="space-y-6">
                {/* Language Settings */}
                <div className="p-4 border rounded-lg">
                    <h3 className="font-medium mb-2">{t('language')}</h3>
                    <div className="flex items-center space-x-4">
                        <Languages className="text-gray-500" />
                        <p className="text-sm">{t('selectLanguage')}</p>
                        <button
                            onClick={toggleLanguage}
                            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                        >
                            {language === 'fr' ? 'Passer en Arabe' : 'Changer en Français'}
                        </button>
                    </div>
                </div>

                {/* Theme Settings */}
                <div className="p-4 border rounded-lg">
                    <h3 className="font-medium mb-2">{t('theme')}</h3>
                    <div className="flex items-center space-x-4">
                        {theme === 'light' ? <Sun className="text-gray-500" /> : <Moon className="text-gray-500" />}
                        <p className="text-sm">{t('selectTheme')}</p>
                        <button
                            onClick={toggleTheme}
                            className="bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-800"
                        >
                            {theme === 'light' ? t('switchToDark') : t('switchToLight')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ParametresGeneral;
