import React, { useState } from 'react';
import {
  Users,
  Filter,
  Search,
  MapPin,
  ExternalLink,
  Award,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  TrendingUp,
  TrendingDown,
  Gauge,
  BarChart3,
  Download,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SearchBar from '../components/ui/SearchBar';
import Tabs from '../components/ui/Tabs';
import ChartCard from '../components/ui/ChartCard';
import LineChart from '../components/charts/LineChart';

interface Leader {
  id: number;
  name: string;
  position: string;
  constituency: string;
  party: string;
  image: string;
  rating: number;
  attendanceRate: number;
  billsProposed: number;
  promises: {
    kept: number;
    total: number;
  };
  workingDaysAttended: number;
  billsPassed: number;
  questions: number;
  sentiment: number;
  trend: number;
}

const LeaderPerformance: React.FC = () => {
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'rating' | 'attendance' | 'promises'>('rating');

  const leaders: Leader[] = [
    {
      id: 1,
      name: 'Amita Patel',
      position: 'Member of Parliament',
      constituency: 'Central Delhi',
      party: 'National Democratic Party',
      image: 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      rating: 4.2,
      attendanceRate: 87,
      billsProposed: 12,
      billsPassed: 8,
      workingDaysAttended: 145,
      questions: 42,
      promises: {
        kept: 8,
        total: 15,
      },
      sentiment: 72,
      trend: 2.5,
    },
    {
      id: 2,
      name: 'Raj Kumar Singh',
      position: 'Member of Legislative Assembly',
      constituency: 'Jaipur East',
      party: 'Progressive Alliance',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      rating: 3.8,
      attendanceRate: 92,
      billsProposed: 8,
      billsPassed: 6,
      workingDaysAttended: 153,
      questions: 28,
      promises: {
        kept: 6,
        total: 12,
      },
      sentiment: 65,
      trend: 1.2,
    },
    {
      id: 3,
      name: 'Vikram Reddy',
      position: 'Member of Parliament',
      constituency: 'Bangalore South',
      party: "People's Union",
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      rating: 4.5,
      attendanceRate: 95,
      billsProposed: 15,
      billsPassed: 11,
      workingDaysAttended: 158,
      questions: 58,
      promises: {
        kept: 11,
        total: 14,
      },
      sentiment: 85,
      trend: 3.8,
    },
    {
      id: 4,
      name: 'Priya Sharma',
      position: 'Member of Legislative Assembly',
      constituency: 'Ahmadabad North',
      party: 'National Democratic Party',
      image: 'https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 3.6,
      attendanceRate: 78,
      billsProposed: 6,
      billsPassed: 4,
      workingDaysAttended: 130,
      questions: 15,
      promises: {
        kept: 5,
        total: 10,
      },
      sentiment: 58,
      trend: -1.5,
    },
  ];

  const tabs = [
    { id: 'all', label: 'All Leaders', icon: <Users size={16} /> },
    { id: 'mp', label: 'Parliament Members', icon: null },
    { id: 'mla', label: 'Assembly Members', icon: null },
    { id: 'analytics', label: 'Analytics', icon: null },
  ];

  const sortedLeaders = [...leaders].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'attendance') return b.attendanceRate - a.attendanceRate;
    return (b.promises.kept / b.promises.total) - (a.promises.kept / a.promises.total);
  });

  const Rating = ({ value }: { value: number }) => {
    const getColor = (rating: number) => {
      if (rating >= 4) return 'text-green-500';
      if (rating >= 3) return 'text-yellow-500';
      return 'text-red-500';
    };

    return (
      <div className="flex items-center">
        <span className={`text-lg font-bold ${getColor(value)}`}>{value.toFixed(1)}</span>
        <div className="flex ml-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className={`w-4 h-4 ${star <= Math.round(value) ? getColor(value) : 'text-gray-300'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      </div>
    );
  };

  const PerformanceMetrics = ({ leader }: { leader: Leader }) => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
      <div className="bg-blue-50 p-2 rounded">
        <p className="text-xs text-slate-600">Attendance</p>
        <p className="font-bold text-slate-900">{leader.attendanceRate}%</p>
      </div>
      <div className="bg-green-50 p-2 rounded">
        <p className="text-xs text-slate-600">Bills Passed</p>
        <p className="font-bold text-slate-900">{leader.billsPassed}</p>
      </div>
      <div className="bg-purple-50 p-2 rounded">
        <p className="text-xs text-slate-600">Questions</p>
        <p className="font-bold text-slate-900">{leader.questions}</p>
      </div>
      <div className="bg-orange-50 p-2 rounded">
        <p className="text-xs text-slate-600">Sentiment</p>
        <p className="font-bold text-slate-900">{leader.sentiment}%</p>
      </div>
    </div>
  );

  const LeaderGridCard = ({ leader }: { leader: Leader }) => {
    return (
      <Card className="transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
        <div className="flex flex-col items-center text-center p-2">
          <div className="relative mb-3 w-24 h-24 rounded-full overflow-hidden border-4 border-slate-200">
            <img
              src={leader.image}
              alt={leader.name}
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="font-semibold text-slate-900">{leader.name}</h3>
          <p className="text-xs text-slate-500">{leader.position}</p>
          <div className="flex items-center mt-1 text-xs text-slate-500 justify-center">
            <MapPin size={12} className="mr-1" />
            {leader.constituency}
          </div>
          <p className="text-xs text-slate-500 mt-1">{leader.party}</p>

          <div className="my-4">
            <Rating value={leader.rating} />
          </div>

          <PerformanceMetrics leader={leader} />

          <div className="mt-4 pt-4 border-t border-slate-200 w-full">
            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600">Promises Kept</span>
                <span className="font-bold text-slate-900">{leader.promises.kept}/{leader.promises.total}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{
                    width: `${(leader.promises.kept / leader.promises.total) * 100}%`,
                  }}
                ></div>
              </div>
            </div>

            <div className={`flex items-center text-xs font-medium mb-3 ${
              leader.trend >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {leader.trend >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              <span className="ml-1">{Math.abs(leader.trend)}% vs last quarter</span>
            </div>
          </div>

          <div className="mt-4 w-full">
            <Button variant="outline" size="sm" className="w-full">
              View Full Profile
            </Button>
          </div>
        </div>
      </Card>
    );
  };

  const LeaderListItem = ({ leader }: { leader: Leader }) => {
    return (
      <Card className="transition-all duration-300 hover:shadow-md">
        <div className="flex items-start p-4 gap-4">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-slate-200 flex-shrink-0">
            <img
              src={leader.image}
              alt={leader.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-grow">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold text-slate-900">{leader.name}</h3>
                <p className="text-sm text-slate-500">{leader.position}</p>
                <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                  <MapPin size={12} />
                  <span>{leader.constituency}</span>
                  <span>•</span>
                  <span>{leader.party}</span>
                </div>
              </div>
              <div className="text-right">
                <Rating value={leader.rating} />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 my-4">
              <div>
                <p className="text-xs text-slate-600">Attendance</p>
                <p className="font-bold text-slate-900">{leader.attendanceRate}%</p>
              </div>
              <div>
                <p className="text-xs text-slate-600">Bills Proposed</p>
                <p className="font-bold text-slate-900">{leader.billsProposed}</p>
              </div>
              <div>
                <p className="text-xs text-slate-600">Passed</p>
                <p className="font-bold text-slate-900">{leader.billsPassed}</p>
              </div>
              <div>
                <p className="text-xs text-slate-600">Questions</p>
                <p className="font-bold text-slate-900">{leader.questions}</p>
              </div>
              <div>
                <p className="text-xs text-slate-600">Promises</p>
                <p className="font-bold text-slate-900">{leader.promises.kept}/{leader.promises.total}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center">
                  <div className="w-24 bg-slate-200 rounded-full h-2 mr-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{
                        width: `${(leader.promises.kept / leader.promises.total) * 100}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-xs text-slate-600">Promises</span>
                </div>
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${
                leader.trend >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {leader.trend >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                <span>{Math.abs(leader.trend)}%</span>
              </div>
              <Button variant="outline" size="sm" icon={<ExternalLink size={14} />}>
                Profile
              </Button>
            </div>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Leader Performance Analytics</h1>
          <p className="text-slate-600 mt-1">
            Monitor and evaluate elected representatives with comprehensive metrics
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <SearchBar
            placeholder="Search by name or constituency..."
            className="w-full sm:w-64"
          />
          <div className="flex gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 border border-slate-300 rounded-lg text-slate-700 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="rating">Sort by Rating</option>
              <option value="attendance">Sort by Attendance</option>
              <option value="promises">Sort by Promises</option>
            </select>
            <Button variant="outline" size="md" icon={<Filter size={18} />}>
              Filter
            </Button>
            <div className="flex border border-slate-300 rounded-lg overflow-hidden">
              <button
                className={`px-3 py-2 ${viewType === 'grid' ? 'bg-slate-100' : 'bg-white'}`}
                onClick={() => setViewType('grid')}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-slate-600"
                >
                  <rect x="3" y="3" width="7" height="7"></rect>
                  <rect x="14" y="3" width="7" height="7"></rect>
                  <rect x="14" y="14" width="7" height="7"></rect>
                  <rect x="3" y="14" width="7" height="7"></rect>
                </svg>
              </button>
              <button
                className={`px-3 py-2 ${viewType === 'list' ? 'bg-slate-100' : 'bg-white'}`}
                onClick={() => setViewType('list')}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-slate-600"
                >
                  <line x1="8" y1="6" x2="21" y2="6"></line>
                  <line x1="8" y1="12" x2="21" y2="12"></line>
                  <line x1="8" y1="18" x2="21" y2="18"></line>
                  <line x1="3" y1="6" x2="3.01" y2="6"></line>
                  <line x1="3" y1="12" x2="3.01" y2="12"></line>
                  <line x1="3" y1="18" x2="3.01" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <Tabs tabs={tabs} />

      {/* Performance Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <p className="text-xs text-slate-600 font-medium">Avg Attendance Rate</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">88%</p>
          <p className="text-xs text-green-600 font-medium mt-2 flex items-center">
            <TrendingUp size={12} className="mr-1" /> +2.1% vs last quarter
          </p>
        </Card>
        <Card>
          <p className="text-xs text-slate-600 font-medium">Bills Passed</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">29</p>
          <p className="text-xs text-blue-600 font-medium mt-2 flex items-center">
            <Zap size={12} className="mr-1" /> 7.2 average per leader
          </p>
        </Card>
        <Card>
          <p className="text-xs text-slate-600 font-medium">Promise Fulfillment</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">67%</p>
          <p className="text-xs text-purple-600 font-medium mt-2 flex items-center">
            <CheckCircle2 size={12} className="mr-1" /> 30/45 promises kept
          </p>
        </Card>
        <Card>
          <p className="text-xs text-slate-600 font-medium">Avg Sentiment Score</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">70%</p>
          <p className="text-xs text-orange-600 font-medium mt-2 flex items-center">
            <Gauge size={12} className="mr-1" /> Community approval
          </p>
        </Card>
      </div>

      {/* Leaders Grid/List */}
      <div
        className={
          viewType === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
            : 'space-y-4'
        }
      >
        {sortedLeaders.map((leader) =>
          viewType === 'grid' ? (
            <LeaderGridCard key={leader.id} leader={leader} />
          ) : (
            <LeaderListItem key={leader.id} leader={leader} />
          )
        )}
      </div>

      {/* Performance Trends */}
      <ChartCard title="Performance Trends (Last 6 Months)" icon={<TrendingUp size={20} />}>
        <LineChart
          label="Average Performance Score"
          labels={['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6']}
          data={[68, 70, 72, 75, 78, 82]}
          borderColor="rgb(59, 130, 246)"
          backgroundColor="rgba(59, 130, 246, 0.1)"
        />
      </ChartCard>

      {/* Load More */}
      <div className="flex justify-center">
        <Button variant="outline">
          Load More Leaders
        </Button>
      </div>
    </div>
  );
};

export default LeaderPerformance;
