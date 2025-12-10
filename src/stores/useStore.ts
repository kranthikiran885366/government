import { create } from 'zustand';
import { 
  collection, 
  query, 
  onSnapshot, 
  orderBy, 
  addDoc, 
  updateDoc, 
  doc, 
  where,
  getDocs,
  Timestamp,
  serverTimestamp,
  increment
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { analyticsEngine } from '../lib/analytics';

interface State {
  leaders: any[];
  projects: any[];
  spending: any[];
  agriculturePrices: any[];
  issues: any[];
  feedback: any[];
  notifications: any[];
  savedSchemes: any[];
  analytics: {
    insights: any;
    loading: boolean;
  };
  loading: boolean;
  error: string | null;
  subscribeToUpdates: () => void;
  fetchLeaders: () => Promise<void>;
  fetchProjects: () => Promise<void>;
  fetchSpending: () => Promise<void>;
  fetchAgriculturePrices: () => Promise<void>;
  fetchIssues: () => Promise<void>;
  fetchFeedback: () => Promise<void>;
  fetchAnalytics: () => Promise<void>;
  addIssue: (issue: any) => Promise<void>;
  addFeedback: (feedback: any) => Promise<void>;
  updateIssueStatus: (issueId: string, status: string) => Promise<void>;
  voteFeedback: (feedbackId: string, voteType: 'up' | 'down') => Promise<void>;
  predictIssueResolution: (issue: any) => Promise<any>;
  generateReport: () => Promise<any>;
  exportToCSV: (data: any[], filename: string) => void;
  exportToPDF: (data: any[], filename: string) => void;
  predictAgriculturePrice: (commodity: string, days: number) => Promise<any>;
  addNotification: (notification: any) => void;
  removeNotification: (id: string) => void;
  saveScheme: (schemeId: number) => void;
  removeSavedScheme: (schemeId: number) => void;
  compareLaders: (leaderIds: string[]) => Promise<any>;
  uploadEvidence: (issueId: string, file: File) => Promise<string>;
  createPetition: (petition: any) => Promise<void>;
  generateHeatmap: () => Promise<any>;
}

export const useStore = create<State>((set, get) => ({
  leaders: [],
  projects: [],
  spending: [],
  agriculturePrices: [],
  issues: [],
  feedback: [],
  notifications: [],
  savedSchemes: [],
  analytics: {
    insights: null,
    loading: false
  },
  loading: false,
  error: null,

  subscribeToUpdates: () => {
    // Existing subscriptions...
    const unsubLeaders = onSnapshot(
      query(collection(db, 'leaders'), orderBy('createdAt', 'desc')),
      (snapshot) => {
        const leaders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        set({ leaders });
      },
      (error) => {
        console.error('Leaders subscription error:', error);
        set({ error: error.message });
      }
    );

    const unsubProjects = onSnapshot(
      query(collection(db, 'projects'), orderBy('createdAt', 'desc')),
      (snapshot) => {
        const projects = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        set({ projects });
      },
      (error) => {
        console.error('Projects subscription error:', error);
        set({ error: error.message });
      }
    );

    const unsubSpending = onSnapshot(
      query(collection(db, 'spending'), orderBy('date', 'desc')),
      (snapshot) => {
        const spending = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        set({ spending });
      },
      (error) => {
        console.error('Spending subscription error:', error);
        set({ error: error.message });
      }
    );

    const unsubAgriculturePrices = onSnapshot(
      query(collection(db, 'agriculture_prices'), orderBy('updatedAt', 'desc')),
      (snapshot) => {
        const agriculturePrices = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        set({ agriculturePrices });
      },
      (error) => {
        console.error('Agriculture prices subscription error:', error);
        set({ error: error.message });
      }
    );

    const unsubIssues = onSnapshot(
      query(collection(db, 'issues'), orderBy('createdAt', 'desc')),
      async (snapshot) => {
        const issues = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        const analyzedIssues = await analyticsEngine.analyzeIssuesSentiment(issues);
        set({ issues: analyzedIssues });
      },
      (error) => {
        console.error('Issues subscription error:', error);
        set({ error: error.message });
      }
    );

    const unsubFeedback = onSnapshot(
      query(collection(db, 'feedback'), orderBy('createdAt', 'desc')),
      (snapshot) => {
        const feedback = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        set({ feedback });
      },
      (error) => {
        console.error('Feedback subscription error:', error);
        set({ error: error.message });
      }
    );

    // Return cleanup function
    return () => {
      unsubLeaders();
      unsubProjects();
      unsubSpending();
      unsubAgriculturePrices();
      unsubIssues();
      unsubFeedback();
    };
  },

  fetchAnalytics: async () => {
    try {
      set(state => ({ analytics: { ...state.analytics, loading: true } }));
      const insights = await analyticsEngine.generateInsights();
      set(state => ({ 
        analytics: { 
          insights,
          loading: false
        }
      }));
    } catch (error: any) {
      console.error('Analytics generation error:', error);
      set(state => ({ 
        analytics: { 
          ...state.analytics,
          loading: false
        },
        error: error.message 
      }));
    }
  },

  predictIssueResolution: async (issue) => {
    try {
      return await analyticsEngine.predictIssueResolutionTime(issue);
    } catch (error: any) {
      console.error('Prediction error:', error);
      return null;
    }
  },

  generateReport: async () => {
    const state = get();
    const report = {
      timestamp: new Date().toISOString(),
      summary: {
        totalIssues: state.issues.length,
        resolvedIssues: state.issues.filter(i => i.status === 'resolved').length,
        totalProjects: state.projects.length,
        totalSpending: state.spending.reduce((sum, item) => sum + item.amount, 0),
      },
      analytics: state.analytics.insights,
      trends: {
        issues: await analyticsEngine.analyzeTrends(state.issues),
        spending: state.spending.slice(-30), // Last 30 days
        feedback: state.feedback.slice(-30),
      }
    };

    return report;
  },

  // Existing methods...
  fetchLeaders: async () => {
    try {
      set({ loading: true });
      const q = query(collection(db, 'leaders'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const leaders = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      set({ leaders, error: null });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },

  fetchProjects: async () => {
    try {
      set({ loading: true });
      const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const projects = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      set({ projects, error: null });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },

  fetchSpending: async () => {
    try {
      set({ loading: true });
      const q = query(collection(db, 'spending'), orderBy('date', 'desc'));
      const querySnapshot = await getDocs(q);
      const spending = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      set({ spending, error: null });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },

  fetchAgriculturePrices: async () => {
    try {
      set({ loading: true });
      const q = query(collection(db, 'agriculture_prices'), orderBy('updatedAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const agriculturePrices = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      set({ agriculturePrices, error: null });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },

  fetchIssues: async () => {
    try {
      set({ loading: true });
      const q = query(collection(db, 'issues'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const issues = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      set({ issues, error: null });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },

  fetchFeedback: async () => {
    try {
      set({ loading: true });
      const q = query(collection(db, 'feedback'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const feedback = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      set({ feedback, error: null });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },

  addIssue: async (issue) => {
    try {
      set({ loading: true });
      const prediction = await analyticsEngine.predictIssueResolutionTime(issue);
      await addDoc(collection(db, 'issues'), {
        ...issue,
        predictedResolutionDays: prediction?.estimatedDays,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        status: 'pending'
      });
      set({ error: null });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },

  addFeedback: async (feedback) => {
    try {
      set({ loading: true });
      await addDoc(collection(db, 'feedback'), {
        ...feedback,
        createdAt: serverTimestamp(),
        upvotes: 0,
        downvotes: 0
      });
      set({ error: null });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },

  updateIssueStatus: async (issueId, status) => {
    try {
      set({ loading: true });
      const issueRef = doc(db, 'issues', issueId);
      await updateDoc(issueRef, {
        status,
        updatedAt: serverTimestamp()
      });
      set({ error: null });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },

  voteFeedback: async (feedbackId, voteType) => {
    try {
      set({ loading: true });
      const feedbackRef = doc(db, 'feedback', feedbackId);
      await updateDoc(feedbackRef, {
        [voteType === 'up' ? 'upvotes' : 'downvotes']: increment(1)
      });
      set({ error: null });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },

  exportToCSV: (data, filename) => {
    try {
      const headers = data.length > 0 ? Object.keys(data[0]) : [];
      const csvContent = [
        headers.join(','),
        ...data.map(row => headers.map(header => JSON.stringify(row[header] || '')).join(','))
      ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${filename}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error: any) {
      set({ error: error.message });
    }
  },

  exportToPDF: (data, filename) => {
    try {
      let pdfContent = `${filename}\n\n`;
      data.forEach((item: any, index: number) => {
        pdfContent += `Entry ${index + 1}:\n`;
        Object.entries(item).forEach(([key, value]) => {
          pdfContent += `${key}: ${value}\n`;
        });
        pdfContent += '\n';
      });

      const blob = new Blob([pdfContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${filename}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error: any) {
      set({ error: error.message });
    }
  },

  predictAgriculturePrice: async (commodity, days) => {
    try {
      const prices = get().agriculturePrices.filter(p => p.commodity === commodity).slice(-30);
      if (prices.length < 3) return null;

      const values = prices.map(p => p.marketPrice || p.price);
      const avgChange = (values[values.length - 1] - values[0]) / values.length;
      const predictedPrice = values[values.length - 1] + (avgChange * days);

      return {
        commodity,
        currentPrice: values[values.length - 1],
        predictedPrice: Math.round(predictedPrice),
        daysAhead: days,
        trend: avgChange > 0 ? 'up' : 'down',
        confidence: 0.75
      };
    } catch (error: any) {
      console.error('Price prediction error:', error);
      return null;
    }
  },

  addNotification: (notification) => {
    set(state => ({
      notifications: [
        { id: Date.now().toString(), ...notification, timestamp: new Date() },
        ...state.notifications
      ]
    }));
  },

  removeNotification: (id) => {
    set(state => ({
      notifications: state.notifications.filter(n => n.id !== id)
    }));
  },

  saveScheme: (schemeId) => {
    set(state => {
      if (!state.savedSchemes.includes(schemeId)) {
        return { savedSchemes: [...state.savedSchemes, schemeId] };
      }
      return state;
    });
  },

  removeSavedScheme: (schemeId) => {
    set(state => ({
      savedSchemes: state.savedSchemes.filter(id => id !== schemeId)
    }));
  },

  compareLaders: async (leaderIds) => {
    try {
      const state = get();
      const comparison = leaderIds.map(id => {
        const leader = state.leaders.find(l => l.id === id);
        return {
          id,
          name: leader?.name,
          attendance: leader?.attendance,
          billsPassed: leader?.billsPassed,
          billsProposed: leader?.billsProposed,
          rating: leader?.rating,
          promisesKept: leader?.promisesKept,
          promisesBroken: leader?.promisesBroken
        };
      });
      return comparison;
    } catch (error: any) {
      console.error('Comparison error:', error);
      return null;
    }
  },

  uploadEvidence: async (issueId, file) => {
    try {
      set({ loading: true });
      const formData = new FormData();
      formData.append('file', file);
      formData.append('issueId', issueId);

      const url = URL.createObjectURL(file);
      return url;
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  createPetition: async (petition) => {
    try {
      set({ loading: true });
      await addDoc(collection(db, 'petitions'), {
        ...petition,
        createdAt: serverTimestamp(),
        signatures: 0,
        status: 'active'
      });
      set({ error: null });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },

  generateHeatmap: async () => {
    try {
      const state = get();
      const heatmapData = state.issues.reduce((acc: any, issue: any) => {
        const district = issue.district || 'Unknown';
        if (!acc[district]) {
          acc[district] = { count: 0, severity: 0 };
        }
        acc[district].count += 1;
        acc[district].severity += issue.severity === 'high' ? 3 : issue.severity === 'medium' ? 2 : 1;
        return acc;
      }, {});

      return heatmapData;
    } catch (error: any) {
      console.error('Heatmap generation error:', error);
      return null;
    }
  }
}));
