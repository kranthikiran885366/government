import React, { useState } from 'react';
import { useLocation, Link, Outlet } from 'react-router-dom';
import {
  BarChart3,
  Users,
  Sprout,
  AlertTriangle,
  FileText,
  MessageSquareText,
  Menu,
  X,
  Home,
  Zap,
  TrendingUp,
  Map,
  Settings,
  Library,
  Globe,
} from 'lucide-react';
import Logo from './Logo';
import UserDropdown from './UserDropdown';

const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <Home size={18} /> },
    { path: '/spending', label: 'Spending', icon: <BarChart3 size={18} /> },
    { path: '/leaders', label: 'Leaders', icon: <Users size={18} /> },
    { path: '/agriculture', label: 'Agriculture', icon: <Sprout size={18} /> },
    { path: '/report', label: 'Report', icon: <AlertTriangle size={18} /> },
    { path: '/schemes', label: 'Schemes', icon: <FileText size={18} /> },
    { path: '/community', label: 'Community', icon: <MessageSquareText size={18} /> },
    { path: '/analytics', label: 'Analytics', icon: <TrendingUp size={18} /> },
    { path: '/maps', label: 'Maps', icon: <Map size={18} /> },
    { path: '/library', label: 'Library', icon: <Library size={18} /> },
    { path: '/admin', label: 'Admin', icon: <Settings size={18} /> },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Animated Background Gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/5 to-pink-600/10 pointer-events-none" />

      {/* Modern Top Navigation Bar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/70 border-b border-white/5 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all transform group-hover:scale-110">
                <Zap size={24} className="text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                GovWatch
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              ))}
            </div>

            {/* User Dropdown */}
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block">
                <UserDropdown />
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMobileMenu}
                className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors text-slate-300 hover:text-white"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-white/5">
              <div className="space-y-2 pt-4">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                      isActive(item.path)
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                        : 'text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {item.icon}
                    <span className="font-medium">{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content with Padding */}
      <main className="relative z-10 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Outlet />
        </div>
      </main>

      {/* Decorative Floating Elements */}
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10" />
      <div className="fixed top-1/2 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -z-10" />
    </div>
  );
};

export default Layout;
