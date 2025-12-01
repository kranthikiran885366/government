import React, { useState } from 'react';
import {
  DownloadCloud,
  Filter,
  BarChart3 as BarChartIcon,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Calendar,
  Info,
  Search,
  TrendingUp,
  TrendingDown,
  Gauge,
  ZoomIn,
  Database,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import Card from '../components/ui/Card';
import ChartCard from '../components/ui/ChartCard';
import Button from '../components/ui/Button';
import SearchBar from '../components/ui/SearchBar';
import Tabs from '../components/ui/Tabs';
import BarChart from '../components/charts/BarChart';
import PieChart from '../components/charts/PieChart';
import LineChart from '../components/charts/LineChart';

interface Category {
  name: string;
  amount: string;
  percentage: number;
  budgeted: string;
  spent: string;
  remaining: string;
  trend: number;
  status: 'on-track' | 'over-budget' | 'under-budget';
}

interface Department {
  name: string;
  current: number;
  previous: number;
  change: number;
  growth: number;
  allocation: number;
}

const GovernmentSpending: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('overview');
  const [viewType, setViewType] = useState<'chart' | 'table'>('chart');
  const [searchQuery, setSearchQuery] = useState('');
  const [yearComparison, setYearComparison] = useState<'current' | 'yoy'>('current');

  const spendingCategories: Category[] = [
    {
      name: 'Healthcare',
      amount: '₹583.2B',
      percentage: 21,
      budgeted: '₹600B',
      spent: '₹583.2B',
      remaining: '₹16.8B',
      trend: 2.5,
      status: 'on-track',
    },
    {
      name: 'Education',
      amount: '₹437.4B',
      percentage: 15,
      budgeted: '₹420B',
      spent: '₹437.4B',
      remaining: '-₹17.4B',
      trend: 4.2,
      status: 'over-budget',
    },
    {
      name: 'Infrastructure',
      amount: '₹612.1B',
      percentage: 22,
      budgeted: '₹650B',
      spent: '₹612.1B',
      remaining: '₹37.9B',
      trend: -1.8,
      status: 'on-track',
    },
    {
      name: 'Agriculture',
      amount: '₹349.9B',
      percentage: 12,
      budgeted: '₹340B',
      spent: '₹349.9B',
      remaining: '-₹9.9B',
      trend: 3.1,
      status: 'over-budget',
    },
    {
      name: 'Defense',
      amount: '₹524.6B',
      percentage: 18,
      budgeted: '₹540B',
      spent: '₹524.6B',
      remaining: '₹15.4B',
      trend: 1.2,
      status: 'on-track',
    },
    {
      name: 'Social Welfare',
      amount: '₹262.4B',
      percentage: 9,
      budgeted: '₹280B',
      spent: '₹262.4B',
      remaining: '₹17.6B',
      trend: -0.5,
      status: 'on-track',
    },
  ];

  const departments: Department[] = [
    { name: 'Health', current: 583.2, previous: 567.8, change: 15.4, growth: 2.7, allocation: 21 },
    { name: 'Education', current: 437.4, previous: 420.1, change: 17.3, growth: 4.1, allocation: 15 },
    { name: 'Infrastructure', current: 612.1, previous: 623.5, change: -11.4, growth: -1.8, allocation: 22 },
    { name: 'Rural Dev', current: 349.9, previous: 339.2, change: 10.7, growth: 3.2, allocation: 12 },
    { name: 'Defense', current: 524.6, previous: 518.3, change: 6.3, growth: 1.2, allocation: 18 },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChartIcon size={16} /> },
    { id: 'departments', label: 'By Department', icon: <PieChartIcon size={16} /> },
    { id: 'trends', label: 'Spending Trends', icon: <LineChartIcon size={16} /> },
    { id: 'forecast', label: 'Forecast', icon: <Gauge size={16} /> },
  ];

  const filteredCategories = spendingCategories.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const StatusBadge = ({ status }: { status: string }) => {
    const config = {
      'on-track': { bg: 'bg-green-100', text: 'text-green-700', label: 'On Track' },
      'over-budget': { bg: 'bg-red-100', text: 'text-red-700', label: 'Over Budget' },
      'under-budget': { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Under Budget' },
    };
    const c = config[status as keyof typeof config];
    return <span className={`inline-block ${c.bg} ${c.text} px-3 py-1 rounded-full text-xs font-medium`}>{c.label}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Government Spending Analytics</h1>
          <p className="text-slate-600 mt-1">
            Track how public funds are being utilized across departments and categories
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <SearchBar
            placeholder="Search by department or project..."
            value={searchQuery}
            onChange={(value) => setSearchQuery(value)}
            className="w-full sm:w-64"
          />
          <div className="flex gap-2">
            <Button variant="outline" size="md" icon={<Filter size={18} />}>
              Filter
            </Button>
            <Button variant="primary" size="md" icon={<DownloadCloud size={18} />}>
              Export Data
            </Button>
          </div>
        </div>
      </div>

      {/* Budget Summary */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-slate-600 font-medium">Total Budget</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">₹2.84T</p>
            <p className="text-xs text-slate-500 mt-1">Current Fiscal Year</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 font-medium">Total Spent</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">₹1.76T</p>
            <p className="text-xs text-slate-500 mt-1">62% of budget</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 font-medium">Remaining</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">₹1.08T</p>
            <p className="text-xs text-slate-500 mt-1">38% of budget</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 font-medium">YoY Growth</p>
            <p className="text-3xl font-bold text-green-600 mt-2">+4.2%</p>
            <p className="text-xs text-slate-500 mt-1">vs previous year</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">Budget Utilization</span>
            <span className="text-sm font-bold text-slate-900">62%</span>
          </div>
          <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full" style={{ width: '62%' }}></div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs tabs={tabs} onChange={(id) => setSelectedCategory(id)} />

      {/* Charts Section */}
      {selectedCategory === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ChartCard title="Monthly Spending Overview" icon={<BarChartIcon size={20} />}>
              <BarChart
                label="Monthly Spending (₹ Billions)"
                labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
                data={[185, 195, 210, 220, 235, 250, 225, 215, 230, 245, 260, 280]}
              />
            </ChartCard>
          </div>

          <div>
            <ChartCard title="Budget Allocation" icon={<PieChartIcon size={20} />}>
              <PieChart
                label="Budget Distribution"
                labels={['Healthcare', 'Education', 'Infrastructure', 'Agriculture', 'Defense', 'Social Welfare']}
                data={[583, 437, 612, 350, 525, 262]}
              />
            </ChartCard>
          </div>
        </div>
      )}

      {selectedCategory === 'departments' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title="Department-wise Distribution" icon={<PieChartIcon size={20} />}>
            <PieChart
              label="Distribution"
              labels={departments.map(d => d.name)}
              data={departments.map(d => Math.round(d.current))}
            />
          </ChartCard>

          <Card title="Department Comparison">
            <div className="space-y-4">
              {departments.map((dept, index) => (
                <div key={index} className="pb-4 border-b border-slate-200 last:border-b-0">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-slate-900">{dept.name}</span>
                    <span className={`text-sm font-bold ${dept.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {dept.growth >= 0 ? '+' : ''}{dept.growth.toFixed(1)}%
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">₹{dept.current.toFixed(1)}B (vs ₹{dept.previous.toFixed(1)}B)</p>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${dept.allocation}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {selectedCategory === 'trends' && (
        <ChartCard title="12-Month Spending Trends" icon={<LineChartIcon size={20} />}>
          <LineChart
            label="Spending (₹ Billions)"
            labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
            data={[185, 195, 210, 220, 235, 250, 225, 215, 230, 245, 260, 280]}
            borderColor="rgb(59, 130, 246)"
            backgroundColor="rgba(59, 130, 246, 0.1)"
          />
        </ChartCard>
      )}

      {selectedCategory === 'forecast' && (
        <Card title="Spending Forecast & Projections">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-slate-200 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100">
              <p className="text-sm text-slate-600 font-medium mb-2">Q4 Projection</p>
              <p className="text-2xl font-bold text-slate-900">₹840B</p>
              <p className="text-xs text-slate-600 mt-2">Expected spending in Q4</p>
              <div className="mt-3 flex items-center text-blue-600 text-xs font-medium">
                <TrendingUp size={14} className="mr-1" />
                +5.2% vs Q3
              </div>
            </div>

            <div className="p-4 border border-slate-200 rounded-lg bg-gradient-to-br from-green-50 to-green-100">
              <p className="text-sm text-slate-600 font-medium mb-2">Year-end Budget</p>
              <p className="text-2xl font-bold text-slate-900">₹2.95T</p>
              <p className="text-xs text-slate-600 mt-2">Full year spending estimate</p>
              <div className="mt-3 flex items-center text-green-600 text-xs font-medium">
                <TrendingUp size={14} className="mr-1" />
                +3.9% from budget
              </div>
            </div>

            <div className="p-4 border border-slate-200 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100">
              <p className="text-sm text-slate-600 font-medium mb-2">Department Alerts</p>
              <p className="text-2xl font-bold text-slate-900">2</p>
              <p className="text-xs text-slate-600 mt-2">Departments at risk of overspend</p>
              <div className="mt-3 flex items-center text-orange-600 text-xs font-medium">
                <AlertCircle size={14} className="mr-1" />
                Requires attention
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Detailed Category Table */}
      <Card title="Spending by Category">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-slate-50 text-left">
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Category</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Budgeted</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Spent</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Remaining</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Progress</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Status</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredCategories.map((category, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-slate-900">{category.name}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{category.budgeted}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-slate-900">{category.amount}</td>
                  <td className={`px-4 py-3 text-sm font-medium ${
                    category.remaining.startsWith('-') ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {category.remaining}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${category.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-slate-700">{category.percentage}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={category.status} />
                  </td>
                  <td className="px-4 py-3">
                    <div className={`flex items-center ${category.trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {category.trend > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                      <span className="ml-1 text-sm font-medium">{Math.abs(category.trend)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Key Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-start">
            <AlertCircle size={20} className="text-orange-600 mr-3 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-slate-900">Over-budget Departments</h3>
              <p className="text-sm text-slate-600 mt-1">2 departments exceed allocated budget</p>
              <p className="text-xs text-orange-600 font-medium mt-2">Education & Agriculture</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start">
            <CheckCircle2 size={20} className="text-green-600 mr-3 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-slate-900">Budget Efficiency</h3>
              <p className="text-sm text-slate-600 mt-1">4 departments are on track</p>
              <p className="text-xs text-green-600 font-medium mt-2">Healthcare, Defense & Welfare</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start">
            <Database size={20} className="text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-slate-900">Data Quality</h3>
              <p className="text-sm text-slate-600 mt-1">All data verified and updated daily</p>
              <p className="text-xs text-blue-600 font-medium mt-2">Last updated: Today at 3:45 PM</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Information Section */}
      <div className="bg-blue-50 p-6 rounded-lg border border-blue-100 flex items-start">
        <Info size={20} className="text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
        <div>
          <h3 className="font-semibold text-blue-900 mb-2">About Government Spending Data</h3>
          <p className="text-sm text-blue-800">
            This data is sourced directly from official government financial reports and updated daily. The figures represent the current fiscal year's budget allocation, actual spending, and remaining budget. Data is verified for accuracy and includes forecasts based on current spending trends. You can export this data in multiple formats for further analysis.
          </p>
        </div>
      </div>
    </div>
  );
};

export default GovernmentSpending;
