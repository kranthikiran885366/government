import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ErrorBoundary from './components/ErrorBoundary';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import GovernmentSpending from './pages/GovernmentSpending';
import LeaderPerformance from './pages/LeaderPerformance';
import AgriculturePrices from './pages/AgriculturePrices';
import ReportIssues from './pages/ReportIssues';
import SchemeDetails from './pages/SchemeDetails';
import CommunityFeedback from './pages/CommunityFeedback';
import Analytics from './pages/Analytics';
import Maps from './pages/Maps';
import InformationLibrary from './pages/InformationLibrary';
import AdminPanel from './pages/AdminPanel';
import { useStore } from './stores/useStore';
import './styles/animations.css';

function App() {
  const { subscribeToUpdates, fetchLeaders, fetchProjects, fetchSpending,
    fetchAgriculturePrices, fetchIssues, fetchFeedback } = useStore();

  useEffect(() => {
    // Subscribe to real-time updates
    subscribeToUpdates();

    // Initial data fetch
    fetchLeaders();
    fetchProjects();
    fetchSpending();
    fetchAgriculturePrices();
    fetchIssues();
    fetchFeedback();
  }, []);

  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/spending" element={<GovernmentSpending />} />
            <Route path="/leaders" element={<LeaderPerformance />} />
            <Route path="/agriculture" element={<AgriculturePrices />} />
            <Route path="/report" element={<ReportIssues />} />
            <Route path="/schemes" element={<SchemeDetails />} />
            <Route path="/community" element={<CommunityFeedback />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/maps" element={<Maps />} />
            <Route path="/library" element={<InformationLibrary />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Route>
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
