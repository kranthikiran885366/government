import React, { useState, useEffect } from 'react';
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
  Calendar,
  Download,
  Filter,
  Zap,
  Eye,
  Activity,
  Target,
  AlertCircle,
  Bell,
  Clock,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import Card from '../components/ui/Card';
import DataCard from '../components/ui/DataCard';
import Button from '../components/ui/Button';
import BarChart from '../components/charts/BarChart';
import LineChart from '../components/charts/LineChart';
import PieChart from '../components/charts/PieChart';
import { useStore } from '../stores/useStore';

const Dashboard: React.FC = () => {
  const { issues, spending, feedback, leaders, projects, addNotification } = useStore();
  const [timeRange, setTimeRange] = useState('30d');

  const quickLinks = [
    {
      title: 'Government Spending',
      description: 'Track real-time spending data and budget allocation',
      icon: <BarChart3 size={24} />,
      to: '/spending',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Leader Performance',
      description: 'Monitor elected officials and their activities',
      icon: <Users size={24} />,
      to: '/leaders',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      title: 'Agriculture Prices',
      description: 'Compare MSP with market prices for crops',
      icon: <Sprout size={24} />,
      to: '/agriculture',
      color: 'from-emerald-500 to-green-500',
    },
    {
      title: 'Report Issues',
      description: 'Report corruption or accountability issues anonymously',
      icon: <AlertTriangle size={24} />,
      to: '/report',
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Scheme Details',
      description: 'Find information about government schemes and benefits',
      icon: <FileText size={24} />,
      to: '/schemes',
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Community Feedback',
      description: 'Share your feedback and join public discussions',
      icon: <MessageSquareText size={24} />,
      to: '/community',
      color: 'from-rose-500 to-pink-500',
    },
  ];

  const getMetrics = () => ({
    totalIssues: issues.length,
    resolvedIssues: issues.filter(i => i.status === 'resolved').length,
    totalSpending: spending.reduce((sum, item) => sum + (item.amount || 0), 0),
    activeSchemes: projects.length,
    communityEngagement: feedback.length,
    avgResolutionTime: 8,
  });

  const metrics = getMetrics();

  const insightCards = [
    {
      title: 'Total Issues Reported',
      value: metrics.totalIssues,
      change: 15,
      changeLabel: 'vs last month',
      icon: <AlertTriangle size={20} />,
      color: 'bg-red-600',
      trend: 'up' as const,
    },
    {
      title: 'Resolution Rate',
      value: metrics.totalIssues > 0 
        ? `${Math.round((metrics.resolvedIssues / metrics.totalIssues) * 100)}%`
        : '0%',
      change: 8,
      changeLabel: 'improvement',
      icon: <CheckCircle2 size={20} />,
      color: 'bg-green-600',
      trend: 'up' as const,
    },
    {
      title: 'Government Budget Used',
      value: `₹${(metrics.totalSpending / 1000000000).toFixed(1)}B`,
      change: 4,
      changeLabel: 'of fiscal year budget',
      icon: <BarChart3 size={20} />,
      color: 'bg-blue-600',
      trend: 'up' as const,
    },
    {
      title: 'Active Schemes',
      value: metrics.activeSchemes,
      change: 5,
      changeLabel: 'added this month',
      icon: <FileText size={20} />,
      color: 'bg-purple-600',
      trend: 'up' as const,
    },
  ];

  const recentActivity = [
    {
      type: 'issue',
      title: 'New Issue Reported',
      description: 'Corruption in road infrastructure project',
      location: 'District A',
      time: '2 hours ago',
      icon: <AlertTriangle size={16} />,
      color: 'text-red-400',
    },
    {
      type: 'feedback',
      title: 'Community Discussion Started',
      description: 'Educational infrastructure improvement proposal',
      location: 'State Level',
      time: '4 hours ago',
      icon: <MessageSquareText size={16} />,
      color: 'text-blue-400',
    },
    {
      type: 'scheme',
      title: 'Scheme Updated',
      description: 'PM-KISAN eligibility criteria expanded',
      location: 'National',
      time: '6 hours ago',
      icon: <Zap size={16} />,
      color: 'text-yellow-400',
    },
    {
      type: 'budget',
      title: 'Budget Allocation Approved',
      description: 'Health sector receives additional funds',
      location: 'Ministry Level',
      time: '1 day ago',
      icon: <TrendingUp size={16} />,
      color: 'text-green-400',
    },
    {
      type: 'leader',
      title: 'Leader Performance Updated',
      description: 'New attendance records and bills tracking',
      location: 'Parliament',
      time: '1 day ago',
      icon: <Users size={16} />,
      color: 'text-purple-400',
    },
  ];

  const criticalAlerts = [
    {
      severity: 'critical',
      title: 'High Issue Volume Alert',
      description: '45% increase in reported issues in the last 7 days',
      action: 'View Details',
    },
    {
      severity: 'warning',
      title: 'Budget Utilization Warning',
      description: 'Healthcare department approaching budget limit',
      action: 'Review Budget',
    },
    {
      severity: 'info',
      title: 'New Policy Announcement',
      description: 'Agricultural subsidy policy updated for current fiscal year',
      action: 'Read More',
    },
  ];

  const chartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Issues Reported',
        data: [12, 19, 8, 15],
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderColor: 'rgb(239, 68, 68)',
        borderWidth: 2,
      },
    ],
  };

  const budgetData = {
    labels: ['Health', 'Education', 'Infrastructure', 'Agriculture', 'Defense', 'Social', 'Other'],
    datasets: [
      {
        label: 'Budget Allocation',
        data: [583, 437, 612, 350, 525, 262, 88],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(236, 72, 153, 0.8)',
          'rgba(100, 116, 139, 0.8)',
        ],
        borderColor: [
          'rgb(239, 68, 68)',
          'rgb(59, 130, 246)',
          'rgb(34, 197, 94)',
          'rgb(251, 146, 60)',
          'rgb(168, 85, 247)',
          'rgb(236, 72, 153)',
          'rgb(100, 116, 139)',
        ],
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Government Dashboard</h1>
          <p className="text-slate-400">Real-time government performance and citizen feedback</p>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 focus:border-blue-500 focus:outline-none"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last Year</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {insightCards.map((card, index) => (
          <DataCard
            key={index}
            title={card.title}
            value={String(card.value)}
            change={card.change}
            changeLabel={card.changeLabel}
            icon={card.icon}
            color={card.color}
            trend={card.trend}
          />
        ))}
      </div>

      {/* Critical Alerts */}
      <Card>
        <div className="flex items-center space-x-2 mb-6">
          <Bell size={24} className="text-blue-400" />
          <h2 className="text-2xl font-bold text-white">Alerts & Notifications</h2>
        </div>
        <div className="space-y-4">
          {criticalAlerts.map((alert, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border-l-4 flex items-start justify-between ${
                alert.severity === 'critical'
                  ? 'bg-red-900/20 border-red-500'
                  : alert.severity === 'warning'
                  ? 'bg-yellow-900/20 border-yellow-500'
                  : 'bg-blue-900/20 border-blue-500'
              }`}
            >
              <div>
                <h3 className="font-semibold text-white">{alert.title}</h3>
                <p className="text-slate-400 text-sm mt-1">{alert.description}</p>
              </div>
              <Button variant="transparent" size="sm">
                {alert.action}
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Issues Trend */}
        <Card className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-white mb-6">Issues Reported Trend</h2>
          <LineChart data={chartData} />
        </Card>

        {/* Statistics */}
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">Quick Stats</h2>
          <div className="space-y-4">
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <p className="text-slate-400 text-sm mb-1">Pending Issues</p>
              <p className="text-3xl font-bold text-orange-400">
                {metrics.totalIssues - metrics.resolvedIssues}
              </p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <p className="text-slate-400 text-sm mb-1">Avg Resolution Time</p>
              <p className="text-3xl font-bold text-green-400">{metrics.avgResolutionTime} days</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <p className="text-slate-400 text-sm mb-1">Community Members</p>
              <p className="text-3xl font-bold text-blue-400">{metrics.communityEngagement}+</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Budget Distribution */}
      <Card>
        <h2 className="text-2xl font-bold text-white mb-6">Budget Distribution by Sector</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <PieChart data={budgetData} />
          </div>
          <div className="space-y-3">
            <h3 className="font-semibold text-white mb-4">Allocation Summary</h3>
            {[
              { label: 'Infrastructure', value: '₹612B', color: 'bg-green-500' },
              { label: 'Healthcare', value: '₹583B', color: 'bg-red-500' },
              { label: 'Defense', value: '₹525B', color: 'bg-purple-500' },
              { label: 'Education', value: '₹437B', color: 'bg-blue-500' },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <span className="text-slate-300">{item.label}</span>
                </div>
                <span className="text-white font-semibold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Activity className="mr-2" size={24} />
            Personalized Activity Feed
          </h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="p-4 border border-slate-700 rounded-lg hover:bg-slate-800/50 transition-colors group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className={`${activity.color} mt-1`}>
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                        {activity.title}
                      </h3>
                      <p className="text-slate-400 text-sm mt-1">{activity.description}</p>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-slate-500">
                        <span className="flex items-center">
                          <MapPin size={12} className="mr-1" />
                          {activity.location}
                        </span>
                        <span className="flex items-center">
                          <Clock size={12} className="mr-1" />
                          {activity.time}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button variant="transparent" size="sm" icon={<ArrowRight size={16} />} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recommended Actions */}
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">Recommended Actions</h2>
          <div className="space-y-3">
            <Link to="/report">
              <Button className="w-full justify-between">
                <span>Report an Issue</span>
                <AlertTriangle size={16} />
              </Button>
            </Link>
            <Link to="/community">
              <Button variant="secondary" className="w-full justify-between">
                <span>Share Feedback</span>
                <MessageSquareText size={16} />
              </Button>
            </Link>
            <Link to="/schemes">
              <Button variant="secondary" className="w-full justify-between">
                <span>Browse Schemes</span>
                <FileText size={16} />
              </Button>
            </Link>
            <Link to="/analytics">
              <Button variant="secondary" className="w-full justify-between">
                <span>View Analytics</span>
                <TrendingUp size={16} />
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Quick Access Links */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">Quick Access</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickLinks.map((link, index) => (
            <Link key={index} to={link.to}>
              <Card className="h-full hover:border-blue-500 transition-colors group">
                <div className="flex items-start mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${link.color} text-white mr-4 group-hover:scale-110 transition-transform`}>
                    {link.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {link.title}
                    </h3>
                  </div>
                </div>
                <p className="text-slate-400 text-sm mb-4">{link.description}</p>
                <div className="flex justify-end">
                  <ArrowRight size={18} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
