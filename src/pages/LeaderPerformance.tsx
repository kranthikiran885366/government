import React, { useState } from 'react';
import {
  Users,
  Filter,
  MapPin,
  Award,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  TrendingUp,
  TrendingDown,
  Download,
  Zap,
  CheckCircle2,
  BarChart3,
  Calendar,
  Share2,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SearchBar from '../components/ui/SearchBar';
import Tabs from '../components/ui/Tabs';
import { useStore } from '../stores/useStore';

interface Leader {
  id: string;
  name: string;
  position: string;
  constituency: string;
  party: string;
  rating: number;
  attendanceRate: number;
  billsProposed: number;
  billsPassed: number;
  promisesKept: number;
  promisesTotal: number;
  sentiment: number;
  trend: number;
}

const LeaderPerformance: React.FC = () => {
  const { compareLaders } = useStore();
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLeaders, setSelectedLeaders] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('rating');

  const leaders: Leader[] = [
    {
      id: '1',
      name: 'Amita Patel',
      position: 'Member of Parliament',
      constituency: 'Central Delhi',
      party: 'National Democratic Party',
      rating: 4.2,
      attendanceRate: 87,
      billsProposed: 12,
      billsPassed: 8,
      promisesKept: 8,
      promisesTotal: 15,
      sentiment: 72,
      trend: 2.5,
    },
    {
      id: '2',
      name: 'Raj Kumar Singh',
      position: 'Member of Legislative Assembly',
      constituency: 'Jaipur East',
      party: 'Progressive Alliance',
      rating: 3.8,
      attendanceRate: 92,
      billsProposed: 8,
      billsPassed: 6,
      promisesKept: 6,
      promisesTotal: 12,
      sentiment: 65,
      trend: 1.2,
    },
    {
      id: '3',
      name: 'Vikram Reddy',
      position: 'Member of Parliament',
      constituency: 'Bangalore South',
      party: "People's Union",
      rating: 4.5,
      attendanceRate: 95,
      billsProposed: 15,
      billsPassed: 11,
      promisesKept: 11,
      promisesTotal: 14,
      sentiment: 78,
      trend: 3.2,
    },
    {
      id: '4',
      name: 'Priya Sharma',
      position: 'State Minister',
      constituency: 'Mumbai North',
      party: 'United Front',
      rating: 3.5,
      attendanceRate: 78,
      billsProposed: 6,
      billsPassed: 4,
      promisesKept: 4,
      promisesTotal: 10,
      sentiment: 55,
      trend: -1.5,
    },
  ];

  const comments = [
    {
      id: 1,
      author: 'Citizen Voice',
      leaderId: '1',
      text: 'Good work on healthcare initiatives. Hope to see more action on education.',
      rating: 5,
      likes: 234,
      date: '2 days ago',
    },
    {
      id: 2,
      author: 'Local Activist',
      leaderId: '1',
      text: 'Attendance is good but bills passed seem low. Need better legislative work.',
      rating: 3,
      likes: 156,
      date: '1 week ago',
    },
    {
      id: 3,
      author: 'Community Member',
      leaderId: '3',
      text: 'Excellent performance! Highest rated leader in the constituency. Keep it up!',
      rating: 5,
      likes: 512,
      date: '3 days ago',
    },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'comparison', label: 'Compare Leaders' },
    { id: 'performance', label: 'Performance Metrics' },
    { id: 'comments', label: 'Public Feedback' },
  ];

  const filteredLeaders = leaders
    .filter(leader => leader.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a: any, b: any) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'attendance') return b.attendanceRate - a.attendanceRate;
      return (b.promisesKept / b.promisesTotal) - (a.promisesKept / a.promisesTotal);
    });

  const handleDownloadReport = (leaderId: string) => {
    const leader = leaders.find(l => l.id === leaderId);
    const report = {
      name: leader?.name,
      position: leader?.position,
      constituency: leader?.constituency,
      party: leader?.party,
      rating: leader?.rating,
      attendance: leader?.attendanceRate,
      billsProposed: leader?.billsProposed,
      billsPassed: leader?.billsPassed,
      promisesKept: leader?.promisesKept,
      promisesTotal: leader?.promisesTotal,
      generatedDate: new Date().toLocaleDateString(),
    };
    
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(JSON.stringify(report, null, 2)));
    element.setAttribute('download', `${leader?.name}-report.json`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleCompare = async () => {
    if (selectedLeaders.length >= 2) {
      const comparison = await compareLaders(selectedLeaders);
      console.log('Comparison:', comparison);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Leader Performance & Tracking</h1>
          <p className="text-slate-400">Monitor elected officials and their accountability</p>
        </div>
      </div>

      {/* Search and Filter */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="block text-white text-sm font-medium mb-2">Search Leaders</label>
            <SearchBar
              placeholder="Search by name, position, or constituency..."
              value={searchQuery}
              onChange={setSearchQuery}
            />
          </div>
          <div>
            <label className="block text-white text-sm font-medium mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 focus:border-blue-500 focus:outline-none"
            >
              <option value="rating">Rating (Highest)</option>
              <option value="attendance">Attendance (Highest)</option>
              <option value="promises">Promises Kept</option>
            </select>
          </div>
        </div>
      </Card>

      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'overview' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <p className="text-slate-400 text-sm mb-2">Top Rated Leader</p>
              <p className="text-2xl font-bold text-yellow-400">Vikram Reddy</p>
              <p className="text-slate-500 text-xs mt-2">Rating: 4.5/5</p>
            </Card>
            <Card>
              <p className="text-slate-400 text-sm mb-2">Highest Attendance</p>
              <p className="text-2xl font-bold text-green-400">Vikram Reddy</p>
              <p className="text-slate-500 text-xs mt-2">95%</p>
            </Card>
            <Card>
              <p className="text-slate-400 text-sm mb-2">Average Rating</p>
              <p className="text-2xl font-bold text-blue-400">4.0/5</p>
              <p className="text-slate-500 text-xs mt-2">Across all leaders</p>
            </Card>
            <Card>
              <p className="text-slate-400 text-sm mb-2">Most Active</p>
              <p className="text-2xl font-bold text-purple-400">Vikram Reddy</p>
              <p className="text-slate-500 text-xs mt-2">15 bills proposed</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredLeaders.slice(0, 2).map((leader) => (
              <Card key={leader.id}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{leader.name}</h3>
                    <p className="text-slate-400 text-sm">{leader.position}</p>
                    <p className="text-slate-500 text-xs mt-1">
                      <MapPin className="inline mr-1" size={12} />
                      {leader.constituency}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="inline-block bg-yellow-900/50 text-yellow-400 px-3 py-1 rounded-full text-sm font-semibold">
                      ⭐ {leader.rating.toFixed(1)}/5
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400 text-sm">Attendance Rate</span>
                      <span className="text-white font-semibold">{leader.attendanceRate}%</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500" style={{ width: `${leader.attendanceRate}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400 text-sm">Bills Passed</span>
                      <span className="text-white font-semibold">{leader.billsPassed}/{leader.billsProposed}</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: `${(leader.billsPassed / leader.billsProposed) * 100}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400 text-sm">Promises Kept</span>
                      <span className="text-white font-semibold">{leader.promisesKept}/{leader.promisesTotal}</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500" style={{ width: `${(leader.promisesKept / leader.promisesTotal) * 100}%` }} />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-slate-700">
                  <Button
                    variant="transparent"
                    size="sm"
                    className="flex-1"
                    icon={<Download size={14} />}
                    onClick={() => handleDownloadReport(leader.id)}
                  >
                    Download Report
                  </Button>
                  <Button variant="transparent" size="sm" icon={<Share2 size={14} />} />
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {activeTab === 'comparison' && (
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">Compare Leaders</h2>
          <div className="mb-6">
            <p className="text-slate-400 text-sm mb-3">Select up to 3 leaders to compare</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {leaders.map((leader) => (
                <label key={leader.id} className="flex items-center p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedLeaders.includes(leader.id)}
                    onChange={(e) => {
                      if (e.target.checked && selectedLeaders.length < 3) {
                        setSelectedLeaders([...selectedLeaders, leader.id]);
                      } else {
                        setSelectedLeaders(selectedLeaders.filter(id => id !== leader.id));
                      }
                    }}
                    className="mr-3"
                  />
                  <span className="text-white font-medium">{leader.name}</span>
                </label>
              ))}
            </div>
          </div>

          {selectedLeaders.length >= 2 && (
            <>
              <Button className="w-full mb-6" onClick={handleCompare}>
                <BarChart3 className="mr-2" size={18} />
                Compare Selected Leaders
              </Button>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Metric</th>
                      {selectedLeaders.map(id => {
                        const leader = leaders.find(l => l.id === id);
                        return (
                          <th key={id} className="text-left py-3 px-4 text-white font-semibold">
                            {leader?.name}
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {['rating', 'attendanceRate', 'billsPassed', 'promisesKept'].map((metric) => (
                      <tr key={metric} className="border-b border-slate-700/50">
                        <td className="py-3 px-4 text-slate-400 font-medium capitalize">
                          {metric === 'rating' ? 'Rating' : metric === 'attendanceRate' ? 'Attendance' : metric === 'billsPassed' ? 'Bills Passed' : 'Promises Kept'}
                        </td>
                        {selectedLeaders.map(id => {
                          const leader = leaders.find(l => l.id === id);
                          const value = (leader as any)[metric];
                          return (
                            <td key={id} className="py-3 px-4 text-white">
                              {typeof value === 'number' ? (metric === 'rating' ? value.toFixed(1) : value) : value}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </Card>
      )}

      {activeTab === 'performance' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <h2 className="text-2xl font-bold text-white mb-6">Bills Proposed vs Passed</h2>
              <div className="space-y-3">
                {filteredLeaders.map((leader) => (
                  <div key={leader.id} className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="text-white font-medium">{leader.name}</span>
                      <span className="text-slate-400">P: {leader.billsPassed}/{leader.billsProposed}</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500" style={{ width: `${(leader.billsPassed / leader.billsProposed) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h2 className="text-2xl font-bold text-white mb-6">Attendance Comparison</h2>
              <div className="space-y-3">
                {filteredLeaders.map((leader) => (
                  <div key={leader.id} className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="text-white font-medium">{leader.name}</span>
                      <span className="text-slate-400">{leader.attendanceRate}%</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500" style={{ width: `${leader.attendanceRate}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </>
      )}

      {activeTab === 'comments' && (
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">Public Feedback & Comments</h2>
          <div className="space-y-4">
            {comments.map((comment) => {
              const leader = leaders.find(l => l.id === comment.leaderId);
              return (
                <div key={comment.id} className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-white font-semibold">{comment.author}</p>
                      <p className="text-slate-500 text-xs">on {leader?.name} • {comment.date}</p>
                    </div>
                    <div className="flex items-center space-x-1 bg-yellow-900/50 text-yellow-400 px-2 py-1 rounded text-sm">
                      {'⭐'.repeat(comment.rating)}
                    </div>
                  </div>
                  <p className="text-slate-300 mb-3">{comment.text}</p>
                  <div className="flex items-center space-x-4 text-slate-500 text-sm">
                    <button className="flex items-center hover:text-blue-400 transition-colors">
                      <ThumbsUp size={14} className="mr-1" />
                      {comment.likes}
                    </button>
                    <button className="flex items-center hover:text-red-400 transition-colors">
                      <ThumbsDown size={14} className="mr-1" />
                    </button>
                    <button className="flex items-center hover:text-slate-300 transition-colors">
                      <MessageSquare size={14} className="mr-1" />
                      Reply
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
};

export default LeaderPerformance;
