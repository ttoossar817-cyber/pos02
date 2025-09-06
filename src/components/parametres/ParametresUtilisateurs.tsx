import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Plus, Edit, Trash2 } from 'lucide-react';

const ParametresUtilisateurs: React.FC = () => {
    const { t } = useLanguage();
    const users = [{ id: 1, name: 'Administrateur', role: 'Admin' }];

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">{t('userManagement')}</h2>
                <button className="flex items-center space-x-2 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                    <Plus size={16} />
                    <span>{t('addUser')}</span>
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 font-semibold text-left">{t('name')}</th>
                            <th className="p-3 font-semibold text-left">{t('role')}</th>
                            <th className="p-3 font-semibold text-center">{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="border-b hover:bg-gray-50">
                                <td className="p-3">{user.name}</td>
                                <td className="p-3">{user.role}</td>
                                <td className="p-3 text-center space-x-2">
                                    <button className="text-blue-600 hover:text-blue-800"><Edit size={18} /></button>
                                    <button className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ParametresUtilisateurs;
