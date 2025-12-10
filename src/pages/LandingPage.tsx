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
  Menu,
  X,
  Star,
  Play,
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const LandingPage: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      title: 'Real-Time Spending Tracker',
      description: 'Monitor government expenditure with advanced analytics and budget forecasts.',
      icon: <BarChart3 size={28} />,
      gradient: 'from-blue-500 to-cyan-500',
      color: 'bg-blue-500/20',
    },
    {
      title: 'Leader Performance Analytics',
      description: 'Track elected officials with comprehensive performance metrics and trends.',
      icon: <Users size={28} />,
      gradient: 'from-purple-500 to-pink-500',
      color: 'bg-purple-500/20',
    },
    {
      title: 'Agricultural Price Intelligence',
      description: 'Real-time crop prices with AI-powered forecasts and market analysis.',
      icon: <Sprout size={28} />,
      gradient: 'from-emerald-500 to-teal-500',
      color: 'bg-emerald-500/20',
    },
    {
      title: 'Anonymous Issue Reporting',
      description: 'Report corruption securely with encrypted submissions and status tracking.',
      icon: <AlertTriangle size={28} />,
      gradient: 'from-orange-500 to-red-500',
      color: 'bg-orange-500/20',
    },
    {
      title: 'Government Schemes Database',
      description: 'Access comprehensive information on 187+ schemes with eligibility checks.',
      icon: <FileText size={28} />,
      gradient: 'from-indigo-500 to-blue-500',
      color: 'bg-indigo-500/20',
    },
    {
      title: 'Community Engagement Platform',
      description: 'Vote on issues, share feedback, and participate in civic discussions.',
      icon: <MessageSquareText size={28} />,
      gradient: 'from-rose-500 to-pink-500',
      color: 'bg-rose-500/20',
    },
  ];

  const stats = [
    { value: '₹2.84T', label: 'Government Budget Tracked', icon: <TrendingUp size={20} /> },
    { value: '187+', label: 'Active Government Schemes', icon: <FileText size={20} /> },
    { value: '1M+', label: 'Citizens Engaged', icon: <Users size={20} /> },
    { value: '98%', label: 'Data Accuracy Rate', icon: <CheckCircle2 size={20} /> },
  ];

  const testimonials = [
    {
      name: 'Ramesh Kumar',
      role: 'Farmer, Maharashtra',
      content: 'GovWatch helped me make better decisions about when to sell my crops.',
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Social Worker, Delhi',
      content: 'The scheme database identified 5 programs our beneficiaries qualify for.',
      image: 'https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
    },
    {
      name: 'Vikram Singh',
      role: 'Citizen Activist, Rajasthan',
      content: 'Finally a platform where citizens can hold government accountable transparently.',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-white/5">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all transform group-hover:scale-110">
              <Eye size={24} className="text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              GovWatch
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {['Features', 'How It Works', 'Testimonials', 'FAQ'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-slate-300 hover:text-white transition-colors font-medium"
              >
                {item}
              </a>
            ))}
            <Link to="/dashboard">
              <Button variant="primary" size="md" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-xl border-t border-white/5 px-4 py-4 space-y-4">
            {['Features', 'How It Works', 'Testimonials', 'FAQ'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="block text-slate-300 hover:text-white font-medium"
              >
                {item}
              </a>
            ))}
            <Link to="/dashboard">
              <Button variant="primary" size="md" className="w-full">
                Get Started
              </Button>
            </Link>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center space-y-8">
          <div className="inline-block">
            <span className="inline-flex items-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 text-sm text-blue-200 font-medium hover:bg-white/20 transition-all cursor-pointer">
              <Zap size={16} className="mr-2" />
              Government Transparency & Accountability
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-black bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent leading-tight">
            Hold Your Government Accountable
          </h1>

          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Track spending, monitor leaders, access schemes, and report corruption. All in one transparent platform powered by real government data.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/dashboard">
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight size={20} />}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-2xl transition-all"
              >
                Explore Dashboard
              </Button>
            </Link>
            <button className="px-8 py-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white flex items-center justify-center gap-2 transition-all backdrop-blur-sm group">
              <Play size={20} className="group-hover:scale-110 transition-transform" />
              Watch Demo
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all hover:bg-white/10"
              >
                <div className="text-blue-300 mb-2">{stat.icon}</div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Comprehensive tools to track, monitor, and engage with government
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all hover:bg-white/10 cursor-pointer"
            >
              <div
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-white`}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-300 mb-6">{feature.description}</p>
              <div className="flex items-center text-blue-400 font-medium group-hover:translate-x-2 transition-transform">
                Learn more <ArrowRight size={16} className="ml-2" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Simple Steps to Get Started
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            { step: 1, title: 'Create Account', desc: 'Sign up in seconds' },
            { step: 2, title: 'Explore Data', desc: 'Browse government info' },
            { step: 3, title: 'Take Action', desc: 'Report or vote' },
            { step: 4, title: 'Make Impact', desc: 'Drive transparency' },
          ].map((item, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg mb-6 relative z-10">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-white text-center mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-center text-sm">{item.desc}</p>
              </div>
              {index < 3 && (
                <div className="hidden md:block absolute top-8 -right-4 text-white/20">
                  <ArrowRight size={28} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Trusted by Thousands
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all hover:bg-white/10"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-300 mb-6 italic">"{testimonial.content}"</p>
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-sm text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 p-12 md:p-20 overflow-hidden group">
          <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-all rounded-3xl" />
          <div className="relative z-10 text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-black text-white">
              Ready to Make a Difference?
            </h2>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              Join thousands of citizens promoting government transparency and accountability
            </p>
            <Link to="/dashboard">
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight size={20} />}
                className="bg-white text-blue-600 hover:bg-slate-100 font-bold shadow-lg hover:shadow-2xl"
              >
                Get Started Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 mt-20 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Eye size={20} className="text-white" />
                </div>
                <span className="font-bold text-white">GovWatch</span>
              </div>
              <p className="text-slate-400 text-sm">
                Promoting government transparency and citizen accountability
              </p>
            </div>
            {[
              { title: 'Platform', links: ['Dashboard', 'Features', 'Pricing'] },
              { title: 'Legal', links: ['Privacy', 'Terms', 'Cookie Policy'] },
              { title: 'Support', links: ['Help', 'Contact', 'Status'] },
            ].map((col, idx) => (
              <div key={idx}>
                <h4 className="font-bold text-white mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/5 pt-8 text-center text-slate-400 text-sm">
            © 2024 GovWatch. Promoting transparency in governance.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
