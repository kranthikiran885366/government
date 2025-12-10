import React, { useState, useEffect } from 'react';
import {
  Sprout,
  Filter,
  TrendingUp,
  TrendingDown,
  Clock,
  Search,
  AlertTriangle,
  Bell,
  Target,
  LineChart as LineChartIcon,
  CheckCircle2,
  AlertCircle,
  Download,
  Eye,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SearchBar from '../components/ui/SearchBar';
import LineChart from '../components/charts/LineChart';
import { useStore } from '../stores/useStore';

interface CropPrice {
  id: number;
  name: string;
  category: string;
  msp: number;
  marketPrice: number;
  unit: string;
  change: number;
  updated: string;
  trend: 'up' | 'down' | 'stable';
  volatility: number;
  region: string;
}

const AgriculturePrices: React.FC = () => {
  const { predictAgriculturePrice } = useStore();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [predictions, setPredictions] = useState<any>({});
  const [selectedCrop, setSelectedCrop] = useState<number | null>(null);

  const crops: CropPrice[] = [
    {
      id: 1,
      name: 'Paddy (Common)',
      category: 'cereals',
      msp: 2040,
      marketPrice: 2250,
      unit: 'quintal',
      change: 2.5,
      updated: '2 hours ago',
      trend: 'up',
      volatility: 3.2,
      region: 'All India',
    },
    {
      id: 2,
      name: 'Wheat',
      category: 'cereals',
      msp: 2125,
      marketPrice: 2350,
      unit: 'quintal',
      change: 1.2,
      updated: '3 hours ago',
      trend: 'up',
      volatility: 2.1,
      region: 'North India',
    },
    {
      id: 3,
      name: 'Chick Pea (Desi)',
      category: 'pulses',
      msp: 5300,
      marketPrice: 5800,
      unit: 'quintal',
      change: -1.5,
      updated: '1 hour ago',
      trend: 'down',
      volatility: 4.8,
      region: 'Central India',
    },
    {
      id: 4,
      name: 'Cotton',
      category: 'oilseeds',
      msp: 5815,
      marketPrice: 6200,
      unit: 'quintal',
      change: 0.8,
      updated: '4 hours ago',
      trend: 'stable',
      volatility: 5.1,
      region: 'Gujarat, Maharashtra',
    },
    {
      id: 5,
      name: 'Groundnut',
      category: 'oilseeds',
      msp: 5850,
      marketPrice: 6500,
      unit: 'quintal',
      change: 3.2,
      updated: '2 hours ago',
      trend: 'up',
      volatility: 4.2,
      region: 'South India',
    },
    {
      id: 6,
      name: 'Soybean',
      category: 'oilseeds',
      msp: 3880,
      marketPrice: 4200,
      unit: 'quintal',
      change: -2.1,
      updated: '5 hours ago',
      trend: 'down',
      volatility: 6.5,
      region: 'Madhya Pradesh',
    },
  ];

  const recommendations = [
    { crop: 'Paddy', action: 'BUY', reason: 'Price trending up, good market demand' },
    { crop: 'Groundnut', action: 'HOLD', reason: 'Volatile market, wait for stability' },
    { crop: 'Soybean', action: 'SELL', reason: 'Price declining, recommend selling now' },
    { crop: 'Wheat', action: 'BUY', reason: 'MSP increase expected soon' },
  ];

  const priceAlerts = [
    {
      id: 1,
      crop: 'Paddy',
      type: 'up',
      message: 'Price increased by ₹50/quintal in last 24 hours',
      severity: 'high',
      time: '2 hours ago',
    },
    {
      id: 2,
      crop: 'Wheat',
      type: 'msp',
      message: 'MSP expected to be revised next month',
      severity: 'medium',
      time: '4 hours ago',
    },
    {
      id: 3,
      crop: 'Soybean',
      type: 'down',
      message: 'Price drop alert: -₹100 in last 48hrs',
      severity: 'high',
      time: '6 hours ago',
    },
  ];

  useEffect(() => {
    const loadPredictions = async () => {
      const newPredictions: any = {};
      for (const crop of crops) {
        const pred = await predictAgriculturePrice(crop.name, 30);
        if (pred) {
          newPredictions[crop.id] = pred;
        }
      }
      setPredictions(newPredictions);
    };
    loadPredictions();
  }, [predictAgriculturePrice]);

  const filteredCrops = crops.filter(crop => {
    const matchesSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || crop.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const chartData = {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7', 'Day 8'],
    datasets: [
      {
        label: 'Paddy Market Price',
        data: [2200, 2215, 2230, 2225, 2240, 2250, 2260, 2280],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        borderWidth: 2,
        fill: true,
      },
    ],
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Agriculture & Market Prices</h1>
          <p className="text-slate-400">MSP comparison, market analysis & price predictions for farmers</p>
        </div>
        <Button icon={<Download size={18} />}>
          Export Prices
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <p className="text-slate-400 text-sm mb-2">Avg Market Price</p>
          <p className="text-3xl font-bold text-green-400">₹2,875</p>
          <p className="text-xs text-slate-500 mt-2">Across tracked commodities</p>
        </Card>
        <Card>
          <p className="text-slate-400 text-sm mb-2">Best Price Commodity</p>
          <p className="text-3xl font-bold text-blue-400">Groundnut</p>
          <p className="text-xs text-slate-500 mt-2">₹6,500/quintal</p>
        </Card>
        <Card>
          <p className="text-slate-400 text-sm mb-2">Highest Volatility</p>
          <p className="text-3xl font-bold text-orange-400">Soybean</p>
          <p className="text-xs text-slate-500 mt-2">6.5% volatility</p>
        </Card>
      </div>

      {/* Price Alerts */}
      <Card>
        <div className="flex items-center space-x-2 mb-6">
          <Bell size={24} className="text-yellow-400" />
          <h2 className="text-2xl font-bold text-white">Market Alerts</h2>
        </div>
        <div className="space-y-3">
          {priceAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border-l-4 flex items-start justify-between ${
                alert.severity === 'high'
                  ? 'bg-red-900/20 border-red-500'
                  : 'bg-yellow-900/20 border-yellow-500'
              }`}
            >
              <div>
                <h3 className="font-semibold text-white">{alert.crop}</h3>
                <p className="text-slate-400 text-sm mt-1">{alert.message}</p>
                <p className="text-xs text-slate-500 mt-2">{alert.time}</p>
              </div>
              {alert.type === 'up' && <TrendingUp className="text-green-400" size={20} />}
              {alert.type === 'down' && <TrendingDown className="text-red-400" size={20} />}
              {alert.type === 'msp' && <Target className="text-blue-400" size={20} />}
            </div>
          ))}
        </div>
      </Card>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="block text-white text-sm font-medium mb-2">Search Commodity</label>
            <SearchBar
              placeholder="Search by crop name..."
              value={searchQuery}
              onChange={setSearchQuery}
            />
          </div>
          <div>
            <label className="block text-white text-sm font-medium mb-2">Category</label>
            <select
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 focus:border-blue-500 focus:outline-none"
            >
              <option value="all">All Crops</option>
              <option value="cereals">Cereals</option>
              <option value="pulses">Pulses</option>
              <option value="oilseeds">Oilseeds</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Price Comparison Table */}
      <Card>
        <h2 className="text-2xl font-bold text-white mb-6">MSP vs Market Price Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-slate-400 font-semibold">Commodity</th>
                <th className="text-left py-3 px-4 text-slate-400 font-semibold">MSP</th>
                <th className="text-left py-3 px-4 text-slate-400 font-semibold">Market Price</th>
                <th className="text-left py-3 px-4 text-slate-400 font-semibold">Difference</th>
                <th className="text-left py-3 px-4 text-slate-400 font-semibold">24h Change</th>
                <th className="text-left py-3 px-4 text-slate-400 font-semibold">Volatility</th>
                <th className="text-left py-3 px-4 text-slate-400 font-semibold">Prediction</th>
              </tr>
            </thead>
            <tbody>
              {filteredCrops.map((crop) => {
                const prediction = predictions[crop.id];
                const difference = crop.marketPrice - crop.msp;
                return (
                  <tr
                    key={crop.id}
                    className="border-b border-slate-700/50 hover:bg-slate-800/50 cursor-pointer"
                    onClick={() => setSelectedCrop(selectedCrop === crop.id ? null : crop.id)}
                  >
                    <td className="py-3 px-4 text-white font-medium">{crop.name}</td>
                    <td className="py-3 px-4 text-slate-300">₹{crop.msp}</td>
                    <td className="py-3 px-4 text-slate-300">₹{crop.marketPrice}</td>
                    <td className={`py-3 px-4 font-semibold ${difference > 0 ? 'text-green-400' : 'text-red-400'}`}>
                      ₹{difference > 0 ? '+' : ''}{difference}
                    </td>
                    <td className="py-3 px-4">
                      {crop.trend === 'up' ? (
                        <span className="text-green-400 flex items-center">
                          <TrendingUp size={14} className="mr-1" />
                          +{crop.change}%
                        </span>
                      ) : crop.trend === 'down' ? (
                        <span className="text-red-400 flex items-center">
                          <TrendingDown size={14} className="mr-1" />
                          {crop.change}%
                        </span>
                      ) : (
                        <span className="text-slate-400">-{crop.change}%</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-300">{crop.volatility}%</td>
                    <td className="py-3 px-4">
                      {prediction ? (
                        <span className="text-blue-400 font-medium">
                          ₹{prediction.predictedPrice}
                          <span className="text-xs text-slate-400 ml-1">
                            ({prediction.trend === 'up' ? '+' : '-'}{Math.abs(prediction.predictedPrice - crop.marketPrice)})
                          </span>
                        </span>
                      ) : (
                        <span className="text-slate-500">Loading...</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {selectedCrop && (
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">
            {filteredCrops.find(c => c.id === selectedCrop)?.name} - 8 Day Trend
          </h2>
          <LineChart data={chartData} />
        </Card>
      )}

      {/* AI Recommendations */}
      <Card>
        <h2 className="text-2xl font-bold text-white mb-6">AI-Powered Farming Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border border-slate-700 ${
                rec.action === 'BUY'
                  ? 'bg-green-900/20'
                  : rec.action === 'SELL'
                  ? 'bg-red-900/20'
                  : 'bg-yellow-900/20'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-white">{rec.crop}</h3>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-bold ${
                    rec.action === 'BUY'
                      ? 'bg-green-600 text-white'
                      : rec.action === 'SELL'
                      ? 'bg-red-600 text-white'
                      : 'bg-yellow-600 text-white'
                  }`}
                >
                  {rec.action}
                </span>
              </div>
              <p className="text-slate-400 text-sm">{rec.reason}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Regional Price Differences */}
      <Card>
        <h2 className="text-2xl font-bold text-white mb-6">Regional Price Variations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCrops.slice(0, 4).map((crop) => (
            <div key={crop.id} className="p-4 bg-slate-800/50 rounded-lg">
              <h3 className="text-white font-semibold mb-3">{crop.name}</h3>
              <p className="text-slate-400 text-sm mb-3">Region: {crop.region}</p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Highest:</span>
                  <span className="text-blue-400 font-semibold">₹{crop.marketPrice + 200}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Average:</span>
                  <span className="text-slate-300 font-semibold">₹{crop.marketPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Lowest:</span>
                  <span className="text-orange-400 font-semibold">₹{crop.marketPrice - 150}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AgriculturePrices;
