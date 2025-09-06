import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { DollarSign, Users, FileText, TrendingUp, MonitorSmartphone, Package, BarChart3, Clock } from 'lucide-react';
import ReactECharts from 'echarts-for-react';
import { format, subDays } from 'date-fns';

interface AccueilPageProps {
    onNavigate: (item: string) => void;
    onOpenPOS: () => void;
}

const StatCard = ({ title, value, icon: Icon, color, currency }: { title: string, value: string, icon: React.ElementType, color: string, currency: string }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md flex items-center space-x-4 transition-transform transform hover:-translate-y-1">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center bg-${color}-100 text-${color}-600`}>
                <Icon size={32} />
            </div>
            <div>
                <p className="text-sm text-gray-500">{title}</p>
                <p className="text-2xl font-bold text-gray-800">{value} {currency}</p>
            </div>
        </div>
    );
};

const QuickAccessButton = ({ title, icon: Icon, onClick }: { title: string, icon: React.ElementType, onClick: () => void }) => (
    <button onClick={onClick} className="w-full bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4 hover:bg-gray-50 hover:shadow-md transition-all">
        <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
            <Icon size={24} />
        </div>
        <span className="font-semibold text-gray-700">{title}</span>
    </button>
);

const ActivityItem = ({ description, time, icon: Icon, color }: { description: string, time: string, icon: React.ElementType, color: string }) => (
    <div className="flex items-center space-x-4">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-${color}-100 text-${color}-600`}>
            <Icon size={20} />
        </div>
        <div className="flex-1">
            <p className="text-sm text-gray-800">{description}</p>
            <p className="text-xs text-gray-500">{time}</p>
        </div>
    </div>
);

const AccueilPage: React.FC<AccueilPageProps> = ({ onNavigate, onOpenPOS }) => {
    const { t, language } = useLanguage();

    const chartOption = {
        tooltip: { trigger: 'axis' },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: Array.from({ length: 7 }).map((_, i) => format(subDays(new Date(), 6 - i), 'dd/MM')),
        },
        yAxis: { type: 'value' },
        series: [{
            name: t('revenue'),
            type: 'line',
            stack: 'Total',
            smooth: true,
            data: [12000, 13200, 10100, 13400, 9000, 23000, 21000],
            areaStyle: {},
            itemStyle: { color: '#3b82f6' },
        }],
    };

    return (
        <div className={`flex-1 p-8 bg-gray-50 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">{t('welcomeBack')} {t('administrator')}</h1>
                <p className="text-gray-500">{t('todaySummary')}</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title={t('revenueToday')} value="3,450.50" icon={DollarSign} color="blue" currency={t('currency')} />
                <StatCard title={t('profitToday')} value="860.20" icon={TrendingUp} color="green" currency={t('currency')} />
                <StatCard title={t('newClients')} value="5" icon={Users} color="purple" currency="" />
                <StatCard title={t('pendingInvoices')} value="12" icon={FileText} color="orange" currency="" />
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Sales Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">{t('salesLast7Days')}</h3>
                    <div className="h-80">
                        <ReactECharts option={chartOption} style={{ height: '100%', width: '100%' }} />
                    </div>
                </div>

                {/* Quick Access & Activity */}
                <div className="space-y-8">
                    {/* Quick Access */}
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <h3 className="text-lg font-semibold text-gray-700 mb-4">{t('quickAccess')}</h3>
                        <div className="space-y-3">
                            <QuickAccessButton title={t('newSalePOS')} icon={MonitorSmartphone} onClick={onOpenPOS} />
                            <QuickAccessButton title={t('manageArticles')} icon={Package} onClick={() => onNavigate('articles')} />
                            <QuickAccessButton title={t('viewStatistics')} icon={BarChart3} onClick={() => onNavigate('statistiques')} />
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <h3 className="text-lg font-semibold text-gray-700 mb-4">{t('recentActivity')}</h3>
                        <div className="space-y-4">
                            <ActivityItem description={`${t('saleFinalized')} #BL0058`} time="Il y a 2 minutes" icon={DollarSign} color="green" />
                            <ActivityItem description={`${t('newItemAdded')}: "Cable HDMI 2.1"`} time="Il y a 15 minutes" icon={Package} color="blue" />
                            <ActivityItem description={`${t('stockUpdated')} pour "PRISE WI-FI"`} time="Il y a 1 heure" icon={Clock} color="orange" />
                            <ActivityItem description={`${t('clientAdded')}: "SARL TECHNO"`} time="Il y a 3 heures" icon={Users} color="purple" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Dummy color classes to ensure Tailwind includes them.
// bg-blue-100 text-blue-600
// bg-green-100 text-green-600
// bg-purple-100 text-purple-600
// bg-orange-100 text-orange-600

export default AccueilPage;
