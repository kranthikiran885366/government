import React, { useState } from 'react';
import {
  Library,
  FileText,
  Download,
  Search,
  Filter,
  ExternalLink,
  BookOpen,
  FileCheck,
  Phone,
  MapPin,
  Clock,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SearchBar from '../components/ui/SearchBar';

const InformationLibrary: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const documents = [
    {
      id: 1,
      title: 'Right to Information (RTI) Application Form',
      category: 'RTI',
      description: 'Official RTI application template for requesting government information',
      downloadUrl: '#',
      size: '2.4 MB',
      uploadDate: 'Jan 15, 2025',
    },
    {
      id: 2,
      title: 'National Budget 2024-25',
      category: 'Budget',
      description: 'Complete budget allocation documents and expenditure details',
      downloadUrl: '#',
      size: '45.8 MB',
      uploadDate: 'Feb 1, 2025',
    },
    {
      id: 3,
      title: 'Government Policies & Circulars',
      category: 'Policies',
      description: 'All government policies and official circulars issued in 2025',
      downloadUrl: '#',
      size: '15.2 MB',
      uploadDate: 'Feb 10, 2025',
    },
    {
      id: 4,
      title: 'Department Contact Directory',
      category: 'Directory',
      description: 'Comprehensive contact information for all government departments',
      downloadUrl: '#',
      size: '3.1 MB',
      uploadDate: 'Jan 20, 2025',
    },
    {
      id: 5,
      title: 'District Collector Information',
      category: 'Directory',
      description: 'Contact details and office locations of district collectors',
      downloadUrl: '#',
      size: '1.8 MB',
      uploadDate: 'Feb 5, 2025',
    },
    {
      id: 6,
      title: 'Government Toll-Free Helplines',
      category: 'Directory',
      description: 'Complete list of government helpline numbers for various services',
      downloadUrl: '#',
      size: '512 KB',
      uploadDate: 'Feb 3, 2025',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Documents', count: documents.length },
    { id: 'RTI', label: 'RTI Templates', count: documents.filter(d => d.category === 'RTI').length },
    { id: 'Budget', label: 'Budget Documents', count: documents.filter(d => d.category === 'Budget').length },
    { id: 'Policies', label: 'Policies & Circulars', count: documents.filter(d => d.category === 'Policies').length },
    { id: 'Directory', label: 'Contact Directory', count: documents.filter(d => d.category === 'Directory').length },
  ];

  const filteredDocuments = documents.filter(doc => {
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const importantContacts = [
    {
      title: 'National Toll-Free Helpline',
      number: '1800-GOVWATCH',
      availability: '24/7',
      icon: <Phone size={24} />,
    },
    {
      title: 'District Collector Office',
      address: 'District Administrative Building',
      timing: '9:00 AM - 5:00 PM',
      icon: <MapPin size={24} />,
    },
    {
      title: 'Emergency Services',
      number: '112',
      availability: '24/7',
      icon: <Phone size={24} />,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Public Information Library</h1>
        <p className="text-slate-400">Access official government documents, policies, and contact information</p>
      </div>

      {/* Important Contacts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {importantContacts.map((contact, index) => (
          <Card key={index} className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 text-white">
              {contact.icon}
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{contact.title}</h3>
            {contact.number && (
              <p className="text-2xl font-bold text-blue-400 mb-2">{contact.number}</p>
            )}
            {contact.address && (
              <p className="text-slate-400 text-sm mb-2">{contact.address}</p>
            )}
            <p className="text-sm text-slate-500 flex items-center justify-center">
              <Clock size={14} className="mr-1" />
              {contact.availability || contact.timing}
            </p>
          </Card>
        ))}
      </div>

      {/* Documents Section */}
      <Card>
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-6">Government Documents</h2>
          
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cat.label}
                <span className="ml-2 text-xs opacity-75">({cat.count})</span>
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <SearchBar
            placeholder="Search documents..."
            value={searchQuery}
            onChange={setSearchQuery}
          />
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDocuments.map((doc) => (
            <div
              key={doc.id}
              className="p-6 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-blue-500 hover:bg-slate-800/80 transition-all group"
            >
              <div className="flex items-start mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mr-4 text-white">
                  <FileText size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {doc.uploadDate} · {doc.size}
                  </p>
                </div>
              </div>

              <p className="text-slate-400 text-sm mb-4">{doc.description}</p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                <span className="px-3 py-1 bg-slate-700 rounded-full text-xs font-medium text-slate-300">
                  {doc.category}
                </span>
                <Button
                  variant="transparent"
                  size="sm"
                  icon={<Download size={16} />}
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = doc.downloadUrl;
                    link.download = doc.title;
                    link.click();
                  }}
                >
                  Download
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredDocuments.length === 0 && (
          <div className="text-center py-12">
            <FileText size={48} className="mx-auto text-slate-500 mb-4" />
            <p className="text-slate-400">No documents found matching your search</p>
          </div>
        )}
      </Card>

      {/* Quick Links to External Resources */}
      <Card>
        <h2 className="text-2xl font-bold text-white mb-6">External Government Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: 'Official Government Portal', url: 'https://gov.in' },
            { title: 'Ministry of Government Affairs', url: 'https://dopt.gov.in' },
            { title: 'Parliament Website', url: 'https://parliament.gov.in' },
            { title: 'e-Office System', url: 'https://eoffice.gov.in' },
            { title: 'Budget Portal', url: 'https://indiabudget.gov.in' },
            { title: 'Public Procurement Portal', url: 'https://eprocure.gov.in' },
          ].map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors group flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <BookOpen size={20} className="text-blue-400" />
                <span className="text-white group-hover:text-blue-400 font-medium transition-colors">
                  {link.title}
                </span>
              </div>
              <ExternalLink size={16} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
            </a>
          ))}
        </div>
      </Card>

      {/* Information Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="text-center">
          <Library size={32} className="mx-auto text-blue-400 mb-2" />
          <p className="text-slate-400 text-sm mb-2">Total Documents</p>
          <p className="text-3xl font-bold text-white">{documents.length}</p>
        </Card>
        <Card className="text-center">
          <FileCheck size={32} className="mx-auto text-green-400 mb-2" />
          <p className="text-slate-400 text-sm mb-2">RTI Templates</p>
          <p className="text-3xl font-bold text-white">{documents.filter(d => d.category === 'RTI').length}</p>
        </Card>
        <Card className="text-center">
          <Phone size={32} className="mx-auto text-purple-400 mb-2" />
          <p className="text-slate-400 text-sm mb-2">Contact Numbers</p>
          <p className="text-3xl font-bold text-white">24</p>
        </Card>
        <Card className="text-center">
          <MapPin size={32} className="mx-auto text-orange-400 mb-2" />
          <p className="text-slate-400 text-sm mb-2">Offices Listed</p>
          <p className="text-3xl font-bold text-white">150+</p>
        </Card>
      </div>
    </div>
  );
};

export default InformationLibrary;
