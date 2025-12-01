import React, { useState } from 'react';
import {
  AlertTriangle,
  Camera,
  MapPin,
  Shield,
  Eye,
  EyeOff,
  Send,
  AlertCircle,
  Upload,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Clock,
  Gauge,
  Activity,
  Statistics,
  Hash,
  Filter,
  Download,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import { useStore } from '../stores/useStore';
import toast from 'react-hot-toast';
import ChartCard from '../components/ui/ChartCard';
import LineChart from '../components/charts/LineChart';
import BarChart from '../components/charts/BarChart';

type IssueType = 'corruption' | 'officer' | 'infrastructure' | 'scheme';
type IssueStatus = 'pending' | 'under-review' | 'escalated' | 'resolved';

interface ReportedIssue {
  id: string;
  referenceNumber: string;
  title: string;
  type: IssueType;
  status: IssueStatus;
  submittedDate: string;
  lastUpdated: string;
  anonymous: boolean;
  severity: 'low' | 'medium' | 'high';
  progress: number;
}

const ReportIssues: React.FC = () => {
  const [issueType, setIssueType] = useState<IssueType>('corruption');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [uploadStatus, setUploadStatus] = useState<'ready' | 'uploading' | 'success' | 'error'>('ready');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [viewMode, setViewMode] = useState<'submit' | 'track'>('submit');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    officerName: '',
    department: '',
  });
  const { addIssue } = useStore();

  // Mock data for tracking
  const myReports: ReportedIssue[] = [
    {
      id: '1',
      referenceNumber: 'GW-2024-001847',
      title: 'Corruption in Municipal Department',
      type: 'corruption',
      status: 'under-review',
      submittedDate: '2024-01-15',
      lastUpdated: '2024-01-18',
      anonymous: true,
      severity: 'high',
      progress: 65,
    },
    {
      id: '2',
      referenceNumber: 'GW-2024-001821',
      title: 'Road Infrastructure Damage',
      type: 'infrastructure',
      status: 'escalated',
      submittedDate: '2024-01-12',
      lastUpdated: '2024-01-17',
      anonymous: false,
      severity: 'medium',
      progress: 45,
    },
    {
      id: '3',
      referenceNumber: 'GW-2024-001803',
      title: 'Scheme Implementation Issue',
      type: 'scheme',
      status: 'resolved',
      submittedDate: '2024-01-08',
      lastUpdated: '2024-01-16',
      anonymous: true,
      severity: 'medium',
      progress: 100,
    },
  ];

  const issueStats = [
    {
      label: 'Total Reports',
      value: '1,284',
      change: 12.3,
      icon: <Hash size={20} />,
      color: 'bg-blue-50',
    },
    {
      label: 'Resolved',
      value: '847',
      change: 8.2,
      icon: <CheckCircle2 size={20} />,
      color: 'bg-green-50',
    },
    {
      label: 'Under Review',
      value: '287',
      change: 3.5,
      icon: <Activity size={20} />,
      color: 'bg-purple-50',
    },
    {
      label: 'Avg Resolution Time',
      value: '18 days',
      change: -2.1,
      icon: <Clock size={20} />,
      color: 'bg-orange-50',
    },
  ];

  const tabs = [
    { id: 'corruption', label: 'Corruption', icon: <AlertTriangle size={16} /> },
    { id: 'officer', label: 'Officer Accountability', icon: <Shield size={16} /> },
    { id: 'infrastructure', label: 'Infrastructure Issues', icon: <MapPin size={16} /> },
    { id: 'scheme', label: 'Scheme Implementation', icon: <AlertCircle size={16} /> },
  ];

  const handleTabChange = (tabId: string) => {
    setIssueType(tabId as IssueType);
    setFormData({
      title: '',
      description: '',
      location: '',
      officerName: '',
      department: '',
    });
  };

  const simulateUpload = () => {
    setUploadStatus('uploading');
    setTimeout(() => {
      setUploadStatus('success');
    }, 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.description) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      await addIssue({
        type: issueType,
        title: formData.title,
        description: formData.description,
        location: formData.location,
        officerName: formData.officerName,
        department: formData.department,
        is_anonymous: isAnonymous,
        status: 'pending',
      });

      toast.success('Report submitted successfully! Reference number will be provided.');

      // Reset form
      setFormData({
        title: '',
        description: '',
        location: '',
        officerName: '',
        department: '',
      });
      setUploadStatus('ready');
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit report');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getStatusColor = (status: IssueStatus) => {
    if (status === 'resolved') return 'bg-green-100 text-green-700 border-green-300';
    if (status === 'escalated') return 'bg-orange-100 text-orange-700 border-orange-300';
    if (status === 'under-review') return 'bg-blue-100 text-blue-700 border-blue-300';
    return 'bg-yellow-100 text-yellow-700 border-yellow-300';
  };

  const getSeverityColor = (severity: string) => {
    if (severity === 'high') return 'bg-red-100 text-red-700';
    if (severity === 'medium') return 'bg-yellow-100 text-yellow-700';
    return 'bg-green-100 text-green-700';
  };

  const renderFormContent = () => {
    switch (issueType) {
      case 'corruption':
        return (
          <div className="space-y-6">
            <div className="bg-red-50 p-4 rounded-lg border border-red-100">
              <div className="flex">
                <Shield className="h-5 w-5 text-red-500 mr-2 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium text-red-800">This report will be secure and confidential</h3>
                  <p className="mt-1 text-sm text-red-700">
                    Your information is protected. Reports are only visible to authorized oversight officials.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Issue Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Brief title describing the corruption issue"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Describe the corruption incident in detail (who, what, when, where)"
                required
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Location
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Where did this occur?"
                />
                <Button variant="outline" size="md" icon={<MapPin size={18} />}>
                  Use Current
                </Button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Evidence Upload
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md">
                <div className="space-y-2 text-center">
                  <Camera className="mx-auto h-12 w-12 text-slate-400" />
                  <div className="flex text-sm text-slate-600">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500"
                    >
                      <span>Upload photos or videos</span>
                      <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-slate-500">PNG, JPG, MP4 up to 10MB</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'officer':
        return (
          <div className="space-y-6">
            <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
              <div className="flex">
                <Shield className="h-5 w-5 text-amber-500 mr-2 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium text-amber-800">Officer Accountability Report</h3>
                  <p className="mt-1 text-sm text-amber-700">
                    Report non-performing officers or misconduct issues. Reports are escalated to appropriate authorities.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Officer Name/Position *
              </label>
              <input
                type="text"
                name="officerName"
                value={formData.officerName}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Name and/or position of the officer"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Department/Office *
              </label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Which department or office is this officer from?"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Issue Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Describe the issue with this officer (inaction, misconduct, etc.)"
                required
              ></textarea>
            </div>
          </div>
        );

      case 'infrastructure':
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <div className="flex">
                <MapPin className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium text-blue-800">Infrastructure Issues</h3>
                  <p className="mt-1 text-sm text-blue-700">
                    Report road damage, water supply issues, or other infrastructure problems.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Issue Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Brief description of the infrastructure issue"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Location *
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Where is this infrastructure issue located?"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Describe the infrastructure problem in detail"
                required
              ></textarea>
            </div>
          </div>
        );

      case 'scheme':
        return (
          <div className="space-y-6">
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-purple-500 mr-2 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium text-purple-800">
                    Scheme Implementation Issues
                  </h3>
                  <p className="mt-1 text-sm text-purple-700">
                    Report problems with government scheme implementation or access issues.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Scheme Name *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Name of the government scheme"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Issue Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Describe the issue with the scheme implementation"
                required
              ></textarea>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Report & Track Issues</h1>
          <p className="text-slate-600 mt-1">
            Report corruption, accountability, or infrastructure issues securely and anonymously
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === 'submit' ? 'primary' : 'outline'}
            onClick={() => setViewMode('submit')}
            size="md"
          >
            New Report
          </Button>
          <Button
            variant={viewMode === 'track' ? 'primary' : 'outline'}
            onClick={() => setViewMode('track')}
            size="md"
          >
            Track Reports
          </Button>
        </div>
      </div>

      {viewMode === 'submit' ? (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {issueStats.map((stat, index) => (
              <div key={index} className={`${stat.color} p-4 rounded-lg border border-slate-200`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-slate-600 font-medium">{stat.label}</p>
                    <p className="text-2xl font-bold text-slate-900 mt-2">{stat.value}</p>
                    <p className={`text-xs font-medium mt-2 ${stat.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change >= 0 ? '+' : ''}{stat.change}% this month
                    </p>
                  </div>
                  <div className="text-slate-400">{stat.icon}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Report Form */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <Tabs tabs={tabs} onChange={handleTabChange} />
                <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                  {renderFormContent()}

                  <div className="flex items-center">
                    <button
                      type="button"
                      onClick={() => setIsAnonymous(!isAnonymous)}
                      className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        isAnonymous ? 'bg-blue-600' : 'bg-slate-200'
                      }`}
                    >
                      <span className="sr-only">Toggle anonymous reporting</span>
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          isAnonymous ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                    <span className="ml-3 text-sm font-medium text-slate-700 flex items-center">
                      {isAnonymous ? (
                        <>
                          <EyeOff size={16} className="mr-1" />
                          Report Anonymously
                        </>
                      ) : (
                        <>
                          <Eye size={16} className="mr-1" />
                          Report with Identity
                        </>
                      )}
                    </span>
                  </div>

                  <div className="flex justify-end">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      icon={<Send size={18} />}
                      isLoading={isSubmitting}
                    >
                      Submit Report
                    </Button>
                  </div>
                </form>
              </Card>
            </div>

            <div className="space-y-6">
              <Card title="Reporting Guidelines">
                <div className="space-y-4 text-sm">
                  <div className="flex items-start">
                    <Shield className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-slate-800">Your safety is important</p>
                      <p className="text-slate-600">We protect your identity when you report anonymously.</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <AlertCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-slate-800">Be specific and factual</p>
                      <p className="text-slate-600">
                        Include details like dates, locations, and names if possible.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Camera className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-slate-800">Evidence matters</p>
                      <p className="text-slate-600">
                        Photos, videos, or documents help verify your report.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Eye className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-slate-800">Track your report</p>
                      <p className="text-slate-600">
                        You'll receive a reference number to follow the progress.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card title="What Happens Next">
                <div className="space-y-3 text-sm">
                  {[
                    'Your report is encrypted and securely stored',
                    'Verification team reviews the report',
                    'Report is forwarded to appropriate authorities',
                    'You receive updates on report status',
                    'Action is taken based on findings',
                  ].map((step, index) => (
                    <div key={index} className="flex items-center">
                      <div className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-semibold text-xs">
                        {index + 1}
                      </div>
                      <p className="ml-3 text-slate-600">{step}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Track Reports View */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {issueStats.map((stat, index) => (
              <div key={index} className={`${stat.color} p-4 rounded-lg border border-slate-200`}>
                <p className="text-xs text-slate-600 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900 mt-2">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartCard
              title="Reports Submitted - Last 12 Months"
              icon={<BarChart3 size={20} />}
            >
              <BarChart
                label="Reports Submitted"
                labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
                data={[85, 92, 78, 95, 102, 115, 108, 120, 135, 142, 158, 172]}
              />
            </ChartCard>

            <ChartCard
              title="Issue Resolution Rate"
              icon={<Activity size={20} />}
            >
              <LineChart
                label="Resolution Rate (%)"
                labels={['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6']}
                data={[58, 62, 68, 72, 76, 82]}
                borderColor="rgb(34, 197, 94)"
                backgroundColor="rgba(34, 197, 94, 0.1)"
              />
            </ChartCard>
          </div>

          {/* My Reports Table */}
          <Card title="Your Submitted Reports">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-slate-50 text-left">
                    <th className="px-4 py-3 text-sm font-medium text-slate-600">Ref. Number</th>
                    <th className="px-4 py-3 text-sm font-medium text-slate-600">Title</th>
                    <th className="px-4 py-3 text-sm font-medium text-slate-600">Type</th>
                    <th className="px-4 py-3 text-sm font-medium text-slate-600">Status</th>
                    <th className="px-4 py-3 text-sm font-medium text-slate-600">Progress</th>
                    <th className="px-4 py-3 text-sm font-medium text-slate-600">Severity</th>
                    <th className="px-4 py-3 text-sm font-medium text-slate-600">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {myReports.map((report) => (
                    <tr key={report.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 text-sm font-mono text-slate-900 font-semibold">
                        {report.referenceNumber}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <div>
                          <p className="text-slate-900 font-medium">{report.title}</p>
                          <p className="text-xs text-slate-500 mt-1">
                            {report.anonymous ? '🔒 Anonymous' : '✓ Identified'}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm capitalize text-slate-700">{report.type}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(report.status)}`}>
                          {report.status.replace('-', ' ')}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-slate-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                report.progress === 100 ? 'bg-green-600' :
                                report.progress >= 66 ? 'bg-blue-600' :
                                'bg-yellow-600'
                              }`}
                              style={{ width: `${report.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-medium text-slate-700">{report.progress}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getSeverityColor(report.severity)}`}>
                          {report.severity}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600">
                        {new Date(report.submittedDate).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
    </div>
  );
};

export default ReportIssues;
