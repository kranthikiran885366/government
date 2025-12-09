import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Activity,
  AlertCircle,
  BarChart3,
  PieChart,
  Calendar,
  Download,
  Filter,
  Zap,
  Target,
  Eye,
} from 'lucide-react';
import Card from '../components/ui/Card';
import DataCard from '../components/ui/DataCard';
import Button from '../components/ui/Button';
import BarChart from '../components/charts/BarChart';
import LineChart from '../components/charts/LineChart';
import PieChart as PieChartComponent from '../components/charts/PieChart';
import { useStore } from '../stores/useStore';

const Analytics: React.FC = () => {
  const { issues, spending, feedback, generateReport, generateHeatmap } = useStore();
  const [timeRange, setTimeRange] = useState('30d');
  const [heatmapData, setHeatmapData] = useState<any>(null);
  const [reportData, setReportData] = useState<any>(null);

  useEffect(() => {
    const loadAnalytics = async () => {
      const heatmap = await generateHeatmap();
      setHeatmapData(heatmap);
      const report = await generateReport();
      setReportData(report);
    };
    loadAnalytics();
  }, [generateReport, generateHeatmap]);

  const sentimentAnalysis = {
    positive: feedback.filter(f => (f.sentiment || 'neutral') === 'positive').length,
    neutral: feedback.filter(f => (f.sentiment || 'neutral') === 'neutral').length,
    negative: feedback.filter(f => (f.sentiment || 'neutral') === 'negative').length,
  };

  const issueResolution = {
    resolved: issues.filter(i => i.status === 'resolved').length,
    pending: issues.filter(i => i.status === 'pending').length,
    inProgress: issues.filter(i => i.status === 'in_progress').length,
  };

  const resolutionRate = issues.length > 0 
    ? Math.round((issueResolution.resolved / issues.length) * 100)
    : 0;

  const topIssueDistricts = heatmapData 
    ? Object.entries(heatmapData)
        .map(([district, data]: any) => ({ district, ...data }))
        .sort((a: any, b: any) => b.count - a.count)
        .slice(0, 5)
    : [];

  const insightCards = [
    {
      title: 'Issue Resolution Rate',
      value: `${resolutionRate}%`,
      change: 12,
      changeLabel: 'vs last month',
      icon: <Target size={24} />,
      color: 'bg-green-600',
      trend: 'up' as const,
    },
    {
      title: 'Average Issue Resolution Time',
      value: reportData?.summary?.avgResolutionDays || '8 days',
      change: -15,
      changeLabel: 'faster than average',
      icon: <Activity size={24} />,
      color: 'bg-blue-600',
      trend: 'down' as const,
    },
    {
      title: 'Public Sentiment Score',
      value: '7.2/10',
      change: 8,
      changeLabel: 'from last week',
      icon: <Eye size={24} />,
      color: 'bg-purple-600',
      trend: 'up' as const,
    },
    {
      title: 'Trending Issues',
      value: issues.length,
      change: 24,
      changeLabel: 'new issues reported',
      icon: <Zap size={24} />,
      color: 'bg-orange-600',
      trend: 'up' as const,
    },
  ];

  const chartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
    datasets: [
      {
        label: 'Issues Reported',
        data: [12, 19, 8, 15, 22],
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Analytics & Insights</h1>
        <p className="text-slate-400">Machine learning powered analytics for data-driven decisions</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {insightCards.map((card, index) => (
          <DataCard
            key={index}
            title={card.title}
            value={card.value}
            change={card.change}
            changeLabel={card.changeLabel}
            icon={card.icon}
            color={card.color}
            trend={card.trend}
          />
        ))}
      </div>

      {/* Time Range Filter */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Trends & Analysis</h2>
          <div className="flex items-center space-x-2">
            <Filter size={18} className="text-slate-400" />
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-slate-800 text-white rounded-lg px-4 py-2 border border-slate-700 focus:border-blue-500 focus:outline-none"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last Year</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <LineChart data={chartData} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Sentiment Distribution</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-slate-400">Positive</span>
                  <span className="text-sm font-semibold text-green-400">{sentimentAnalysis.positive}</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-500 rounded-full" 
                    style={{ width: `${(sentimentAnalysis.positive / feedback.length) * 100 || 0}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-slate-400">Neutral</span>
                  <span className="text-sm font-semibold text-yellow-400">{sentimentAnalysis.neutral}</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-yellow-500 rounded-full" 
                    style={{ width: `${(sentimentAnalysis.neutral / feedback.length) * 100 || 0}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-slate-400">Negative</span>
                  <span className="text-sm font-semibold text-red-400">{sentimentAnalysis.negative}</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-red-500 rounded-full" 
                    style={{ width: `${(sentimentAnalysis.negative / feedback.length) * 100 || 0}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Issue Resolution Status */}
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">Issue Resolution Status</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-slate-300">Resolved</span>
              </div>
              <span className="text-2xl font-bold text-green-400">{issueResolution.resolved}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="text-slate-300">In Progress</span>
              </div>
              <span className="text-2xl font-bold text-yellow-400">{issueResolution.inProgress}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-slate-300">Pending</span>
              </div>
              <span className="text-2xl font-bold text-red-400">{issueResolution.pending}</span>
            </div>
          </div>
        </Card>

        {/* Top Issue Districts */}
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">Top Issue Hotspots</h2>
          <div className="space-y-3">
            {topIssueDistricts.map((item: any, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                  <span className="text-sm font-medium text-slate-300 w-32 truncate">
                    {item.district}
                  </span>
                  <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full"
                      style={{ width: `${(item.count / Math.max(...topIssueDistricts.map((d: any) => d.count), 1)) * 100}%` }}
                    />
                  </div>
                </div>
                <span className="text-sm font-semibold text-slate-300 ml-3">{item.count}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Export Report */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Generate Report</h2>
            <p className="text-slate-400">Download comprehensive analytics report</p>
          </div>
          <Button 
            icon={<Download size={18} />}
            onClick={() => {
              const element = document.createElement('a');
              element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(JSON.stringify(reportData, null, 2)));
              element.setAttribute('download', 'analytics-report.json');
              element.style.display = 'none';
              document.body.appendChild(element);
              element.click();
              document.body.removeChild(element);
            }}
          >
            Download Report
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Analytics;