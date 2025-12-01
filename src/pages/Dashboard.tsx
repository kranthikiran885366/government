import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Users,
  Sprout,
  AlertTriangle,
  FileText,
  MessageSquareText,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  DivideIcon as LucideIcon,
  Calendar,
  Download,
  Filter,
  Zap,
  Eye,
  Award,
  Gauge,
  Activity,
  Target,
  AlertCircle,
} from 'lucide-react';
import Card from '../components/ui/Card';
import DataCard from '../components/ui/DataCard';
import SearchBar from '../components/ui/SearchBar';
import ChartCard from '../components/ui/ChartCard';
import Button from '../components/ui/Button';
import BarChart from '../components/charts/BarChart';
import LineChart from '../components/charts/LineChart';
import PieChart from '../components/charts/PieChart';

interface QuickLinkProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  to: string;
  color: string;
}

interface InsightCard {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: React.ReactNode;
  color: string;
  trend: 'up' | 'down' | 'stable';
}

const QuickLink: React.FC<QuickLinkProps> = ({ title, description, icon, to, color }) => (
  <Link to={to} className="block">
    <Card className="transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
      <div className="flex items-start">
        <div className={`p-3 rounded-lg ${color} text-white mr-4`}>
          {icon}
        </div>
        <div>
          <h3 className="font-medium text-slate-800">{title}</h3>
          <p className="text-sm text-slate-500 mt-1">{description}</p>
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <Button variant="transparent" size="sm" icon={<ArrowRight size={16} />}>
          View
        </Button>
      </div>
    </Card>
  </Link>
);

const Dashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState('30d');

  const quickLinks = [
    {
      title: 'Government Spending',
      description: 'Track real-time spending data and budget allocation',
      icon: <BarChart3 size={24} />,
      to: '/spending',
      color: 'bg-blue-600',
    },
    {
      title: 'Leader Performance',
      description: 'Monitor elected officials and their activities',
      icon: <Users size={24} />,
      to: '/leaders',
      color: 'bg-indigo-600',
    },
    {
      title: 'Agriculture Prices',
      description: 'Compare MSP with market prices for crops',
      icon: <Sprout size={24} />,
      to: '/agriculture',
      color: 'bg-emerald-600',
    },
    {
      title: 'Report Issues',
      description: 'Report corruption or accountability issues anonymously',
      icon: <AlertTriangle size={24} />,
      to: '/report',
      color: 'bg-orange-600',
    },
    {
      title: 'Scheme Details',
      description: 'Find information about government schemes and benefits',
      icon: <FileText size={24} />,
      to: '/schemes',
      color: 'bg-purple-600',
    },
    {
      title: 'Community Feedback',
      description: 'Share your feedback and join public discussions',
      icon: <MessageSquareText size={24} />,
      to: '/community',
      color: 'bg-rose-600',
    },
  ];

  const insightCards: InsightCard[] = [
    {
      title: 'Government Efficiency',
      value: '78.5%',
      change: 4.2,
      changeLabel: 'vs last quarter',
      icon: <Gauge size={20} />,
      color: 'bg-blue-50',
      trend: 'up',
    },
    {
      title: 'Budget Utilization',
      value: '62%',
      change: -2.5,
      changeLabel: 'of total budget',
      icon: <Target size={20} />,
      color: 'bg-green-50',
      trend: 'down',
    },
    {
      title: 'Issue Resolution Rate',
      value: '71.8%',
      change: 6.3,
      changeLabel: 'vs last month',
      icon: <Activity size={20} />,
      color: 'bg-purple-50',
      trend: 'up',
    },
    {
      title: 'Citizen Satisfaction',
      value: '7.2/10',
      change: 0.8,
      changeLabel: 'improvement',
      icon: <Eye size={20} />,
      color: 'bg-orange-50',
      trend: 'up',
    },
  ];

  const performanceMetrics = [
    { label: 'Healthcare', value: 85, color: 'bg-red-500' },
    { label: 'Education', value: 92, color: 'bg-blue-500' },
    { label: 'Infrastructure', value: 78, color: 'bg-yellow-500' },
    { label: 'Agriculture', value: 88, color: 'bg-green-500' },
    { label: 'Social Welfare', value: 81, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Header with Time Range Selector */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Government Transparency Dashboard</h1>
          <p className="text-slate-500 mt-1">
            Real-time analytics and insights for government accountability
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <SearchBar
            placeholder="Search schemes, leaders, or reports..."
            className="w-full sm:w-64"
            onSearch={(query) => console.log('Search:', query)}
          />
          <div className="flex gap-2">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            <Button variant="outline" size="md" icon={<Download size={18} />}>
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {insightCards.map((card, index) => (
          <div key={index} className={`${card.color} rounded-lg p-4 border border-slate-200`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-600 font-medium">{card.title}</p>
                <p className="text-2xl font-bold text-slate-900 mt-2">{card.value}</p>
                <div className="flex items-center mt-2">
                  {card.trend === 'up' ? (
                    <TrendingUp size={16} className="text-green-600 mr-1" />
                  ) : card.trend === 'down' ? (
                    <TrendingDown size={16} className="text-red-600 mr-1" />
                  ) : (
                    <Gauge size={16} className="text-slate-600 mr-1" />
                  )}
                  <span className={`text-xs font-medium ${
                    card.trend === 'up' ? 'text-green-600' :
                    card.trend === 'down' ? 'text-red-600' : 'text-slate-600'
                  }`}>
                    {card.trend === 'up' ? '+' : card.trend === 'down' ? '-' : ''}{Math.abs(card.change)}%
                  </span>
                  <span className="text-xs text-slate-600 ml-1">{card.changeLabel}</span>
                </div>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                card.color.replace('50', '500')
              } text-white`}>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Government Spending Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <DataCard
          title="Government Spending"
          value="₹2.84T"
          description="Current fiscal year"
          icon={<BarChart3 size={20} />}
          change={4.2}
          changeLabel="vs last year"
        />
        <DataCard
          title="Schemes Active"
          value="187"
          description="Active government schemes"
          icon={<FileText size={20} />}
          change={2.8}
          changeLabel="this month"
        />
        <DataCard
          title="Issues Reported"
          value="1,284"
          description="In the last 30 days"
          icon={<AlertTriangle size={20} />}
          change={-8.5}
          changeLabel="vs last month"
        />
        <DataCard
          title="Community Activity"
          value="24.7K"
          description="Citizen engagements"
          icon={<MessageSquareText size={20} />}
          change={12.3}
          changeLabel="this month"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Monthly Government Spending Overview"
          subtitle="Total expenditure across all departments"
          icon={<TrendingUp size={20} />}
        >
          <BarChart
            label="Spending (₹ Billions)"
            labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
            data={[235, 245, 260, 280, 295, 310, 285, 275, 290, 305, 320, 340]}
            backgroundColor="rgba(59, 130, 246, 0.8)"
            borderColor="rgb(59, 130, 246)"
          />
        </ChartCard>

        <ChartCard
          title="Recent Price Trends for Major Crops"
          subtitle="Agricultural commodity price movements"
          icon={<Sprout size={20} />}
        >
          <LineChart
            label="Crop Prices (₹/quintal)"
            labels={['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8']}
            data={[2040, 2150, 2200, 2180, 2220, 2300, 2280, 2350]}
            borderColor="rgb(34, 197, 94)"
            backgroundColor="rgba(34, 197, 94, 0.1)"
          />
        </ChartCard>
      </div>

      {/* Department Performance and Budget Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Department Performance Metrics">
          <div className="space-y-4">
            {performanceMetrics.map((metric, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">{metric.label}</span>
                  <span className="text-sm font-bold text-slate-900">{metric.value}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className={`${metric.color} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${metric.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <ChartCard title="Budget Distribution by Sector" icon={<Target size={20} />}>
          <PieChart
            label="Budget Allocation"
            labels={['Healthcare', 'Education', 'Infrastructure', 'Agriculture', 'Defense', 'Social Welfare', 'Other']}
            data={[583, 437, 612, 350, 525, 262, 88]}
          />
        </ChartCard>
      </div>

      {/* Predictive Analytics */}
      <Card title="Predictive Analytics & Forecasts">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border border-slate-200 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-slate-800">Budget Projection</h4>
              <Zap size={18} className="text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">₹3.1T</p>
            <p className="text-sm text-slate-600 mt-2">Expected fiscal year-end budget utilization</p>
            <div className="mt-3 flex items-center text-green-600 text-xs font-medium">
              <TrendingUp size={14} className="mr-1" />
              +8.9% projected increase
            </div>
          </div>

          <div className="p-4 border border-slate-200 rounded-lg bg-gradient-to-br from-emerald-50 to-emerald-100">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-slate-800">Issue Resolution</h4>
              <Activity size={18} className="text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">82%</p>
            <p className="text-sm text-slate-600 mt-2">Predicted resolution rate by quarter-end</p>
            <div className="mt-3 flex items-center text-green-600 text-xs font-medium">
              <TrendingUp size={14} className="mr-1" />
              +11% improvement trend
            </div>
          </div>

          <div className="p-4 border border-slate-200 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-slate-800">Citizen Engagement</h4>
              <Users size={18} className="text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">35K+</p>
            <p className="text-sm text-slate-600 mt-2">Projected active participants next month</p>
            <div className="mt-3 flex items-center text-green-600 text-xs font-medium">
              <TrendingUp size={14} className="mr-1" />
              +42% user growth forecast
            </div>
          </div>
        </div>
      </Card>

      {/* Recent Issues & Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Critical Alerts & Notifications">
          <div className="space-y-3">
            <div className="flex items-start p-3 bg-red-50 rounded-lg border border-red-200">
              <AlertCircle size={18} className="text-red-600 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-slate-900">Spending Anomaly Detected</p>
                <p className="text-sm text-slate-600 mt-1">Healthcare department spending spike detected</p>
              </div>
            </div>
            <div className="flex items-start p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <AlertTriangle size={18} className="text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-slate-900">High Issue Volume</p>
                <p className="text-sm text-slate-600 mt-1">33% increase in reported issues this week</p>
              </div>
            </div>
            <div className="flex items-start p-3 bg-blue-50 rounded-lg border border-blue-200">
              <Zap size={18} className="text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-slate-900">New Scheme Launched</p>
                <p className="text-sm text-slate-600 mt-1">Rural Development Scheme 2024 now active</p>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Top Trending Topics">
          <div className="space-y-3">
            {[
              { topic: 'Agricultural Subsidies', mentions: 2841, trend: 'up' },
              { topic: 'Infrastructure Development', mentions: 2156, trend: 'up' },
              { topic: 'Education Policy Reform', mentions: 1842, trend: 'stable' },
              { topic: 'Healthcare Services', mentions: 1634, trend: 'down' },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium text-slate-900">{item.topic}</p>
                  <p className="text-sm text-slate-600">{item.mentions} mentions</p>
                </div>
                <div>
                  {item.trend === 'up' ? (
                    <TrendingUp size={18} className="text-green-600" />
                  ) : item.trend === 'down' ? (
                    <TrendingDown size={18} className="text-red-600" />
                  ) : (
                    <Gauge size={18} className="text-slate-600" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Access */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-slate-800">Quick Access</h2>
          <Link to="/dashboard" className="text-blue-600 text-sm font-medium hover:text-blue-700">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickLinks.map((link, index) => (
            <QuickLink key={index} {...link} />
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">Participate in Governance</h2>
            <p className="text-slate-700 max-w-xl">
              Your feedback matters. Help improve government services by reporting issues, sharing feedback, and voting on community priorities.
            </p>
          </div>
          <Eye size={32} className="text-blue-600 flex-shrink-0" />
        </div>
        <div className="flex flex-wrap gap-3 mt-4">
          <Link to="/report">
            <Button variant="primary" icon={<AlertTriangle size={16} />}>
              Report an Issue
            </Button>
          </Link>
          <Link to="/community">
            <Button variant="outline" icon={<MessageSquareText size={16} />}>
              Join Discussions
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
