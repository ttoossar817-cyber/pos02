import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { BarChart2, DollarSign, FileText, Package, Filter, Search } from 'lucide-react';
import ReactECharts from 'echarts-for-react';
import { useAppContext } from '../context/AppContext';
import { format, subDays, startOfDay } from 'date-fns';

interface StatCardProps {
    id: string;
    label: string;
    value: string;
    icon: React.ElementType;
    color: string;
}

const VenteStatsPage: React.FC = () => {
  const { t, language } = useLanguage();
  const { sales, products } = useAppContext();

  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalProfit = sales.reduce((sum, sale) => sum + sale.total * 0.2, 0); // Simplified
  const totalInvoices = sales.length;
  const avgPerInvoice = totalInvoices > 0 ? totalRevenue / totalInvoices : 0;
  const totalProductsSold = sales.reduce((sum, sale) => sum + sale.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0);

  const statCardsData: StatCardProps[] = [
    { id: 'revenue', label: t('revenue'), value: totalRevenue.toFixed(2), icon: DollarSign, color: 'blue' },
    { id: 'profit', label: t('benefits'), value: totalProfit.toFixed(2), icon: DollarSign, color: 'green' },
    { id: 'totalInvoices', label: t('totalInvoices'), value: String(totalInvoices), icon: FileText, color: 'purple' },
    { id: 'avgPerInvoice', label: t('avgPerInvoice'), value: avgPerInvoice.toFixed(2), icon: DollarSign, color: 'orange' },
    { id: 'totalProductsSold', label: t('totalProductsSold'), value: String(totalProductsSold), icon: Package, color: 'teal' },
  ];

  // Sales over time chart data
  const salesLast7Days = Array(7).fill(0);
  const today = startOfDay(new Date());
  sales.forEach(sale => {
      const saleDate = startOfDay(sale.date);
      const diffDays = (today.getTime() - saleDate.getTime()) / (1000 * 3600 * 24);
      if (diffDays >= 0 && diffDays < 7) {
          salesLast7Days[6 - Math.floor(diffDays)] += sale.total;
      }
  });

  const salesChartOption = {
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
          smooth: true,
          data: salesLast7Days,
          areaStyle: { color: '#3b82f6', opacity: 0.1 },
          itemStyle: { color: '#3b82f6' },
      }],
  };
  
  // Top products chart data
  const productSales: {[key: string]: number} = {};
  sales.forEach(sale => {
      sale.items.forEach(item => {
          if(productSales[item.designation]) {
              productSales[item.designation] += item.quantity;
          } else {
              productSales[item.designation] = item.quantity;
          }
      });
  });
  const topProductsData = Object.entries(productSales)
      .sort(([,a],[,b]) => b-a)
      .slice(0, 5)
      .map(([name, qte]) => ({value: qte, name}));

  const topProductsChartOption = {
      tooltip: { trigger: 'item' },
      legend: { orient: 'vertical', left: 'left', },
      series: [{
          name: t('topProducts'),
          type: 'pie',
          radius: '50%',
          data: topProductsData,
          emphasis: {
              itemStyle: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
          }
      }]
  };


  const StatCard: React.FC<StatCardProps> = ({ id, label, value, icon: Icon, color }) => (
    <div className={`bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4 ${language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''}`}>
      <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-${color}-100 text-${color}-600`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-800">
          {value} {['revenue', 'profit', 'avgPerInvoice'].includes(id) ? t('currency') : ''}
        </p>
      </div>
    </div>
  );

  return (
    <div className={`flex-1 p-6 bg-gray-50 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('salesStatistics')}</h1>
      
      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <div>
            <label className="text-sm font-medium text-gray-700">{t('client')}</label>
            <select className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>{t('all')}</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">{t('user')}</label>
            <select className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>{t('all')}</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">{t('product')}</label>
            <select className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>{t('all')}</option>
            </select>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center justify-center hover:bg-blue-700">
            <Filter size={16} className={`${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
            <span>{t('filter')}</span>
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-6">
        {statCardsData.map(card => <StatCard key={card.id} {...card} />)}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm h-80 flex flex-col">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">{t('salesOverTime')}</h3>
            <ReactECharts option={salesChartOption} style={{ height: '100%', width: '100%' }} />
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm h-80 flex flex-col">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">{t('topProducts')}</h3>
            <ReactECharts option={topProductsChartOption} style={{ height: '100%', width: '100%' }} />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold text-gray-700">{t('salesDetail')}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className={`p-3 text-sm font-semibold tracking-wide ${language === 'ar' ? 'text-right' : 'text-left'}`}>{t('date')}</th>
                <th className={`p-3 text-sm font-semibold tracking-wide ${language === 'ar' ? 'text-right' : 'text-left'}`}>{t('number')}</th>
                <th className={`p-3 text-sm font-semibold tracking-wide ${language === 'ar' ? 'text-right' : 'text-left'}`}>{t('client')}</th>
                <th className={`p-3 text-sm font-semibold tracking-wide ${language === 'ar' ? 'text-left' : 'text-right'}`}>{t('total')}</th>
                <th className={`p-3 text-sm font-semibold tracking-wide ${language === 'ar' ? 'text-left' : 'text-right'}`}>{t('profit')}</th>
                <th className={`p-3 text-sm font-semibold tracking-wide ${language === 'ar' ? 'text-right' : 'text-left'}`}>{t('user')}</th>
              </tr>
            </thead>
            <tbody>
              {sales.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    <Search size={32} className="mx-auto mb-2" />
                    {t('noDataAvailable')}
                  </td>
                </tr>
              ) : (
                sales.map(sale => (
                  <tr key={sale.id} className="border-b">
                    <td className="p-3">{new Date(sale.date).toLocaleDateString()}</td>
                    <td className="p-3">{sale.invoiceNumber}</td>
                    <td className="p-3">{sale.client}</td>
                    <td className={`p-3 text-right`}>{sale.total.toFixed(2)}</td>
                    <td className={`p-3 text-right text-green-600`}>{(sale.total * 0.2).toFixed(2)}</td>
                    <td className="p-3">Admin</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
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
// bg-teal-100 text-teal-600

export default VenteStatsPage;
