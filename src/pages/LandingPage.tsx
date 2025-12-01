import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Users,
  Sprout,
  AlertTriangle,
  FileText,
  MessageSquareText,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Eye,
  Lock,
  Zap,
  Globe,
  Shield,
  BarChart,
  MapPin,
  Award,
  ChevronRight,
  Star,
  Menu,
  X,
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

interface Testimonial {
  name: string;
  role: string;
  content: string;
  image: string;
  rating: number;
}

interface Stat {
  value: string;
  label: string;
  icon: React.ReactNode;
}

const LandingPage: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features: Feature[] = [
    {
      title: 'Real-Time Spending Tracker',
      description: 'Monitor government expenditure in real-time with detailed breakdowns by department and category. Track budget utilization and spending trends with advanced analytics.',
      icon: <BarChart3 size={24} />,
      color: 'bg-blue-600',
    },
    {
      title: 'Leader Performance Analytics',
      description: 'Evaluate elected officials with comprehensive metrics including attendance rates, bills proposed, promise fulfillment, and public sentiment analysis.',
      icon: <Award size={24} />,
      color: 'bg-indigo-600',
    },
    {
      title: 'Agricultural Price Intelligence',
      description: 'Compare government MSP with market prices for crops. Get price forecasts, historical trends, and alerts for price movements.',
      icon: <Sprout size={24} />,
      color: 'bg-emerald-600',
    },
    {
      title: 'Anonymous Issue Reporting',
      description: 'Report corruption and accountability issues securely and anonymously. Track report status and see resolutions with predictive timeline estimates.',
      icon: <AlertTriangle size={24} />,
      color: 'bg-orange-600',
    },
    {
      title: 'Government Scheme Database',
      description: 'Comprehensive database of government schemes with detailed eligibility criteria, benefits, and application procedures. Advanced search and filtering.',
      icon: <FileText size={24} />,
      color: 'bg-purple-600',
    },
    {
      title: 'Community Feedback Platform',
      description: 'Engage in public discussions, share feedback, and vote on community priorities. See trending topics and citizen engagement metrics.',
      icon: <MessageSquareText size={24} />,
      color: 'bg-rose-600',
    },
  ];

  const stats: Stat[] = [
    {
      value: '₹2.84T',
      label: 'Government Budget Tracked',
      icon: <TrendingUp size={24} />,
    },
    {
      value: '187+',
      label: 'Active Government Schemes',
      icon: <FileText size={24} />,
    },
    {
      value: '1M+',
      label: 'Citizens Engaged',
      icon: <Users size={24} />,
    },
    {
      value: '98%',
      label: 'Data Accuracy Rate',
      icon: <CheckCircle2 size={24} />,
    },
  ];

  const testimonials: Testimonial[] = [
    {
      name: 'Ramesh Kumar',
      role: 'Farmer, Maharashtra',
      content: 'GovWatch helps me make informed decisions about when to sell my crops. The price forecasting has increased my profits significantly.',
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Social Worker, Delhi',
      content: 'The scheme database is incredibly comprehensive. It helped us identify and register beneficiaries for 5 different government schemes.',
      image: 'https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
    },
    {
      name: 'Vikram Singh',
      role: 'Citizen Activist, Rajasthan',
      content: 'Finally a platform where citizens can track government spending and hold leaders accountable. The transparency this brings is invaluable.',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
    },
    {
      name: 'Anjali Patel',
      role: 'Journalist, Gujarat',
      content: 'GovWatch provides verified data that helps us report on government accountability with confidence and accuracy.',
      image: 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
    },
  ];

  const faqs = [
    {
      question: 'Is GovWatch completely free to use?',
      answer: 'Yes, GovWatch is completely free. We believe government transparency should be accessible to all citizens.',
    },
    {
      question: 'How often is the data updated?',
      answer: 'Government spending data is updated daily. Agricultural prices are updated every 6 hours. Leader performance metrics are updated weekly.',
    },
    {
      question: 'Can I report issues anonymously?',
      answer: 'Yes, all reports can be submitted anonymously. Your privacy is protected with end-to-end encryption.',
    },
    {
      question: 'Can I export the data?',
      answer: 'Yes, you can export data in multiple formats (CSV, PDF, Excel) for further analysis.',
    },
    {
      question: 'How is the data verified?',
      answer: 'All data is sourced from official government databases and verified through multiple sources for accuracy.',
    },
    {
      question: 'Is there a mobile app?',
      answer: 'Currently available as a web app. Mobile apps for iOS and Android are coming soon.',
    },
  ];

  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Eye size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">GovWatch</span>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-slate-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-slate-600 hover:text-slate-900 transition">
              Features
            </a>
            <a href="#how-it-works" className="text-slate-600 hover:text-slate-900 transition">
              How It Works
            </a>
            <a href="#testimonials" className="text-slate-600 hover:text-slate-900 transition">
              Testimonials
            </a>
            <a href="#faq" className="text-slate-600 hover:text-slate-900 transition">
              FAQ
            </a>
            <Link to="/dashboard">
              <Button variant="primary" size="md">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile navigation */}
          {mobileMenuOpen && (
            <div className="absolute top-16 left-0 right-0 bg-white border-b border-slate-200 md:hidden">
              <div className="px-4 py-4 space-y-4">
                <a href="#features" className="block text-slate-600 hover:text-slate-900 transition">
                  Features
                </a>
                <a href="#how-it-works" className="block text-slate-600 hover:text-slate-900 transition">
                  How It Works
                </a>
                <a href="#testimonials" className="block text-slate-600 hover:text-slate-900 transition">
                  Testimonials
                </a>
                <a href="#faq" className="block text-slate-600 hover:text-slate-900 transition">
                  FAQ
                </a>
                <Link to="/dashboard">
                  <Button variant="primary" size="md" className="w-full">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-10 w-72 h-72 bg-blue-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-10 w-72 h-72 bg-purple-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-6">
              <span className="inline-flex items-center rounded-full bg-blue-500/10 border border-blue-400/50 px-4 py-2 text-sm text-blue-200 font-medium">
                <Zap size={16} className="mr-2" />
                Government Transparency & Accountability Platform
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
              Hold Your Government Accountable
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Track government spending, monitor leader performance, access government schemes, and report corruption anonymously. All in one transparent platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard">
                <Button variant="primary" size="lg" icon={<ArrowRight size={20} />}>
                  Explore Dashboard
                </Button>
              </Link>
              <button className="px-8 py-3 rounded-lg border border-slate-400 text-white hover:bg-slate-700 transition duration-200 flex items-center justify-center gap-2">
                <Play size={20} />
                Watch Demo
              </button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 sm:gap-8">
              {stats.slice(0, 3).map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-blue-400 mb-2">{stat.icon}</div>
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Powerful Features for Citizens</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Comprehensive tools to track government activities, monitor leaders, and engage with your community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px]">
                <div className="flex items-start">
                  <div className={`p-3 rounded-lg ${feature.color} text-white mr-4 flex-shrink-0`}>
                    {feature.icon}
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-semibold text-slate-900 text-lg mb-2">{feature.title}</h3>
                    <p className="text-slate-600 text-sm">{feature.description}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center text-blue-600 text-sm font-medium cursor-pointer hover:text-blue-700">
                  Learn more
                  <ChevronRight size={16} className="ml-1" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg border border-slate-200">
                <div className="flex justify-center mb-4 text-blue-600">{stat.icon}</div>
                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-slate-600 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Simple steps to start monitoring government transparency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                title: 'Create Account',
                description: 'Sign up for free in seconds with your email address',
                icon: <Users size={24} />,
              },
              {
                step: 2,
                title: 'Explore Data',
                description: 'Browse government spending, schemes, and leader performance',
                icon: <Eye size={24} />,
              },
              {
                step: 3,
                title: 'Report Issues',
                description: 'Report corruption and accountability issues anonymously',
                icon: <AlertTriangle size={24} />,
              },
              {
                step: 4,
                title: 'Engage Community',
                description: 'Share feedback and participate in public discussions',
                icon: <MessageSquareText size={24} />,
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mb-4 font-bold text-xl shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-slate-900 text-lg mb-2 text-center">{item.title}</h3>
                  <p className="text-slate-600 text-sm text-center">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 -right-4 text-slate-300">
                    <ChevronRight size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Highlight */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Advanced Analytics & Insights</h2>
              <ul className="space-y-4">
                {[
                  { icon: <TrendingUp size={20} />, text: 'Real-time spending trends and forecasts' },
                  { icon: <BarChart size={20} />, text: 'Comprehensive performance metrics' },
                  { icon: <Lock size={20} />, text: 'Secure and anonymous reporting' },
                  { icon: <Globe size={20} />, text: 'Verified data from official sources' },
                  { icon: <Zap size={20} />, text: 'Price predictions for agricultural products' },
                  { icon: <Shield size={20} />, text: 'AI-powered sentiment analysis' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                      {item.icon}
                    </div>
                    <span className="text-slate-700">{item.text}</span>
                  </div>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-8 border border-blue-200">
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
                  <p className="text-sm text-slate-600 mb-2">Monthly Spending Overview</p>
                  <div className="h-32 bg-gradient-to-r from-blue-100 to-blue-50 rounded flex items-end justify-between px-2 py-4">
                    {[45, 52, 48, 65, 78, 72, 85].map((height, i) => (
                      <div
                        key={i}
                        className="w-3 bg-blue-500 rounded-t"
                        style={{ height: `${height}%` }}
                      ></div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 text-center">
                    <p className="text-xs text-slate-600">Total Budget</p>
                    <p className="text-lg font-bold text-slate-900">₹2.84T</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 text-center">
                    <p className="text-xs text-slate-600">Spent</p>
                    <p className="text-lg font-bold text-slate-900">₹1.76T</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Trusted by Citizens Across India</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Real stories from people using GovWatch to hold government accountable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="transition-all duration-300 hover:shadow-lg">
                <div className="flex flex-col h-full">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <p className="text-slate-700 mb-6 flex-grow italic">"{testimonial.content}"</p>

                  <div className="flex items-center">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-3"
                    />
                    <div>
                      <p className="font-semibold text-slate-900">{testimonial.name}</p>
                      <p className="text-sm text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-slate-600">
              Have questions? We have answers
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card
                key={index}
                className="transition-all duration-300 cursor-pointer"
                onClick={() =>
                  setExpandedFaq(expandedFaq === index ? null : index)
                }
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-900">{faq.question}</h3>
                  <ChevronRight
                    size={20}
                    className={`text-slate-400 transition-transform duration-300 ${
                      expandedFaq === index ? 'rotate-90' : ''
                    }`}
                  />
                </div>

                {expandedFaq === index && (
                  <p className="text-slate-600 mt-4 pt-4 border-t border-slate-200">
                    {faq.answer}
                  </p>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Hold Your Government Accountable?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of citizens using GovWatch to promote government transparency
          </p>
          <Link to="/dashboard">
            <Button
              variant="primary"
              size="lg"
              className="bg-white text-blue-600 hover:bg-slate-100"
              icon={<ArrowRight size={20} />}
            >
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Eye size={20} className="text-white" />
                </div>
                <span className="text-lg font-bold text-white">GovWatch</span>
              </div>
              <p className="text-sm">
                Promoting government transparency and citizen accountability
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition">Cookie Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="mailto:info@govwatch.in" className="hover:text-white transition">info@govwatch.in</a></li>
                <li><a href="tel:+918800000000" className="hover:text-white transition">+91 88000 00000</a></li>
                <li><a href="#" className="hover:text-white transition">Support</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
            <p className="text-center text-sm">
              © 2024 GovWatch. All rights reserved. Promoting transparency and accountability in government.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

function Play({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className="text-white"
    >
      <polygon points="5 3 19 12 5 21 5 3"></polygon>
    </svg>
  );
}

export default LandingPage;
