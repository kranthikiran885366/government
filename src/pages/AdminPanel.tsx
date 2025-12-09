import React, { useState } from 'react';
import {
  Settings,
  Users,
  FileText,
  AlertTriangle,
  MessageSquareText,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  Eye,
  Shield,
  BarChart3,
  Bell,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SearchBar from '../components/ui/SearchBar';
import Tabs from '../components/ui/Tabs';

const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [manageLists, setManageLists] = useState({
    leaders: true,
    schemes: true,
    issues: true,
    community: true,
  });

  const adminStats = [
    { label: 'Pending Issues', value: 45, color: 'orange' },
    { label: 'Pending Approvals', value: 12, color: 'blue' },
    { label: 'Active Users', value: 2847, color: 'green' },
    { label: 'Reports Generated', value: 234, color: 'purple' },
  ];

  const pendingApprovals = [
    {
      id: 1,
      type: 'issue',
      title: 'Corruption Report - District A',
      submittedBy: 'John Doe',
      date: '2025-02-08',
      status: 'pending',
    },
    {
      id: 2,
      type: 'scheme',
      title: 'New PM-KISAN Extension Proposal',
      submittedBy: 'Admin User',
      date: '2025-02-07',
      status: 'pending',
    },
    {
      id: 3,
      type: 'community',
      title: 'Petition: Improve Road Infrastructure',
      submittedBy: 'Community Leader',
      date: '2025-02-06',
      status: 'review',
    },
  ];

  const moderationQueue = [
    {
      id: 1,
      content: 'Inappropriate language in community post',
      author: 'User123',
      date: '2025-02-08 14:30',
      action: 'pending',
    },
    {
      id: 2,
      content: 'Spam in issue discussion',
      author: 'User456',
      date: '2025-02-08 10:15',
      action: 'pending',
    },
    {
      id: 3,
      content: 'Misleading information in feedback',
      author: 'User789',
      date: '2025-02-07 16:45',
      action: 'review',
    },
  ];

  const leadersList = [
    { id: 1, name: 'Ram Kumar Singh', position: 'State Governor', district: 'New Delhi', status: 'active' },
    { id: 2, name: 'Priya Sharma', position: 'Chief Minister', district: 'Maharashtra', status: 'active' },
    { id: 3, name: 'Rajesh Patel', position: 'Minister of Finance', district: 'Gujarat', status: 'inactive' },
  ];

  const schemesList = [
    { id: 1, name: 'PM-KISAN', category: 'Agriculture', status: 'active', applicants: 85234 },
    { id: 2, name: 'Pradhan Mantri Awas Yojana', category: 'Housing', status: 'active', applicants: 42156 },
    { id: 3, name: 'Startup India', category: 'Business', status: 'draft', applicants: 0 },
  ];

  const handleApprove = (id: number) => {
    console.log('Approved:', id);
  };

  const handleReject = (id: number) => {
    console.log('Rejected:', id);
  };

  const handleModerate = (id: number, action: string) => {
    console.log('Moderation action:', id, action);
  };

  const handleAddLeader = () => {
    console.log('Add new leader');
  };

  const handleAddScheme = () => {
    console.log('Add new scheme');
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'approvals', label: 'Approvals' },
    { id: 'moderation', label: 'Moderation' },
    { id: 'leaders', label: 'Manage Leaders' },
    { id: 'schemes', label: 'Manage Schemes' },
    { id: 'announcements', label: 'Send Announcements' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Admin Panel</h1>
          <p className="text-slate-400">Manage content, approve submissions, and moderate community</p>
        </div>
        <div className="bg-slate-800 rounded-lg p-4">
          <Shield size={32} className="text-blue-400" />
        </div>
      </div>

      {/* Statistics Cards */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {adminStats.map((stat, index) => (
            <Card key={index}>
              <p className="text-slate-400 text-sm mb-2">{stat.label}</p>
              <p className={`text-3xl font-bold ${
                stat.color === 'orange' ? 'text-orange-400' :
                stat.color === 'blue' ? 'text-blue-400' :
                stat.color === 'green' ? 'text-green-400' :
                'text-purple-400'
              }`}>
                {stat.value}
              </p>
            </Card>
          ))}
        </div>
      )}

      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <Card>
            <h2 className="text-2xl font-bold text-white mb-6">Recent Activities</h2>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="flex items-center space-x-3 p-3 bg-slate-800/50 rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  <div>
                    <p className="text-white text-sm">Activity {item} completed</p>
                    <p className="text-slate-500 text-xs">2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* System Health */}
          <Card>
            <h2 className="text-2xl font-bold text-white mb-6">System Health</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300">Database</span>
                  <span className="text-green-400 text-sm">98% Healthy</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: '98%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300">Server</span>
                  <span className="text-green-400 text-sm">95% Uptime</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: '95%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300">API</span>
                  <span className="text-green-400 text-sm">99% Available</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: '99%' }} />
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Approvals Tab */}
      {activeTab === 'approvals' && (
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">Pending Approvals</h2>
          <div className="space-y-4">
            {pendingApprovals.map((item) => (
              <div key={item.id} className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-white font-semibold">{item.title}</h3>
                    <p className="text-sm text-slate-400 mt-1">
                      Submitted by {item.submittedBy} on {item.date}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    item.status === 'pending' ? 'bg-yellow-900 text-yellow-200' : 'bg-blue-900 text-blue-200'
                  }`}>
                    {item.status.toUpperCase()}
                  </span>
                </div>
                <div className="flex gap-2 justify-end">
                  <Button
                    variant="transparent"
                    size="sm"
                    icon={<CheckCircle2 size={16} />}
                    onClick={() => handleApprove(item.id)}
                  >
                    Approve
                  </Button>
                  <Button
                    variant="transparent"
                    size="sm"
                    icon={<XCircle size={16} />}
                    onClick={() => handleReject(item.id)}
                  >
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Moderation Tab */}
      {activeTab === 'moderation' && (
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">Moderation Queue</h2>
          <div className="space-y-4">
            {moderationQueue.map((item) => (
              <div key={item.id} className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-white font-semibold">{item.content}</p>
                    <p className="text-sm text-slate-400 mt-1">
                      By {item.author} • {item.date}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    item.action === 'pending' ? 'bg-red-900 text-red-200' : 'bg-yellow-900 text-yellow-200'
                  }`}>
                    {item.action.toUpperCase()}
                  </span>
                </div>
                <div className="flex gap-2 justify-end">
                  <Button
                    variant="transparent"
                    size="sm"
                    onClick={() => handleModerate(item.id, 'approve')}
                  >
                    Approve
                  </Button>
                  <Button
                    variant="transparent"
                    size="sm"
                    onClick={() => handleModerate(item.id, 'remove')}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Manage Leaders Tab */}
      {activeTab === 'leaders' && (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Manage Leaders</h2>
            <Button
              icon={<Plus size={18} />}
              onClick={handleAddLeader}
            >
              Add Leader
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Name</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Position</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">District</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Status</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {leadersList.map((leader) => (
                  <tr key={leader.id} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                    <td className="py-3 px-4 text-white">{leader.name}</td>
                    <td className="py-3 px-4 text-slate-300">{leader.position}</td>
                    <td className="py-3 px-4 text-slate-300">{leader.district}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        leader.status === 'active' ? 'bg-green-900 text-green-200' : 'bg-gray-900 text-gray-200'
                      }`}>
                        {leader.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 flex gap-2">
                      <button className="text-blue-400 hover:text-blue-300">
                        <Edit size={16} />
                      </button>
                      <button className="text-red-400 hover:text-red-300">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Manage Schemes Tab */}
      {activeTab === 'schemes' && (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Manage Schemes</h2>
            <Button
              icon={<Plus size={18} />}
              onClick={handleAddScheme}
            >
              Add Scheme
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Scheme Name</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Category</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Status</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Applicants</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {schemesList.map((scheme) => (
                  <tr key={scheme.id} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                    <td className="py-3 px-4 text-white">{scheme.name}</td>
                    <td className="py-3 px-4 text-slate-300">{scheme.category}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        scheme.status === 'active' ? 'bg-green-900 text-green-200' : 'bg-gray-900 text-gray-200'
                      }`}>
                        {scheme.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-300">{scheme.applicants}</td>
                    <td className="py-3 px-4 flex gap-2">
                      <button className="text-blue-400 hover:text-blue-300">
                        <Edit size={16} />
                      </button>
                      <button className="text-red-400 hover:text-red-300">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Send Announcements Tab */}
      {activeTab === 'announcements' && (
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Bell className="mr-3" />
            Send Announcements
          </h2>
          <div className="space-y-6">
            <div>
              <label className="block text-white font-semibold mb-2">Announcement Title</label>
              <input
                type="text"
                placeholder="Enter announcement title"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-white font-semibold mb-2">Message</label>
              <textarea
                placeholder="Enter announcement message"
                rows={6}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-white font-semibold mb-2">Target Audience</label>
              <div className="space-y-2">
                <label className="flex items-center text-slate-300">
                  <input type="radio" name="audience" defaultChecked className="mr-2" />
                  All Users
                </label>
                <label className="flex items-center text-slate-300">
                  <input type="radio" name="audience" className="mr-2" />
                  Specific Role
                </label>
                <label className="flex items-center text-slate-300">
                  <input type="radio" name="audience" className="mr-2" />
                  Specific District
                </label>
              </div>
            </div>
            <Button className="w-full">
              Send Announcement
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default AdminPanel;
