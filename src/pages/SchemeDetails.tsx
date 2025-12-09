import React, { useState } from 'react';
import {
  FileText,
  Search,
  Filter,
  Info,
  ArrowRight,
  Download,
  Calendar,
  MapPin,
  ExternalLink,
  CheckCircle2,
  Users,
  Zap,
  AlertCircle,
  Heart,
  Share2,
  Compare2,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SearchBar from '../components/ui/SearchBar';
import Tabs from '../components/ui/Tabs';
import { useStore } from '../stores/useStore';

interface Scheme {
  id: number;
  name: string;
  category: string;
  ministry: string;
  description: string;
  eligibility: string[];
  documents: string[];
  lastUpdated: string;
  applicationLink: string;
  applicants: number;
  approved: number;
  benefits: string;
  deadline?: string;
}

const SchemeDetails: React.FC = () => {
  const { saveScheme, removeSavedScheme, savedSchemes } = useStore();
  const [activeTab, setActiveTab] = useState('browse');
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedScheme, setExpandedScheme] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [compareMode, setCompareMode] = useState(false);
  const [selectedForComparison, setSelectedForComparison] = useState<number[]>([]);

  const schemes: Scheme[] = [
    {
      id: 1,
      name: 'PM-KISAN',
      category: 'agriculture',
      ministry: 'Ministry of Agriculture & Farmers Welfare',
      description: 'Provides income support to all landholding farmers families in the country.',
      eligibility: ['Small and Marginal Farmers with landholding up to 2 hectares', 'Must have Aadhaar card'],
      documents: ['Aadhaar Card', 'Land Records', 'Bank Account Details'],
      lastUpdated: 'April 15, 2025',
      applicationLink: 'https://pmkisan.gov.in',
      applicants: 85234,
      approved: 81234,
      benefits: '₹6,000 per year',
    },
    {
      id: 2,
      name: 'Pradhan Mantri Awas Yojana',
      category: 'housing',
      ministry: 'Ministry of Housing and Urban Affairs',
      description: 'Credit linked subsidy scheme to help the urban poor in purchasing or building homes.',
      eligibility: ['EWS with annual income up to Rs. 3 lakh', 'LIG income between Rs. 3-6 lakh'],
      documents: ['Aadhaar Card', 'Income Certificate', 'Bank Account Details'],
      lastUpdated: 'March 22, 2025',
      applicationLink: '#',
      applicants: 42156,
      approved: 38234,
      benefits: 'Credit subsidy up to ₹2.67 lakh',
      deadline: 'March 31, 2025',
    },
    {
      id: 3,
      name: 'Pradhan Mantri Mudra Yojana',
      category: 'business',
      ministry: 'Ministry of Finance',
      description: 'Provides loans up to Rs. 10 lakh to non-corporate, non-farm small/micro enterprises.',
      eligibility: ['Small/Micro enterprises', 'Manufacturing, trading, service sector'],
      documents: ['Identity Proof', 'Business License', 'Quotation of items'],
      lastUpdated: 'May 7, 2025',
      applicationLink: '#',
      applicants: 62341,
      approved: 56234,
      benefits: 'Loan up to ₹10 lakh',
    },
    {
      id: 4,
      name: 'National Health Mission',
      category: 'healthcare',
      ministry: 'Ministry of Health & Family Welfare',
      description: 'Provides accessible, affordable, and quality healthcare to rural populations.',
      eligibility: ['Rural area residents', 'Focus on pregnant women and children'],
      documents: ['Identity Card', 'Residence Proof'],
      lastUpdated: 'January 12, 2025',
      applicationLink: '#',
      applicants: 95671,
      approved: 89234,
      benefits: 'Free/subsidized healthcare services',
    },
    {
      id: 5,
      name: 'PM Jan Dhan Yojana',
      category: 'banking',
      ministry: 'Ministry of Finance',
      description: 'Financial inclusion for all households in the country.',
      eligibility: ['All citizens above 18 years', 'No minimum balance required'],
      documents: ['Identity Proof', 'Address Proof'],
      lastUpdated: 'February 14, 2025',
      applicationLink: '#',
      applicants: 125000,
      approved: 120000,
      benefits: 'Free bank account with insurance',
    },
  ];

  const tabs = [
    { id: 'browse', label: 'Browse Schemes' },
    { id: 'saved', label: 'My Saved Schemes' },
    { id: 'compare', label: 'Compare' },
  ];

  const filteredSchemes = schemes.filter(scheme => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         scheme.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || scheme.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const savedSchemesData = schemes.filter(s => savedSchemes.includes(s.id));

  const handleCompare = () => {
    if (selectedForComparison.length < 2) {
      alert('Please select at least 2 schemes to compare');
      return;
    }
  };

  const SchemeCard = ({ scheme, isSaved }: { scheme: Scheme; isSaved: boolean }) => (
    <Card className="hover:border-blue-500 transition-colors group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{scheme.name}</h3>
          <p className="text-slate-400 text-sm">{scheme.ministry}</p>
        </div>
        <button
          onClick={() => {
            if (isSaved) {
              removeSavedScheme(scheme.id);
            } else {
              saveScheme(scheme.id);
            }
          }}
          className={`p-2 rounded-lg transition-colors ${isSaved ? 'bg-red-900/50 text-red-400' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
        >
          <Heart size={20} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <p className="text-slate-300 text-sm mb-4">{scheme.description}</p>

      <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
        <div className="p-2 bg-slate-800/50 rounded">
          <p className="text-slate-400">Applicants</p>
          <p className="text-white font-semibold">{(scheme.applicants / 1000).toFixed(1)}K</p>
        </div>
        <div className="p-2 bg-slate-800/50 rounded">
          <p className="text-slate-400">Approved</p>
          <p className="text-green-400 font-semibold">{(scheme.approved / 1000).toFixed(1)}K</p>
        </div>
      </div>

      <div className="mb-4 p-3 bg-blue-900/30 rounded-lg border border-blue-700/50">
        <p className="text-blue-400 text-sm font-semibold">{scheme.benefits}</p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setExpandedScheme(expandedScheme === scheme.id ? null : scheme.id)}
          className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm font-medium transition-colors"
        >
          {expandedScheme === scheme.id ? 'Hide Details' : 'View Details'}
        </button>
        <a
          href={scheme.applicationLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
        >
          Apply <ExternalLink size={14} />
        </a>
      </div>

      {expandedScheme === scheme.id && (
        <div className="mt-4 pt-4 border-t border-slate-700 space-y-4">
          <div>
            <h4 className="text-white font-semibold mb-2">Eligibility Criteria</h4>
            <ul className="space-y-1">
              {scheme.eligibility.map((item, idx) => (
                <li key={idx} className="text-slate-300 text-sm flex items-start">
                  <CheckCircle2 size={14} className="mr-2 text-green-400 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-2">Required Documents</h4>
            <div className="flex flex-wrap gap-2">
              {scheme.documents.map((doc, idx) => (
                <span key={idx} className="px-2 py-1 bg-slate-800 text-slate-300 rounded text-xs">
                  {doc}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
            <div>
              <p>Last Updated</p>
              <p className="text-white font-semibold">{scheme.lastUpdated}</p>
            </div>
            {scheme.deadline && (
              <div>
                <p>Application Deadline</p>
                <p className="text-white font-semibold">{scheme.deadline}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </Card>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Government Schemes</h1>
          <p className="text-slate-400">Explore 1000+ schemes and find programs you're eligible for</p>
        </div>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'browse' && (
        <>
          {/* Filters */}
          <Card>
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1">
                <label className="block text-white text-sm font-medium mb-2">Search Schemes</label>
                <SearchBar
                  placeholder="Search by scheme name or keyword..."
                  value={searchQuery}
                  onChange={setSearchQuery}
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">Category</label>
                <select
                  value={activeCategory}
                  onChange={(e) => setActiveCategory(e.target.value)}
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 focus:border-blue-500 focus:outline-none"
                >
                  <option value="all">All Schemes</option>
                  <option value="agriculture">Agriculture</option>
                  <option value="housing">Housing</option>
                  <option value="business">Business</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="banking">Banking</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Schemes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSchemes.map((scheme) => (
              <SchemeCard key={scheme.id} scheme={scheme} isSaved={savedSchemes.includes(scheme.id)} />
            ))}
          </div>
        </>
      )}

      {activeTab === 'saved' && (
        <div className="space-y-6">
          {savedSchemesData.length > 0 ? (
            <>
              <Card>
                <p className="text-slate-400 mb-4">
                  You have saved {savedSchemesData.length} scheme{savedSchemesData.length > 1 ? 's' : ''}
                </p>
              </Card>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedSchemesData.map((scheme) => (
                  <SchemeCard key={scheme.id} scheme={scheme} isSaved={true} />
                ))}
              </div>
            </>
          ) : (
            <Card className="text-center py-12">
              <Heart size={48} className="mx-auto text-slate-500 mb-4" />
              <p className="text-slate-400 mb-4">No saved schemes yet</p>
              <Button onClick={() => setActiveTab('browse')}>
                Browse Schemes
              </Button>
            </Card>
          )}
        </div>
      )}

      {activeTab === 'compare' && (
        <Card>
          <h2 className="text-2xl font-bold text-white mb-6">Compare Schemes</h2>
          <p className="text-slate-400 mb-4">Select up to 3 schemes to compare their features and benefits</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-6">
            {schemes.map((scheme) => (
              <label
                key={scheme.id}
                className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedForComparison.includes(scheme.id)
                    ? 'border-blue-500 bg-blue-900/20'
                    : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedForComparison.includes(scheme.id)}
                  onChange={(e) => {
                    if (e.target.checked && selectedForComparison.length < 3) {
                      setSelectedForComparison([...selectedForComparison, scheme.id]);
                    } else {
                      setSelectedForComparison(selectedForComparison.filter(id => id !== scheme.id));
                    }
                  }}
                  className="mr-2"
                />
                <span className="text-white font-medium">{scheme.name}</span>
              </label>
            ))}
          </div>

          {selectedForComparison.length >= 2 && (
            <>
              <Button className="w-full mb-6" onClick={handleCompare}>
                <Compare2 className="mr-2" size={18} />
                Compare Selected Schemes
              </Button>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Feature</th>
                      {selectedForComparison.map(id => {
                        const scheme = schemes.find(s => s.id === id);
                        return (
                          <th key={id} className="text-left py-3 px-4 text-white font-semibold">
                            {scheme?.name}
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {['Benefits', 'Applicants', 'Approved', 'Last Updated'].map((feature) => (
                      <tr key={feature} className="border-b border-slate-700/50">
                        <td className="py-3 px-4 text-slate-400 font-medium">{feature}</td>
                        {selectedForComparison.map(id => {
                          const scheme = schemes.find(s => s.id === id);
                          return (
                            <td key={id} className="py-3 px-4 text-white">
                              {feature === 'Benefits' && scheme?.benefits}
                              {feature === 'Applicants' && `${(scheme!.applicants / 1000).toFixed(1)}K`}
                              {feature === 'Approved' && `${(scheme!.approved / 1000).toFixed(1)}K`}
                              {feature === 'Last Updated' && scheme?.lastUpdated}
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
    </div>
  );
};

export default SchemeDetails;
