import React, { useState, useEffect } from 'react';
import {
  Map as MapIcon,
  AlertCircle,
  BarChart3,
  Flame,
  Droplet,
  AlertTriangle,
  Filter,
  Search,
  Navigation,
  Zap,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SearchBar from '../components/ui/SearchBar';
import { useStore } from '../stores/useStore';

const Maps: React.FC = () => {
  const { issues, spending, generateHeatmap } = useStore();
  const [heatmapData, setHeatmapData] = useState<any>(null);
  const [mapView, setMapView] = useState<'issues' | 'spending' | 'crisis'>('issues');
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const loadHeatmap = async () => {
      const data = await generateHeatmap();
      setHeatmapData(data);
    };
    loadHeatmap();
  }, [generateHeatmap]);

  const crisisLocations = [
    { location: 'District A', type: 'flood', severity: 'critical', coordinates: 'N28.7041, E77.1025' },
    { location: 'District B', type: 'drought', severity: 'high', coordinates: 'N26.2389, E73.1705' },
    { location: 'District C', type: 'infrastructure', severity: 'medium', coordinates: 'N23.1815, E79.9864' },
    { location: 'District D', type: 'health', severity: 'high', coordinates: 'N21.1767, E79.8711' },
  ];

  const topDistricts = heatmapData
    ? Object.entries(heatmapData)
        .map(([district, data]: any) => ({ district, ...data }))
        .sort((a: any, b: any) => b.count - a.count)
        .slice(0, 10)
    : [];

  const filteredDistricts = topDistricts.filter(d =>
    d.district.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const spendingByDistrict = spending.slice(0, 10);

  const getColorByIntensity = (value: number, max: number) => {
    const intensity = value / max;
    if (intensity > 0.7) return 'bg-red-600';
    if (intensity > 0.4) return 'bg-orange-500';
    if (intensity > 0.2) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const maxIssues = Math.max(...topDistricts.map((d: any) => d.count), 1);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Maps & Geo-Services</h1>
        <p className="text-slate-400">Location-based government insights and crisis tracking</p>
      </div>

      {/* Map View Selector */}
      <Card>
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={() => setMapView('issues')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              mapView === 'issues'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <AlertCircle className="inline mr-2" size={18} />
            Issue Hotspots
          </button>
          <button
            onClick={() => setMapView('spending')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              mapView === 'spending'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <BarChart3 className="inline mr-2" size={18} />
            Spending Distribution
          </button>
          <button
            onClick={() => setMapView('crisis')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              mapView === 'crisis'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Flame className="inline mr-2" size={18} />
            Live Crisis Map
          </button>
        </div>

        {/* Map Visualization */}
        <div className="bg-slate-800 rounded-lg p-8 text-center min-h-[400px] flex items-center justify-center border border-slate-700">
          <div className="text-center">
            <MapIcon size={64} className="mx-auto mb-4 text-slate-500" />
            <p className="text-slate-400 text-lg mb-2">Interactive Map View</p>
            <p className="text-slate-500 text-sm">Integration with mapping libraries (Google Maps, Mapbox)</p>
            <div className="mt-4 text-slate-500 text-sm">
              {mapView === 'issues' && 'Displaying complaint hotspots by district'}
              {mapView === 'spending' && 'Displaying budget distribution across regions'}
              {mapView === 'crisis' && 'Displaying real-time crisis locations'}
            </div>
          </div>
        </div>
      </Card>

      {mapView === 'issues' && (
        <>
          {/* Issue Hotspots Heatmap */}
          <Card>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-4">Issue Hotspots by District</h2>
              <SearchBar
                placeholder="Search districts..."
                value={searchQuery}
                onChange={setSearchQuery}
              />
            </div>

            <div className="space-y-3">
              {filteredDistricts.map((district: any, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedDistrict(selectedDistrict === district.district ? null : district.district)}
                  className="cursor-pointer p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-white">{district.district}</h3>
                    <span className="px-3 py-1 bg-slate-700 rounded-full text-sm font-medium text-slate-300">
                      {district.count} issues
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${getColorByIntensity(district.count, maxIssues)}`}
                        style={{ width: `${(district.count / maxIssues) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm text-slate-400">Severity: {district.severity}</span>
                  </div>
                  {selectedDistrict === district.district && (
                    <div className="mt-4 pt-4 border-t border-slate-700">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-slate-400">Total Issues</p>
                          <p className="text-2xl font-bold text-white">{district.count}</p>
                        </div>
                        <div>
                          <p className="text-slate-400">Severity Score</p>
                          <p className="text-2xl font-bold text-orange-400">{district.severity}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </>
      )}

      {mapView === 'spending' && (
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">Budget Distribution by Region</h2>
          <div className="space-y-4">
            {spendingByDistrict.map((item: any, index) => (
              <div key={index} className="p-4 bg-slate-800/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-white">{item.department || `Region ${index + 1}`}</h3>
                  <span className="font-bold text-blue-400">₹{(item.amount / 1000000).toFixed(1)}M</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                    style={{ width: `${(item.amount / Math.max(...spendingByDistrict.map((d: any) => d.amount), 1)) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {mapView === 'crisis' && (
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">Real-Time Crisis Locations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {crisisLocations.map((crisis, index) => (
              <div
                key={index}
                className="p-4 bg-slate-800/50 rounded-lg border-l-4 border-red-500"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-white">{crisis.location}</h3>
                    <p className="text-sm text-slate-400 mt-1">
                      <Navigation size={14} className="inline mr-1" />
                      {crisis.coordinates}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    crisis.severity === 'critical' ? 'bg-red-600 text-white' :
                    crisis.severity === 'high' ? 'bg-orange-600 text-white' :
                    'bg-yellow-600 text-white'
                  }`}>
                    {crisis.severity.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  {crisis.type === 'flood' && <Droplet size={16} className="text-blue-400" />}
                  {crisis.type === 'drought' && <AlertTriangle size={16} className="text-orange-400" />}
                  {crisis.type === 'infrastructure' && <Zap size={16} className="text-yellow-400" />}
                  {crisis.type === 'health' && <AlertCircle size={16} className="text-red-400" />}
                  <span className="text-slate-300 capitalize">{crisis.type}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Statistics Summary */}
      <Card>
        <h2 className="text-2xl font-bold text-white mb-6">Geographic Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-slate-800/50 rounded-lg">
            <p className="text-slate-400 text-sm mb-2">Total Districts</p>
            <p className="text-3xl font-bold text-white">{topDistricts.length}</p>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-lg">
            <p className="text-slate-400 text-sm mb-2">Total Issues</p>
            <p className="text-3xl font-bold text-red-400">{issues.length}</p>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-lg">
            <p className="text-slate-400 text-sm mb-2">High Severity Areas</p>
            <p className="text-3xl font-bold text-orange-400">{topDistricts.filter((d: any) => d.severity > 10).length}</p>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-lg">
            <p className="text-slate-400 text-sm mb-2">Active Crisis</p>
            <p className="text-3xl font-bold text-blue-400">{crisisLocations.length}</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Maps;
