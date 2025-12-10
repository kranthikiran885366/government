import React, { useState } from 'react';
import {
  Download,
  Filter,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Calendar,
  Info,
  Search,
  TrendingUp,
  TrendingDown,
  Gauge,
  AlertCircle,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SearchBar from '../components/ui/SearchBar';
import Tabs from '../components/ui/Tabs';
import BarChart from '../components/charts/BarChart';
import PieChart from '../components/charts/PieChart';
import LineChart from '../components/charts/LineChart';
import { useStore } from '../stores/useStore';

const GovernmentSpending: React.FC = () => {
  const { spending, exportToCSV, exportToPDF } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('overview');
  const [viewType, setViewType] = useState<'chart' | 'table'>('chart');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState(2025);
  const [filterDepartment, setFilterDepartment] = useState('all');

  const spendingCategories = [
    {
      name: 'Healthcare',
      amount: 583.2,
      percentage: 21,
      budgeted: 600,
      spent: 583.2,
      remaining: 16.8,
      trend: 2.5,
      status: 'on-track',
    },
    {
      name: 'Education',
      amount: 437.4,
      percentage: 15,
      budgeted: 420,
      spent: 437.4,
      remaining: -17.4,
      trend: 4.2,
      status: 'over-budget',
    },
    {
      name: 'Infrastructure',
      amount: 612.1,
      percentage: 22,
      budgeted: 650,
      spent: 612.1,
      remaining: 37.9,
      trend: -1.8,
      status: 'on-track',
    },
    {
      name: 'Agriculture',
      amount: 349.9,
      percentage: 12,
      budgeted: 340,
      spent: 349.9,
      remaining: -9.9,
      trend: 3.1,
      status: 'over-budget',
    },
    {
      name: 'Defense',
      amount: 524.6,
      percentage: 18,
      budgeted: 540,
      spent: 524.6,
      remaining: 15.4,
      trend: 1.2,
      status: 'on-track',
    },
    {
      name: 'Social Welfare',
      amount: 262.4,
      percentage: 9,
      budgeted: 280,
      spent: 262.4,
      remaining: 17.6,
      trend: -0.5,
      status: 'on-track',
    },
  ];

  const departments = [
    { name: 'Health', current: 583.2, previous: 567.8, change: 15.4, growth: 2.7, allocation: 21 },
    { name: 'Education', current: 437.4, previous: 420.1, change: 17.3, growth: 4.1, allocation: 15 },
    { name: 'Infrastructure', current: 612.1, previous: 623.5, change: -11.4, growth: -1.8, allocation: 22 },
    { name: 'Rural Dev', current: 349.9, previous: 339.2, change: 10.7, growth: 3.2, allocation: 12 },
    { name: 'Defense', current: 524.6, previous: 518.3, change: 6.3, growth: 1.2, allocation: 18 },
    { name: 'Social', current: 262.4, previous: 264.1, change: -1.7, growth: -0.6, allocation: 9 },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'departments', label: 'By Department' },
    { id: 'trends', label: 'Spending Trends' },
    { id: 'forecast', label: 'Forecast' },
  ];

  const filteredCategories = spendingCategories.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleExportCSV = () => {
    exportToCSV(spendingCategories, 'government-spending');
  };

  const handleExportPDF = () => {
    exportToPDF(spendingCategories, 'government-spending');
  };

  const StatusBadge = ({ status }: { status: string }) => {
    const config: any = {
      'on-track': { bg: 'bg-green-900/50', text: 'text-green-400', label: 'On Track' },
      'over-budget': { bg: 'bg-red-900/50', text: 'text-red-400', label: 'Over Budget' },
      'under-budget': { bg: 'bg-blue-900/50', text: 'text-blue-400', label: 'Under Budget' },
    };
    const c = config[status];
    return <span className={`inline-block ${c.bg} ${c.text} px-3 py-1 rounded-full text-xs font-medium`}>{c.label}</span>;
  };

  const chartData = {
    labels: spendingCategories.map(c => c.name),
    datasets: [
      {
        label: 'Spent',
        data: spendingCategories.map(c => c.spent),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 2,
      },
      {
        label: 'Budgeted',
        data: spendingCategories.map(c => c.budgeted),
        backgroundColor: 'rgba(100, 116, 139, 0.4)',
        borderColor: 'rgb(100, 116, 139)',
        borderWidth: 2,
      },
    ],
  };

  const pieChartData = {
    labels: spendingCategories.map(c => c.name),
    datasets: [
      {
        label: 'Budget Distribution',
        data: spendingCategories.map(c => c.amount),
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(236, 72, 153, 0.8)',
        ],
        borderColor: [
          'rgb(239, 68, 68)',
          'rgb(59, 130, 246)',
          'rgb(34, 197, 94)',
          'rgb(251, 146, 60)',
          'rgb(168, 85, 247)',
          'rgb(236, 72, 153)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Monthly Spending',
        data: [235, 245, 260, 280, 295, 310, 285, 275, 290, 305, 320, 340],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 2,
        fill: true,
      },
    ],
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Government Spending Analysis</h1>
          <p className="text-slate-400">Comprehensive budget allocation and expenditure tracking</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button icon={<Download size={18} />} onClick={handleExportCSV}>
            Export CSV
          </Button>
          <Button variant="secondary" icon={<FileText size={18} />} onClick={handleExportPDF}>
            Export Report
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <p className="text-slate-400 text-sm mb-2">Total Spending</p>
          <p className="text-3xl font-bold text-blue-400">₹2.84T</p>
          <p className="text-xs text-slate-500 mt-2 flex items-center">
            <TrendingUp size={12} className="mr-1 text-green-400" />
            4.2% vs last year
          </p>
        </Card>
        <Card>
          <p className="text-slate-400 text-sm mb-2">Budget Utilization</p>
          <p className="text-3xl font-bold text-green-400">85.4%</p>
          <p className="text-xs text-slate-500 mt-2">Of fiscal year budget</p>
        </Card>
        <Card>
          <p className="text-slate-400 text-sm mb-2">Remaining Budget</p>
          <p className="text-3xl font-bold text-orange-400">₹478.6B</p>
          <p className="text-xs text-slate-500 mt-2">For remaining months</p>
        </Card>
        <Card>
          <p className="text-slate-400 text-sm mb-2">Over-Budget Items</p>
          <p className="text-3xl font-bold text-red-400">2</p>
          <p className="text-xs text-slate-500 mt-2">Education, Agriculture</p>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="block text-white text-sm font-medium mb-2">Search Category</label>
            <SearchBar
              placeholder="Search spending category..."
              value={searchQuery}
              onChange={setSearchQuery}
            />
          </div>
          <div>
            <label className="block text-white text-sm font-medium mb-2">Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 focus:border-blue-500 focus:outline-none"
            >
              <option value={2023}>2023</option>
              <option value={2024}>2024</option>
              <option value={2025}>2025</option>
            </select>
          </div>
          <div>
            <label className="block text-white text-sm font-medium mb-2">Department</label>
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 focus:border-blue-500 focus:outline-none"
            >
              <option value="all">All Departments</option>
              {departments.map(dept => (
                <option key={dept.name} value={dept.name}>{dept.name}</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={selectedCategory} onTabChange={setSelectedCategory} />

      {selectedCategory === 'overview' && (
        <>
          {/* Overview Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <h2 className="text-2xl font-bold text-white mb-6">Spending vs Budget</h2>
              <BarChart data={chartData} />
            </Card>
            <Card>
              <h2 className="text-2xl font-bold text-white mb-6">Budget Distribution</h2>
              <PieChart data={pieChartData} />
            </Card>
          </div>

          {/* Detailed Table */}
          <Card>
            <h2 className="text-2xl font-bold text-white mb-6">Category Details</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Category</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Budgeted</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Spent</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Remaining</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Status</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCategories.map((category, index) => (
                    <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                      <td className="py-3 px-4 text-white font-medium">{category.name}</td>
                      <td className="py-3 px-4 text-slate-300">₹{category.budgeted.toFixed(1)}B</td>
                      <td className="py-3 px-4 text-slate-300">₹{category.spent.toFixed(1)}B</td>
                      <td className={`py-3 px-4 font-medium ${category.remaining > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        ₹{Math.abs(category.remaining).toFixed(1)}B
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={category.status} />
                      </td>
                      <td className="py-3 px-4">
                        {category.trend > 0 ? (
                          <span className="text-green-400 flex items-center">
                            <TrendingUp size={14} className="mr-1" />
                            +{category.trend.toFixed(1)}%
                          </span>
                        ) : (
                          <span className="text-red-400 flex items-center">
                            <TrendingDown size={14} className="mr-1" />
                            {category.trend.toFixed(1)}%
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {selectedCategory === 'departments' && (
        <>
          <Card>
            <h2 className="text-2xl font-bold text-white mb-6">Departmental Spending</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Department</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Current Year</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Previous Year</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Change</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Growth %</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">% of Total</th>
                  </tr>
                </thead>
                <tbody>
                  {departments.map((dept, index) => (
                    <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                      <td className="py-3 px-4 text-white font-medium">{dept.name}</td>
                      <td className="py-3 px-4 text-slate-300">₹{dept.current.toFixed(1)}B</td>
                      <td className="py-3 px-4 text-slate-300">₹{dept.previous.toFixed(1)}B</td>
                      <td className={`py-3 px-4 font-medium ${dept.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        ₹{dept.change.toFixed(1)}B
                      </td>
                      <td className={`py-3 px-4 font-medium ${dept.growth > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {dept.growth > 0 ? '+' : ''}{dept.growth.toFixed(1)}%
                      </td>
                      <td className="py-3 px-4 text-slate-300">{dept.allocation}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {selectedCategory === 'trends' && (
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">12-Month Spending Trend</h2>
          <LineChart data={lineChartData} />
        </Card>
      )}

      {selectedCategory === 'forecast' && (
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">Spending Forecast</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <p className="text-slate-400 text-sm mb-2">Q1 Projected</p>
              <p className="text-2xl font-bold text-blue-400">₹740B</p>
              <p className="text-xs text-slate-500 mt-2">Based on current trend</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <p className="text-slate-400 text-sm mb-2">Q2 Projected</p>
              <p className="text-2xl font-bold text-blue-400">₹785B</p>
              <p className="text-xs text-slate-500 mt-2">Seasonal increase expected</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <p className="text-slate-400 text-sm mb-2">Year-End Projection</p>
              <p className="text-2xl font-bold text-green-400">₹3.1T</p>
              <p className="text-xs text-slate-500 mt-2">9% increase vs last year</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default GovernmentSpending;
