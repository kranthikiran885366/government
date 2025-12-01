import React, { useState } from 'react';
import {
  Sprout,
  Filter,
  DownloadCloud,
  TrendingUp,
  TrendingDown,
  Clock,
  Info,
  Search,
  AlertTriangle,
  Bell,
  Zap,
  Target,
  BarChart3,
  LineChart as LineChartIcon,
  Eye,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SearchBar from '../components/ui/SearchBar';
import ChartCard from '../components/ui/ChartCard';
import LineChart from '../components/charts/LineChart';

interface CropPrice {
  id: number;
  name: string;
  category: string;
  government: number;
  market: number;
  unit: string;
  change: number;
  updated: string;
  trend: 'up' | 'down' | 'stable';
  forecast: number;
  forecastChange: number;
  volatility: number;
}

interface PriceAlert {
  crop: string;
  type: 'target-reached' | 'price-drop' | 'msp-update';
  message: string;
  timestamp: string;
  severity: 'high' | 'medium' | 'low';
}

const AgriculturePrices: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [priceAlerts] = useState<PriceAlert[]>([
    {
      crop: 'Paddy',
      type: 'target-reached',
      message: 'Target price of ₹2200 reached',
      timestamp: '2 hours ago',
      severity: 'high',
    },
    {
      crop: 'Wheat',
      type: 'msp-update',
      message: 'MSP expected to increase next month',
      timestamp: '4 hours ago',
      severity: 'medium',
    },
    {
      crop: 'Cotton',
      type: 'price-drop',
      message: 'Price drop alert: -₹100 in 24hrs',
      timestamp: '6 hours ago',
      severity: 'high',
    },
  ]);

  const crops: CropPrice[] = [
    {
      id: 1,
      name: 'Paddy (Common)',
      category: 'cereals',
      government: 2040,
      market: 2250,
      unit: 'quintal',
      change: 2.5,
      updated: '2 hours ago',
      trend: 'up',
      forecast: 2350,
      forecastChange: 4.4,
      volatility: 3.2,
    },
    {
      id: 2,
      name: 'Wheat',
      category: 'cereals',
      government: 2125,
      market: 2350,
      unit: 'quintal',
      change: 1.2,
      updated: '4 hours ago',
      trend: 'up',
      forecast: 2400,
      forecastChange: 2.1,
      volatility: 2.1,
    },
    {
      id: 3,
      name: 'Cotton (Medium)',
      category: 'fibers',
      government: 6080,
      market: 6700,
      unit: 'quintal',
      change: -0.8,
      updated: '1 day ago',
      trend: 'down',
      forecast: 6500,
      forecastChange: -3.0,
      volatility: 4.5,
    },
    {
      id: 4,
      name: 'Soybean',
      category: 'oilseeds',
      government: 4300,
      market: 4550,
      unit: 'quintal',
      change: 3.2,
      updated: '6 hours ago',
      trend: 'up',
      forecast: 4700,
      forecastChange: 3.3,
      volatility: 2.8,
    },
    {
      id: 5,
      name: 'Mustard',
      category: 'oilseeds',
      government: 5050,
      market: 5200,
      unit: 'quintal',
      change: 0,
      updated: '1 day ago',
      trend: 'stable',
      forecast: 5250,
      forecastChange: 0.96,
      volatility: 1.5,
    },
    {
      id: 6,
      name: 'Green Chili',
      category: 'vegetables',
      government: 0,
      market: 3500,
      unit: 'quintal',
      change: -4.3,
      updated: '3 hours ago',
      trend: 'down',
      forecast: 3200,
      forecastChange: -8.6,
      volatility: 6.2,
    },
    {
      id: 7,
      name: 'Tur/Arhar Dal',
      category: 'pulses',
      government: 6600,
      market: 7200,
      unit: 'quintal',
      change: 5.1,
      updated: '12 hours ago',
      trend: 'up',
      forecast: 7500,
      forecastChange: 4.2,
      volatility: 3.8,
    },
    {
      id: 8,
      name: 'Sugarcane',
      category: 'cash-crops',
      government: 315,
      market: 330,
      unit: 'quintal',
      change: 0.5,
      updated: '2 days ago',
      trend: 'stable',
      forecast: 340,
      forecastChange: 3.0,
      volatility: 1.2,
    },
  ];

  const categories = [
    { id: 'all', label: 'All Crops' },
    { id: 'cereals', label: 'Cereals' },
    { id: 'pulses', label: 'Pulses' },
    { id: 'oilseeds', label: 'Oilseeds' },
    { id: 'fibers', label: 'Fibers' },
    { id: 'vegetables', label: 'Vegetables' },
    { id: 'cash-crops', label: 'Cash Crops' },
  ];

  const filteredCrops = activeCategory === 'all'
    ? crops
    : crops.filter((crop) => crop.category === activeCategory);

  const getSeverityColor = (severity: string) => {
    if (severity === 'high') return 'bg-red-50 border-red-200 text-red-800';
    if (severity === 'medium') return 'bg-yellow-50 border-yellow-200 text-yellow-800';
    return 'bg-blue-50 border-blue-200 text-blue-800';
  };

  const getAlertIcon = (severity: string) => {
    if (severity === 'high') return <AlertTriangle size={16} />;
    if (severity === 'medium') return <Bell size={16} />;
    return <Info size={16} />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Agricultural Price Intelligence</h1>
          <p className="text-slate-600 mt-1">
            Real-time prices, forecasts, and market analysis for agricultural commodities
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <SearchBar
            placeholder="Search crops..."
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

      {/* Price Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {priceAlerts.map((alert, index) => (
          <div key={index} className={`p-4 rounded-lg border ${getSeverityColor(alert.severity)} flex items-start`}>
            <div className="mr-3 flex-shrink-0 mt-0.5">{getAlertIcon(alert.severity)}</div>
            <div className="flex-grow">
              <p className="font-medium text-sm">{alert.crop}</p>
              <p className="text-sm mt-1">{alert.message}</p>
              <p className="text-xs mt-2 opacity-75">{alert.timestamp}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Market Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <p className="text-xs text-slate-600 font-medium">Avg Market Price</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">₹4,823</p>
          <p className="text-xs text-green-600 font-medium mt-2 flex items-center">
            <TrendingUp size={12} className="mr-1" /> +1.8% vs yesterday
          </p>
        </Card>
        <Card>
          <p className="text-xs text-slate-600 font-medium">MSP Average</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">₹4,424</p>
          <p className="text-xs text-blue-600 font-medium mt-2 flex items-center">
            <Eye size={12} className="mr-1" /> Government rate
          </p>
        </Card>
        <Card>
          <p className="text-xs text-slate-600 font-medium">Price Spread</p>
          <p className="text-2xl font-bold text-emerald-600 mt-2">₹399</p>
          <p className="text-xs text-slate-600 mt-2">Market advantage for farmers</p>
        </Card>
        <Card>
          <p className="text-xs text-slate-600 font-medium">Market Volatility</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">3.4%</p>
          <p className="text-xs text-yellow-600 font-medium mt-2 flex items-center">
            <Zap size={12} className="mr-1" /> Moderate volatility
          </p>
        </Card>
      </div>

      {/* Category Filter */}
      <div className="flex overflow-x-auto py-2 -mx-4 px-4 scrollbar-hide">
        <div className="flex space-x-2">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`px-4 py-2 text-sm rounded-full whitespace-nowrap transition-colors ${
                activeCategory === category.id
                  ? 'bg-emerald-100 text-emerald-800 font-medium'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Info Section */}
      <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100 flex items-start">
        <Info size={20} className="text-emerald-600 mt-0.5 mr-3 flex-shrink-0" />
        <div>
          <h3 className="font-medium text-emerald-900">About MSP and Market Prices</h3>
          <p className="text-sm text-emerald-800 mt-1">
            The Minimum Support Price (MSP) is the rate at which the government buys crops. Market prices
            represent current trading values. Comparing these helps farmers decide where to sell for best returns.
            Our forecasts use AI-powered price prediction models based on historical trends.
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Price Trends - Last 30 Days"
          subtitle="Historical price movements for major crops"
          icon={<LineChartIcon size={20} />}
        >
          <LineChart
            label="Price Trends (₹/quintal)"
            labels={['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8']}
            data={[2040, 2120, 2180, 2150, 2220, 2280, 2250, 2320]}
            borderColor="rgb(34, 197, 94)"
            backgroundColor="rgba(34, 197, 94, 0.1)"
          />
        </ChartCard>

        <ChartCard
          title="Price Forecast - Next 30 Days"
          subtitle="AI-powered price predictions"
          icon={<Target size={20} />}
        >
          <LineChart
            label="Forecasted Price (₹/quintal)"
            labels={['Day 5', 'Day 10', 'Day 15', 'Day 20', 'Day 25', 'Day 30']}
            data={[2350, 2400, 2450, 2480, 2520, 2580]}
            borderColor="rgb(59, 130, 246)"
            backgroundColor="rgba(59, 130, 246, 0.1)"
          />
        </ChartCard>
      </div>

      {/* Price Comparison & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Market vs. MSP Comparison">
          <div className="space-y-4">
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-medium text-green-900 mb-2">Favorable for Farmers</h4>
              <ul className="space-y-2 text-sm text-green-800">
                <li className="flex items-start">
                  <CheckCircle2 size={16} className="mr-2 flex-shrink-0 mt-0.5" />
                  <span>Paddy: Market price ₹210 above MSP (+10.3%)</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 size={16} className="mr-2 flex-shrink-0 mt-0.5" />
                  <span>Tur Dal: Market price ₹600 above MSP (+9.1%)</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 size={16} className="mr-2 flex-shrink-0 mt-0.5" />
                  <span>Soybean: Market price ₹250 above MSP (+5.8%)</span>
                </li>
              </ul>
            </div>

            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <h4 className="font-medium text-red-900 mb-2">Caution Area</h4>
              <ul className="space-y-2 text-sm text-red-800">
                <li className="flex items-start">
                  <AlertCircle size={16} className="mr-2 flex-shrink-0 mt-0.5" />
                  <span>Green Chili: High volatility (6.2%), prices trending down</span>
                </li>
              </ul>
            </div>
          </div>
        </Card>

        <Card title="Trading Recommendations">
          <div className="space-y-4">
            {[
              { action: 'HOLD/SELL SOON', crop: 'Paddy', reason: 'Already at favorable price', icon: '📈', color: 'bg-green-100' },
              { action: 'ACCUMULATE', crop: 'Wheat', reason: 'Strong upward forecast', icon: '🎯', color: 'bg-blue-100' },
              { action: 'WAIT', crop: 'Cotton', reason: 'Downtrend, wait for reversal', icon: '⏳', color: 'bg-yellow-100' },
              { action: 'CAUTION', crop: 'Green Chili', reason: 'High volatility risk', icon: '⚠️', color: 'bg-red-100' },
            ].map((rec, index) => (
              <div key={index} className={`p-3 rounded-lg ${rec.color}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-sm text-slate-900">{rec.crop}</p>
                    <p className="text-xs text-slate-700 mt-1">{rec.reason}</p>
                  </div>
                  <span className="text-lg">{rec.icon}</span>
                </div>
                <div className="mt-2 inline-block px-2 py-1 bg-white rounded text-xs font-medium text-slate-900">
                  {rec.action}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Crop Prices Table */}
      <Card title="Detailed Crop Prices & Forecasts">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-slate-50 text-left">
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Crop</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">MSP</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Market Price</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Spread</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">24h Change</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Forecast</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Volatility</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredCrops.map((crop) => (
                <tr key={crop.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{crop.name}</p>
                      <p className="text-xs text-slate-500 capitalize">{crop.category}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold text-slate-900">
                    {crop.government ? `₹${crop.government.toLocaleString()}` : 'Not set'}
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold text-slate-900">
                    ₹{crop.market.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {crop.government ? (
                      <span className={`font-medium ${crop.market > crop.government ? 'text-green-600' : 'text-red-600'}`}>
                        {crop.market > crop.government ? '+' : ''}
                        {Math.round(((crop.market - crop.government) / crop.government) * 100)}%
                      </span>
                    ) : (
                      <span className="text-slate-500">N/A</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center">
                      {crop.trend === 'up' ? (
                        <TrendingUp size={16} className="text-green-600 mr-1" />
                      ) : crop.trend === 'down' ? (
                        <TrendingDown size={16} className="text-red-600 mr-1" />
                      ) : (
                        <span className="w-4 h-0.5 bg-slate-400 mr-1"></span>
                      )}
                      <span
                        className={`text-sm font-medium ${
                          crop.trend === 'up'
                            ? 'text-green-600'
                            : crop.trend === 'down'
                            ? 'text-red-600'
                            : 'text-slate-500'
                        }`}
                      >
                        {crop.trend === 'stable' ? 'Stable' : `${crop.change > 0 ? '+' : ''}${crop.change}%`}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex items-center">
                      <span className="font-semibold text-slate-900">₹{crop.forecast.toLocaleString()}</span>
                      <span className={`ml-2 text-xs font-medium ${crop.forecastChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {crop.forecastChange >= 0 ? '+' : ''}{crop.forecastChange.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <div className={`inline-block px-2 py-1 rounded ${
                      crop.volatility > 4 ? 'bg-red-100 text-red-700' :
                      crop.volatility > 2 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {crop.volatility.toFixed(1)}%
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500 flex items-center">
                    <Clock size={14} className="mr-1" />
                    {crop.updated}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* API Note */}
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 flex items-start">
        <AlertCircle size={20} className="text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
        <div>
          <h3 className="font-medium text-blue-900">Real-time Price Updates</h3>
          <p className="text-sm text-blue-800 mt-1">
            Prices are updated every 6 hours from official government market platforms. Forecasts are generated
            using machine learning models trained on 5 years of historical data. Alert notifications are sent
            when significant price movements occur. Subscribe to price alerts for specific crops to stay informed.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AgriculturePrices;
