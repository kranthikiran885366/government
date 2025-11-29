import React, { useState } from 'react';
import { AlertTriangle, Camera, MapPin, Shield, Eye, EyeOff, Send, AlertCircle, Upload, CheckCircle2 } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import { useStore } from '../stores/useStore';
import toast from 'react-hot-toast';

type IssueType = 'corruption' | 'officer' | 'infrastructure' | 'scheme';

const ReportIssues: React.FC = () => {
  const [issueType, setIssueType] = useState<IssueType>('corruption');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [uploadStatus, setUploadStatus] = useState<'ready' | 'uploading' | 'success' | 'error'>('ready');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    officerName: '',
    department: '',
  });
  const { addIssue } = useStore();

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
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Issue Title *</label>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Description *</label>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Evidence Upload</label>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Officer Name/Position *</label>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Department/Office *</label>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Issue Description *</label>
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
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Media Evidence</label>
              <div className="border border-slate-300 rounded-lg p-4">
                <div className="flex items-center justify-center gap-4">
                  {uploadStatus === 'ready' && (
                    <Button 
                      variant="outline" 
                      size="md" 
                      icon={<Upload size={18} />}
                      onClick={simulateUpload}
                      type="button"
                    >
                      Upload Photo/Video
                    </Button>
                  )}
                  
                  {uploadStatus === 'uploading' && (
                    <div className="flex items-center gap-2 text-blue-600">
                      <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Uploading...</span>
                    </div>
                  )}
                  
                  {uploadStatus === 'success' && (
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle2 size={20} />
                      <span>Upload successful</span>
                    </div>
                  )}
                </div>
                
                {uploadStatus === 'success' && (
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="relative rounded overflow-hidden h-24">
                      <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                        <Camera size={24} className="text-slate-500" />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1">
                        evidence_1.jpg
                      </div>
                    </div>
                  </div>
                )}
              </div>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Issue Title *</label>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Location *</label>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Description *</label>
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
                  <h3 className="text-sm font-medium text-purple-800">Scheme Implementation Issues</h3>
                  <p className="mt-1 text-sm text-purple-700">
                    Report problems with government scheme implementation or access issues.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Scheme Name *</label>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Issue Description *</label>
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
          <h1 className="text-2xl font-bold text-slate-800">Report Issues</h1>
          <p className="text-slate-500 mt-1">Report corruption, accountability, or infrastructure issues</p>
        </div>
      </div>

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
                <Shield className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-800">Your safety is important</p>
                  <p className="text-slate-600">We protect your identity when you report anonymously.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-800">Be specific and factual</p>
                  <p className="text-slate-600">Include details like dates, locations, and names if possible.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Camera className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-800">Evidence matters</p>
                  <p className="text-slate-600">Photos, videos, or documents help verify your report.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Eye className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-800">Track your report</p>
                  <p className="text-slate-600">You'll receive a reference number to follow the progress.</p>
                </div>
              </div>
            </div>
          </Card>
          
          <Card title="What Happens Next">
            <div className="space-y-3 text-sm">
              <div className="flex items-center">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-semibold">1</div>
                <p className="ml-3 text-slate-600">Your report is encrypted and securely stored</p>
              </div>
              
              <div className="flex items-center">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-semibold">2</div>
                <p className="ml-3 text-slate-600">Verification team reviews the report</p>
              </div>
              
              <div className="flex items-center">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-semibold">3</div>
                <p className="ml-3 text-slate-600">Report is forwarded to appropriate authorities</p>
              </div>
              
              <div className="flex items-center">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-semibold">4</div>
                <p className="ml-3 text-slate-600">You receive updates on report status</p>
              </div>
              
              <div className="flex items-center">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-semibold">5</div>
                <p className="ml-3 text-slate-600">Action is taken based on findings</p>
              </div>
            </div>
          </Card>
          
          <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
            <div className="flex items-start">
              <AlertTriangle className="h-5 w-5 text-amber-500 mr-2 mt-0.5" />
              <div>
                <h3 className="text-sm font-medium text-amber-800">Emergency Situations</h3>
                <p className="mt-1 text-xs text-amber-700">
                  For immediate help in emergency situations, please contact local authorities directly or call emergency services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportIssues;
