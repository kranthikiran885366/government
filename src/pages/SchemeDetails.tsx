import React, { useState } from 'react';
import {
  FileText,
  Search,
  Filter,
  Info,
  ArrowRight,
  Download,
  Calendar,
  User,
  MapPin,
  ExternalLink,
  TrendingUp,
  CheckCircle2,
  Users,
  Zap,
  AlertCircle,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SearchBar from '../components/ui/SearchBar';
import Tabs from '../components/ui/Tabs';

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
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedScheme, setExpandedScheme] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'my-eligibility'>('all');

  const schemes: Scheme[] = [
    {
      id: 1,
      name: 'PM-KISAN',
      category: 'agriculture',
      ministry: 'Ministry of Agriculture & Farmers Welfare',
      description:
        'Provides income support to all landholding farmers families in the country with cultivable land, subject to certain exclusion criteria.',
      eligibility: [
        'Small and Marginal Farmers with landholding up to 2 hectares',
        'All landholding farmers families subject to exclusions',
        'Must have Aadhaar card or enrollment number',
      ],
      documents: [
        'Aadhaar Card',
        'Land Records',
        'Bank Account Details',
        'Passport Size Photograph',
      ],
      lastUpdated: 'April 15, 2025',
      applicationLink: '#',
      applicants: 85234,
      approved: 81234,
      benefits: '₹6,000 per year (₹2,000 per installment)',
    },
    {
      id: 2,
      name: 'Pradhan Mantri Awas Yojana (PMAY)',
      category: 'housing',
      ministry: 'Ministry of Housing and Urban Affairs',
      description:
        'Credit linked subsidy scheme to help the urban poor in purchasing or building homes.',
      eligibility: [
        'Economically Weaker Section (EWS) with annual income up to Rs. 3 lakh',
        'Low Income Group (LIG) with annual income between Rs. 3-6 lakh',
        'Middle Income Group (MIG) with annual income between Rs. 6-18 lakh',
      ],
      documents: [
        'Aadhaar Card',
        'Income Certificate',
        'Bank Account Details',
        'Ownership/Allotment Letter',
        'Residence Proof',
      ],
      lastUpdated: 'March 22, 2025',
      applicationLink: '#',
      applicants: 42156,
      approved: 38234,
      benefits: 'Credit linked subsidy up to ₹2.67 lakh',
      deadline: 'March 31, 2025',
    },
    {
      id: 3,
      name: 'Pradhan Mantri Mudra Yojana (PMMY)',
      category: 'business',
      ministry: 'Ministry of Finance',
      description:
        'Provides loans up to Rs. 10 lakh to non-corporate, non-farm small/micro enterprises.',
      eligibility: [
        'Small/Micro enterprises',
        'Individuals seeking loan for business purposes',
        'Manufacturing, trading, service sector enterprises',
      ],
      documents: [
        'Identity Proof',
        'Address Proof',
        'Business Proof/License',
        'Two Passport Size Photographs',
        'Quotation of items to be purchased',
      ],
      lastUpdated: 'May 7, 2025',
      applicationLink: '#',
      applicants: 62341,
      approved: 56234,
      benefits: 'Loan up to ₹10 lakh at subsidized interest rate',
    },
    {
      id: 4,
      name: 'National Health Mission (NHM)',
      category: 'healthcare',
      ministry: 'Ministry of Health & Family Welfare',
      description:
        'Aims to provide accessible, affordable, and quality healthcare to rural populations, especially vulnerable groups.',
      eligibility: [
        'All residents of rural areas',
        'Focus on pregnant women, children, and elderly',
        'Special provisions for tribal areas',
      ],
      documents: [
        'Identity Card',
        'Residence Proof',
        'Medical Records (if applicable)',
      ],
      lastUpdated: 'January 12, 2025',
      applicationLink: '#',
      applicants: 95671,
      approved: 89234,
      benefits: 'Free/subsidized healthcare services',
    },
    {
      id: 5,
      name: 'Pradhan Mantri Jan Dhan Yojana (PMJDY)',
      category: 'banking',
      ministry: 'Ministry of Finance',
      description:
        'Provides basic banking services including deposit account and insurance coverage to all households.',
      eligibility: [
        'Any Indian resident above 10 years of age',
        'No minimum balance requirement',
        'Can be opened online or at banks',
      ],
      documents: [
        'Aadhaar Card',
        'Mobile Number',
        'Proof of Address',
      ],
      lastUpdated: 'February 28, 2025',
      applicationLink: '#',
      applicants: 432156,
      approved: 412341,
      benefits: '₹100,000 accident insurance + ₹30,000 life insurance',
    },
    {
      id: 6,
      name: 'Pradhan Mantri Kaushal Vikas Yojana (PMKVY)',
      category: 'education',
      ministry: 'Ministry of Skill Development & Entrepreneurship',
      description:
        'Provides industry-aligned skill training to Indian youth to make them employable.',
      eligibility: [
        'Job seekers aged 18-45 years',
        'School/college dropouts',
        'Priority to unorganized sector workers',
      ],
      documents: [
        'Aadhaar Card',
        'Educational Certificate',
        'Bank Account Details',
      ],
      lastUpdated: 'April 10, 2025',
      applicationLink: '#',
      applicants: 78234,
      approved: 71234,
      benefits: 'Free skill training + placement assistance',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Schemes' },
    { id: 'agriculture', label: 'Agriculture' },
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'education', label: 'Education & Skill' },
    { id: 'housing', label: 'Housing' },
    { id: 'business', label: 'Business & Employment' },
    { id: 'banking', label: 'Banking & Financial' },
  ];

  const filteredSchemes = schemes.filter((scheme) => {
    const matchesCategory =
      activeCategory === 'all' || scheme.category === activeCategory;
    const matchesSearch =
      scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.ministry.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleSchemeExpansion = (id: number) => {
    setExpandedScheme(expandedScheme === id ? null : id);
  };

  const tabs = [
    { id: 'all', label: 'All Schemes', icon: <FileText size={16} /> },
    { id: 'new', label: 'New & Updated', icon: <Zap size={16} /> },
    {
      id: 'popular',
      label: 'Most Popular',
      icon: <TrendingUp size={16} />,
    },
  ];

  const SchemeCard = ({ scheme }: { scheme: Scheme }) => (
    <Card className="overflow-hidden transition-all duration-300">
      <div className="cursor-pointer" onClick={() => toggleSchemeExpansion(scheme.id)}>
        <div className="p-4 flex justify-between items-start hover:bg-slate-50 transition-colors">
          <div className="flex items-start flex-grow">
            <div className="p-2.5 rounded-lg bg-blue-100 text-blue-700 mr-4 flex-shrink-0">
              <FileText size={20} />
            </div>
            <div className="flex-grow">
              <h3 className="text-lg font-semibold text-slate-900">{scheme.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{scheme.ministry}</p>
              <p className="text-sm text-slate-700 mt-2">{scheme.description}</p>
              <div className="flex flex-wrap gap-3 mt-3">
                <div className="flex items-center text-sm">
                  <Users size={14} className="mr-1 text-slate-500" />
                  <span className="text-slate-600">{scheme.applicants.toLocaleString()} applicants</span>
                </div>
                <div className="flex items-center text-sm">
                  <CheckCircle2 size={14} className="mr-1 text-green-600" />
                  <span className="text-slate-600">{scheme.approved.toLocaleString()} approved</span>
                </div>
                {scheme.deadline && (
                  <div className="flex items-center text-sm text-orange-600 font-medium">
                    <AlertCircle size={14} className="mr-1" />
                    <span>Deadline: {scheme.deadline}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="ml-4 flex-shrink-0">
            <button className="text-slate-400 hover:text-slate-700 transition-colors">
              <svg
                className={`h-5 w-5 transform transition-transform duration-200 ${
                  expandedScheme === scheme.id ? 'rotate-180' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>

        {expandedScheme === scheme.id && (
          <div className="px-4 pb-4 border-t border-slate-200">
            <div className="pt-4">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg mb-4 border border-blue-200">
                <p className="font-semibold text-slate-900 mb-1">Key Benefits</p>
                <p className="text-slate-700">{scheme.benefits}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                  <h4 className="text-sm font-semibold text-slate-800 mb-3 flex items-center">
                    <User size={16} className="mr-2 text-blue-600" />
                    Eligibility Criteria
                  </h4>
                  <ul className="space-y-2">
                    {scheme.eligibility.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-blue-500 mr-2 flex-shrink-0 mt-0.5">✓</span>
                        <span className="text-sm text-slate-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-800 mb-3 flex items-center">
                    <FileText size={16} className="mr-2 text-blue-600" />
                    Required Documents
                  </h4>
                  <ul className="space-y-2">
                    {scheme.documents.map((doc, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-blue-500 mr-2 flex-shrink-0 mt-0.5">📄</span>
                        <span className="text-sm text-slate-700">{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-4">
                <p className="text-sm text-slate-700">
                  <span className="font-semibold">Application Status: </span>
                  <span className="text-green-600 font-medium">
                    {scheme.approved} of {scheme.applicants} ({Math.round((scheme.approved / scheme.applicants) * 100)}% approval rate)
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between pt-4 border-t border-slate-200">
                <div className="flex items-center text-sm text-slate-500 mb-3 sm:mb-0">
                  <Calendar size={16} className="mr-2" />
                  Last Updated: {scheme.lastUpdated}
                </div>
                <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    icon={<Download size={16} />}
                  >
                    Download Guidelines
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    icon={<ExternalLink size={16} />}
                  >
                    Apply Online
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Government Schemes Database</h1>
          <p className="text-slate-600 mt-1">
            Browse and apply for government programs and benefits
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <SearchBar
            placeholder="Search schemes..."
            value={searchQuery}
            onChange={(value) => setSearchQuery(value)}
            className="w-full sm:w-64"
          />
          <Button
            variant="outline"
            size="md"
            icon={<Filter size={18} />}
          >
            Filter
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs tabs={tabs} onChange={(id) => console.log(id)} />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <p className="text-xs text-slate-600 font-medium">Total Schemes</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">{schemes.length}</p>
          <p className="text-xs text-slate-500 mt-2">Available for citizens</p>
        </Card>
        <Card>
          <p className="text-xs text-slate-600 font-medium">Total Applicants</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">
            {(schemes.reduce((sum, s) => sum + s.applicants, 0) / 1000).toFixed(0)}K+
          </p>
          <p className="text-xs text-slate-500 mt-2">Across all schemes</p>
        </Card>
        <Card>
          <p className="text-xs text-slate-600 font-medium">Approval Rate</p>
          <p className="text-2xl font-bold text-green-600 mt-2">
            {Math.round(
              (schemes.reduce((sum, s) => sum + s.approved, 0) /
                schemes.reduce((sum, s) => sum + s.applicants, 0)) *
              100
            )}
            %
          </p>
          <p className="text-xs text-slate-500 mt-2">Average across schemes</p>
        </Card>
        <Card>
          <p className="text-xs text-slate-600 font-medium">New This Month</p>
          <p className="text-2xl font-bold text-blue-600 mt-2">3</p>
          <p className="text-xs text-slate-500 mt-2">Newly added/updated</p>
        </Card>
      </div>

      {/* Category Filter */}
      <div className="flex overflow-x-auto py-2 -mx-4 px-4 scrollbar-hide">
        <div className="flex space-x-2">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`px-4 py-2 text-sm rounded-full whitespace-nowrap transition-colors ${
                activeCategory === category.id
                  ? 'bg-blue-100 text-blue-800 font-medium'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Schemes List */}
      <div className="space-y-4">
        {filteredSchemes.length > 0 ? (
          filteredSchemes.map((scheme) => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))
        ) : (
          <Card className="text-center py-12">
            <p className="text-slate-600">No schemes found matching your criteria.</p>
          </Card>
        )}
      </div>

      {/* Need Assistance Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200 space-y-4">
        <h3 className="text-xl font-semibold text-blue-900">Need Assistance?</h3>
        <p className="text-blue-800">
          Our team can help you find schemes you're eligible for and guide you through the application process.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg border border-blue-200 flex items-start">
            <div className="p-2 rounded-full bg-blue-100 mr-3 flex-shrink-0">
              <MapPin size={18} className="text-blue-700" />
            </div>
            <div>
              <h4 className="font-medium text-slate-900">Visit Local Center</h4>
              <p className="text-sm text-slate-600 mt-1">
                Find your nearest Common Service Center for in-person assistance.
              </p>
              <a
                href="#"
                className="mt-2 inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                Find Nearby Center
                <ArrowRight size={14} className="ml-1" />
              </a>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border border-blue-200 flex items-start">
            <div className="p-2 rounded-full bg-blue-100 mr-3 flex-shrink-0">
              <FileText size={18} className="text-blue-700" />
            </div>
            <div>
              <h4 className="font-medium text-slate-900">Eligibility Calculator</h4>
              <p className="text-sm text-slate-600 mt-1">
                Use our tool to check which schemes you're eligible for.
              </p>
              <a
                href="#"
                className="mt-2 inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                Check Eligibility
                <ArrowRight size={14} className="ml-1" />
              </a>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border border-blue-200 flex items-start">
            <div className="p-2 rounded-full bg-blue-100 mr-3 flex-shrink-0">
              <Info size={18} className="text-blue-700" />
            </div>
            <div>
              <h4 className="font-medium text-slate-900">Helpline Support</h4>
              <p className="text-sm text-slate-600 mt-1">
                Call our toll-free helpline for guidance on schemes.
              </p>
              <a
                href="tel:1800000000"
                className="mt-2 inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                1800-000-000
                <ArrowRight size={14} className="ml-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchemeDetails;
