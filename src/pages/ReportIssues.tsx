import React, { useState, useRef } from 'react';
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
  Zap,
  Clock,
  Activity,
  Filter,
  Download,
  FileIcon,
  Phone,
  HelpCircle,
  Info,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import { useStore } from '../stores/useStore';

type IssueType = 'corruption' | 'officer' | 'infrastructure' | 'scheme' | 'other';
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
  const { addIssue, uploadEvidence } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [activeTab, setActiveTab] = useState('submit');
  const [issueType, setIssueType] = useState<IssueType>('corruption');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    officerName: '',
    department: '',
    severity: 'high' as const,
  });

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
      title: 'Infrastructure Road Damage',
      type: 'infrastructure',
      status: 'pending',
      submittedDate: '2024-01-10',
      lastUpdated: '2024-01-12',
      anonymous: false,
      severity: 'medium',
      progress: 30,
    },
    {
      id: '3',
      referenceNumber: 'GW-2024-001798',
      title: 'Scheme Implementation Issue',
      type: 'scheme',
      status: 'resolved',
      submittedDate: '2023-12-20',
      lastUpdated: '2024-01-05',
      anonymous: true,
      severity: 'low',
      progress: 100,
    },
  ];

  const emergencyGuidance = [
    {
      title: 'When to Report Immediately',
      items: [
        'Active corruption involving public officials',
        'Safety hazards endangering public',
        'Fraudulent scheme operations',
        'Violence or threats',
      ],
    },
    {
      title: 'What to Document',
      items: [
        'Specific dates and times of incidents',
        'Names and positions of officials involved',
        'Detailed description of the issue',
        'Evidence (photos, documents, videos)',
      ],
    },
    {
      title: 'Your Rights',
      items: [
        'Report anonymously without fear',
        'Get unique reference number for tracking',
        'Protection from retaliation under law',
        'Access to complaint status updates',
      ],
    },
  ];

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (file.size > 10 * 1024 * 1024) {
          alert('File too large. Maximum 10MB per file.');
          continue;
        }
        const url = await uploadEvidence('', file);
        setUploadedFiles([...uploadedFiles, { name: file.name, size: file.size, url }]);
      }
    }
  };

  const handleSubmitReport = async () => {
    if (!formData.title || !formData.description) {
      alert('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const referenceNumber = `GW-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000000)}`;
      await addIssue({
        ...formData,
        type: issueType,
        anonymous: isAnonymous,
        referenceNumber,
        evidence: uploadedFiles,
      });
      alert(`Issue reported successfully!\nReference: ${referenceNumber}`);
      setFormData({ title: '', description: '', location: '', officerName: '', department: '', severity: 'high' });
      setUploadedFiles([]);
    } catch (error) {
      alert('Error submitting report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const tabs = [
    { id: 'submit', label: 'Submit Report' },
    { id: 'track', label: 'Track Reports' },
    { id: 'guidance', label: 'Emergency Guidance' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Report Issues & Complaints</h1>
          <p className="text-slate-400">Anonymous and secure reporting of government accountability issues</p>
        </div>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'submit' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-white mb-6">Submit New Report</h2>

              <div className="space-y-6">
                {/* Issue Type Selection */}
                <div>
                  <label className="block text-white font-semibold mb-3">Type of Issue</label>
                  <div className="grid grid-cols-2 gap-3">
                    {(['corruption', 'officer', 'infrastructure', 'scheme'] as const).map((type) => (
                      <button
                        key={type}
                        onClick={() => setIssueType(type)}
                        className={`p-3 rounded-lg font-medium transition-all ${
                          issueType === type
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {type === 'corruption' ? '💰 Corruption' : type === 'officer' ? '👨 Officer Negligence' : type === 'infrastructure' ? '🏗️ Infrastructure' : '📋 Scheme Issue'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-white font-semibold mb-2">Issue Title *</label>
                  <input
                    type="text"
                    placeholder="Brief title of the issue..."
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-white font-semibold mb-2">Detailed Description *</label>
                  <textarea
                    placeholder="Provide detailed information about the issue..."
                    rows={5}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none resize-none"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="block text-white font-semibold mb-2">Location</label>
                  <div className="flex">
                    <MapPin className="absolute ml-3 mt-2 text-slate-500" size={20} />
                    <input
                      type="text"
                      placeholder="District, City, or specific location..."
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 pl-10 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Officer/Department Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white font-semibold mb-2">Officer Name (if known)</label>
                    <input
                      type="text"
                      placeholder="Name..."
                      value={formData.officerName}
                      onChange={(e) => setFormData({ ...formData, officerName: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-white font-semibold mb-2">Department</label>
                    <input
                      type="text"
                      placeholder="Department..."
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Severity */}
                <div>
                  <label className="block text-white font-semibold mb-2">Severity Level</label>
                  <select
                    value={formData.severity}
                    onChange={(e) => setFormData({ ...formData, severity: e.target.value as any })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="low">Low - Minor issue</option>
                    <option value="medium">Medium - Significant issue</option>
                    <option value="high">High - Critical issue</option>
                  </select>
                </div>

                {/* Evidence Upload */}
                <div>
                  <label className="block text-white font-semibold mb-3">Evidence (Photos, Videos, Documents)</label>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center cursor-pointer hover:border-blue-500 transition-colors"
                  >
                    <Upload className="mx-auto text-slate-400 mb-2" size={32} />
                    <p className="text-white font-medium">Click to upload or drag files here</p>
                    <p className="text-slate-500 text-sm mt-1">Max 10MB per file. Images, videos, PDFs supported</p>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                    accept="image/*,video/*,.pdf,.doc,.docx"
                  />
                  {uploadedFiles.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {uploadedFiles.map((file, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <FileIcon size={16} className="text-blue-400" />
                            <span className="text-slate-300 text-sm">{file.name}</span>
                          </div>
                          <button
                            onClick={() => setUploadedFiles(uploadedFiles.filter((_, i) => i !== idx))}
                            className="text-red-400 hover:text-red-300"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Anonymous Reporting */}
                <div className="p-4 bg-slate-800/50 rounded-lg flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {isAnonymous ? <Eye className="text-blue-400" /> : <EyeOff className="text-slate-400" />}
                    <div>
                      <p className="text-white font-semibold">{isAnonymous ? 'Anonymous' : 'Identified'} Report</p>
                      <p className="text-slate-500 text-sm">Your identity is {isAnonymous ? 'protected' : 'visible to authorities'}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsAnonymous(!isAnonymous)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isAnonymous ? 'bg-blue-600' : 'bg-slate-700'}`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isAnonymous ? 'translate-x-6' : 'translate-x-1'}`}
                    />
                  </button>
                </div>

                {/* Submit Button */}
                <Button
                  className="w-full"
                  onClick={handleSubmitReport}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Report Securely'}
                </Button>
              </div>
            </Card>

            {/* Safety Info Sidebar */}
            <Card>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                <Shield className="mr-2 text-green-400" size={20} />
                Your Protection
              </h3>
              <div className="space-y-4 text-sm">
                <div className="p-3 bg-green-900/20 rounded-lg border border-green-700/30">
                  <p className="text-green-400 font-semibold mb-1">✓ Fully Anonymous</p>
                  <p className="text-slate-400">Report without revealing identity</p>
                </div>
                <div className="p-3 bg-blue-900/20 rounded-lg border border-blue-700/30">
                  <p className="text-blue-400 font-semibold mb-1">✓ Secure & Encrypted</p>
                  <p className="text-slate-400">End-to-end encryption for all data</p>
                </div>
                <div className="p-3 bg-purple-900/20 rounded-lg border border-purple-700/30">
                  <p className="text-purple-400 font-semibold mb-1">✓ Legal Protection</p>
                  <p className="text-slate-400">Protected against retaliation</p>
                </div>
                <div className="p-3 bg-yellow-900/20 rounded-lg border border-yellow-700/30">
                  <p className="text-yellow-400 font-semibold mb-1">✓ Track Progress</p>
                  <p className="text-slate-400">Unique reference number provided</p>
                </div>
              </div>
            </Card>
          </div>
        </>
      )}

      {activeTab === 'track' && (
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">My Reports</h2>
          <div className="space-y-4">
            {myReports.map((report) => (
              <div
                key={report.id}
                className="p-4 border border-slate-700 rounded-lg hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-white font-semibold">{report.title}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        report.status === 'resolved' ? 'bg-green-900/50 text-green-400' :
                        report.status === 'escalated' ? 'bg-red-900/50 text-red-400' :
                        'bg-yellow-900/50 text-yellow-400'
                      }`}>
                        {report.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm">Reference: {report.referenceNumber}</p>
                  </div>
                  {report.anonymous && <Shield className="text-blue-400" size={20} />}
                </div>

                <div className="mb-3">
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-400 text-sm">Progress</span>
                    <span className="text-white text-sm font-semibold">{report.progress}%</span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500" style={{ width: `${report.progress}%` }} />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="text-slate-400">
                    <p className="text-slate-500 mb-1">Submitted</p>
                    <p className="text-white">{report.submittedDate}</p>
                  </div>
                  <div className="text-slate-400">
                    <p className="text-slate-500 mb-1">Last Updated</p>
                    <p className="text-white">{report.lastUpdated}</p>
                  </div>
                  <div className="text-slate-400">
                    <p className="text-slate-500 mb-1">Severity</p>
                    <p className={report.severity === 'high' ? 'text-red-400 font-semibold' : report.severity === 'medium' ? 'text-yellow-400 font-semibold' : 'text-green-400 font-semibold'}>
                      {report.severity.toUpperCase()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'guidance' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {emergencyGuidance.map((section, idx) => (
            <Card key={idx}>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                <Zap className="mr-2 text-yellow-400" size={20} />
                {section.title}
              </h3>
              <div className="space-y-3">
                {section.items.map((item, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <CheckCircle2 className="text-green-400 flex-shrink-0 mt-1" size={16} />
                    <p className="text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Emergency Contact */}
      <Card className="bg-gradient-to-r from-red-900/50 to-orange-900/50 border-red-700">
        <div className="flex items-center space-x-4">
          <AlertTriangle className="text-red-400" size={32} />
          <div>
            <h3 className="text-white font-bold text-lg">Emergency Contact</h3>
            <p className="text-slate-300 text-sm mt-1">For immediate safety threats, contact:</p>
            <div className="flex gap-4 mt-3">
              <a href="tel:112" className="text-blue-400 hover:text-blue-300 font-semibold flex items-center">
                <Phone size={16} className="mr-1" />
                112 (Emergency)
              </a>
              <a href="tel:18004195151" className="text-blue-400 hover:text-blue-300 font-semibold">
                1800-441-5151 (CVC)
              </a>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ReportIssues;
