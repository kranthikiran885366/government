import React, { useState } from 'react';
import {
  MessageSquareText,
  ThumbsUp,
  ThumbsDown,
  Send,
  Users,
  TrendingUp,
  Clock,
  Filter,
  Award,
  Share2,
  BookmarkIcon,
  BarChart3,
  Heart,
  Eye,
  MessageCircle,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SearchBar from '../components/ui/SearchBar';
import Tabs from '../components/ui/Tabs';
import { useStore } from '../stores/useStore';
import toast from 'react-hot-toast';
import ChartCard from '../components/ui/ChartCard';
import LineChart from '../components/charts/LineChart';

interface Feedback {
  id: number;
  user: {
    name: string;
    avatar: string;
    location: string;
    reputation: number;
  };
  content: string;
  topic: string;
  votes: {
    upvotes: number;
    downvotes: number;
  };
  timestamp: string;
  comments: number;
  views: number;
  userVote?: 'up' | 'down' | null;
  verified?: boolean;
  impact?: 'high' | 'medium' | 'low';
}

const CommunityFeedback: React.FC = () => {
  const [activeTopic, setActiveTopic] = useState('all');
  const [sortBy, setSortBy] = useState<'trending' | 'recent' | 'most-voted' | 'most-viewed'>('trending');
  const [comments, setComments] = useState<Record<number, boolean>>({});
  const [votedPosts, setVotedPosts] = useState<Record<number, 'up' | 'down' | null>>({});
  const [bookmarkedPosts, setBookmarkedPosts] = useState<Record<number, boolean>>({});
  const [feedbackText, setFeedbackText] = useState('');
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
  const { addFeedback } = useStore();

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!feedbackText.trim()) {
      toast.error('Please write some feedback before submitting');
      return;
    }

    setIsSubmittingFeedback(true);
    try {
      await addFeedback({
        content: feedbackText,
        topic: activeTopic,
        user: {
          name: 'You',
          location: 'India',
          avatar: 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=400',
        },
        votes: {
          upvotes: 0,
          downvotes: 0,
        },
      });

      toast.success('Thank you for your feedback!');
      setFeedbackText('');
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit feedback');
    } finally {
      setIsSubmittingFeedback(false);
    }
  };

  const toggleComment = (id: number) => {
    setComments((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleVote = (id: number, type: 'up' | 'down') => {
    setVotedPosts((prev) => {
      if (prev[id] === type) {
        return {
          ...prev,
          [id]: null,
        };
      }
      return {
        ...prev,
        [id]: type,
      };
    });
  };

  const toggleBookmark = (id: number) => {
    setBookmarkedPosts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const feedbacks: Feedback[] = [
    {
      id: 1,
      user: {
        name: 'Rahul Singh',
        avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        location: 'Delhi',
        reputation: 245,
      },
      content:
        'The new highway project is taking too long to complete. It\'s been over a year since the announced deadline and there\'s still significant work to be done. This is causing daily traffic issues for commuters.',
      topic: 'infrastructure',
      votes: {
        upvotes: 245,
        downvotes: 12,
      },
      timestamp: '2 hours ago',
      comments: 42,
      views: 1243,
      verified: true,
      impact: 'high',
    },
    {
      id: 2,
      user: {
        name: 'Priya Sharma',
        avatar: 'https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        location: 'Mumbai',
        reputation: 412,
      },
      content:
        'The PM-KISAN scheme has been very helpful for small farmers like me. The direct benefit transfer ensures that the money reaches us without any middlemen. However, there\'s a need for increasing the amount considering the rising costs of farming inputs.',
      topic: 'schemes',
      votes: {
        upvotes: 378,
        downvotes: 8,
      },
      timestamp: '5 hours ago',
      comments: 67,
      views: 2341,
      verified: true,
      impact: 'high',
    },
    {
      id: 3,
      user: {
        name: 'Vikram Reddy',
        avatar: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        location: 'Bangalore',
        reputation: 156,
      },
      content:
        'I\'ve noticed that the local MLA has not visited our constituency since the elections 8 months ago. There are several pending issues regarding water supply and road maintenance that need urgent attention.',
      topic: 'representatives',
      votes: {
        upvotes: 162,
        downvotes: 18,
      },
      timestamp: '1 day ago',
      comments: 45,
      views: 892,
      verified: false,
      impact: 'medium',
    },
    {
      id: 4,
      user: {
        name: 'Amita Patel',
        avatar: 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        location: 'Ahmedabad',
        reputation: 523,
      },
      content:
        'The new online portal for applying to government schemes is much improved and user-friendly. I was able to complete my application in just 10 minutes, compared to the hours it took earlier. Great job by the IT department.',
      topic: 'digital-governance',
      votes: {
        upvotes: 492,
        downvotes: 5,
      },
      timestamp: '2 days ago',
      comments: 38,
      views: 3124,
      verified: true,
      impact: 'high',
    },
  ];

  const topics = [
    { id: 'all', label: 'All Topics' },
    { id: 'infrastructure', label: 'Infrastructure' },
    { id: 'schemes', label: 'Government Schemes' },
    { id: 'representatives', label: 'Representatives' },
    { id: 'digital-governance', label: 'Digital Governance' },
    { id: 'agriculture', label: 'Agriculture' },
    { id: 'healthcare', label: 'Healthcare' },
  ];

  let filteredFeedbacks = activeTopic === 'all'
    ? feedbacks
    : feedbacks.filter((feedback) => feedback.topic === activeTopic);

  // Sort by selected option
  filteredFeedbacks = [...filteredFeedbacks].sort((a, b) => {
    if (sortBy === 'trending') {
      const scoreA = a.votes.upvotes - a.votes.downvotes;
      const scoreB = b.votes.upvotes - b.votes.downvotes;
      return scoreB - scoreA;
    } else if (sortBy === 'most-voted') {
      return (b.votes.upvotes + b.votes.downvotes) - (a.votes.upvotes + a.votes.downvotes);
    } else if (sortBy === 'most-viewed') {
      return b.views - a.views;
    }
    return 0; // recent is default order
  });

  const engagementStats = [
    {
      label: 'Total Discussions',
      value: '2,847',
      change: 14.2,
      icon: <MessageSquareText size={20} />,
      color: 'bg-blue-50',
    },
    {
      label: 'Active Participants',
      value: '12.4K',
      change: 8.5,
      icon: <Users size={20} />,
      color: 'bg-purple-50',
    },
    {
      label: 'Community Votes',
      value: '84.2K',
      change: 21.3,
      icon: <ThumbsUp size={20} />,
      color: 'bg-green-50',
    },
    {
      label: 'Avg. Engagement',
      value: '45%',
      change: 5.8,
      icon: <Activity size={20} />,
      color: 'bg-orange-50',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Community Feedback Platform</h1>
          <p className="text-slate-600 mt-1">
            Share thoughts, vote on issues, and see what citizens are discussing
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <SearchBar
            placeholder="Search discussions..."
            className="w-full sm:w-64"
          />
          <Button variant="outline" size="md" icon={<Filter size={18} />}>
            Filter
          </Button>
        </div>
      </div>

      {/* Engagement Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {engagementStats.map((stat, index) => (
          <div key={index} className={`${stat.color} p-4 rounded-lg border border-slate-200`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-slate-600 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900 mt-2">{stat.value}</p>
                <p className={`text-xs font-medium mt-2 ${stat.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change >= 0 ? '+' : ''}{stat.change}% this month
                </p>
              </div>
              <div className="text-slate-400">{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Topic Filter */}
      <div className="flex overflow-x-auto py-2 -mx-4 px-4 scrollbar-hide">
        <div className="flex space-x-2">
          {topics.map((topic) => (
            <button
              key={topic.id}
              className={`px-4 py-2 text-sm rounded-full whitespace-nowrap transition-colors ${
                activeTopic === topic.id
                  ? 'bg-purple-100 text-purple-800 font-medium'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              onClick={() => setActiveTopic(topic.id)}
            >
              {topic.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Submit Feedback Card */}
          <Card>
            <div className="p-4">
              <form onSubmit={handleSubmitFeedback}>
                <textarea
                  className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Share your feedback or concerns..."
                  rows={3}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                ></textarea>
                <div className="mt-3 flex justify-between items-center">
                  <div className="text-sm text-slate-500">
                    Share your ideas, suggestions, or concerns with the community
                  </div>
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    icon={<Send size={16} />}
                    isLoading={isSubmittingFeedback}
                  >
                    Submit
                  </Button>
                </div>
              </form>
            </div>
          </Card>

          {/* Sorting Options */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {['trending', 'recent', 'most-voted', 'most-viewed'].map((option) => (
              <button
                key={option}
                onClick={() => setSortBy(option as any)}
                className={`px-3 py-1.5 text-sm rounded-full whitespace-nowrap transition-colors ${
                  sortBy === option
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {option.charAt(0).toUpperCase() + option.slice(1).replace('-', ' ')}
              </button>
            ))}
          </div>

          {/* Feedback Posts */}
          {filteredFeedbacks.map((feedback) => {
            const userVote = votedPosts[feedback.id];
            const isBookmarked = bookmarkedPosts[feedback.id];

            return (
              <Card key={feedback.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start flex-grow">
                      <img
                        src={feedback.user.avatar}
                        alt={feedback.user.name}
                        className="w-10 h-10 rounded-full object-cover mr-3 flex-shrink-0"
                      />
                      <div className="flex-grow">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-slate-900">{feedback.user.name}</h3>
                          {feedback.verified && (
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                              <CheckCircle2 size={12} />
                              Verified
                            </span>
                          )}
                          {feedback.reputation > 400 && (
                            <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                              <Award size={12} />
                              Expert
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                          <span>{feedback.user.location}</span>
                          <span>•</span>
                          <span>{feedback.timestamp}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Eye size={12} />
                            {feedback.views} views
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        feedback.impact === 'high'
                          ? 'bg-red-100 text-red-700'
                          : feedback.impact === 'medium'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {feedback.impact?.toUpperCase()} Impact
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-slate-800 leading-relaxed">{feedback.content}</p>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                        {topics.find((t) => t.id === feedback.topic)?.label || feedback.topic}
                      </span>
                    </div>
                  </div>

                  {/* Engagement Buttons */}
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-4">
                      <button
                        className={`flex items-center gap-1 text-sm transition-colors ${
                          userVote === 'up'
                            ? 'text-green-600'
                            : 'text-slate-500 hover:text-green-600'
                        }`}
                        onClick={() => handleVote(feedback.id, 'up')}
                      >
                        <ThumbsUp size={16} />
                        <span className="font-medium">
                          {feedback.votes.upvotes + (userVote === 'up' ? 1 : 0)}
                        </span>
                      </button>

                      <button
                        className={`flex items-center gap-1 text-sm transition-colors ${
                          userVote === 'down'
                            ? 'text-red-600'
                            : 'text-slate-500 hover:text-red-600'
                        }`}
                        onClick={() => handleVote(feedback.id, 'down')}
                      >
                        <ThumbsDown size={16} />
                        <span className="font-medium">
                          {feedback.votes.downvotes + (userVote === 'down' ? 1 : 0)}
                        </span>
                      </button>

                      <button
                        className="flex items-center gap-1 text-sm text-slate-500 hover:text-purple-600 transition-colors"
                        onClick={() => toggleComment(feedback.id)}
                      >
                        <MessageCircle size={16} />
                        <span>{feedback.comments}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        className={`text-sm transition-colors ${
                          isBookmarked
                            ? 'text-blue-600'
                            : 'text-slate-500 hover:text-blue-600'
                        }`}
                        onClick={() => toggleBookmark(feedback.id)}
                      >
                        <BookmarkIcon size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
                      </button>
                      <button className="text-sm text-slate-500 hover:text-slate-700">
                        <Share2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}

          <div className="flex justify-center">
            <Button variant="outline">Load More Discussions</Button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Community Insights */}
          <ChartCard title="Engagement Trends" icon={<TrendingUp size={20} />}>
            <LineChart
              label="Weekly Discussions"
              labels={['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6']}
              data={[142, 158, 175, 192, 218, 247]}
              borderColor="rgb(168, 85, 247)"
              backgroundColor="rgba(168, 85, 247, 0.1)"
            />
          </ChartCard>

          <Card title="Community Guidelines">
            <div className="space-y-3 text-sm">
              <p className="text-slate-600">
                Our community thrives on respectful and constructive feedback.
              </p>
              <ul className="space-y-2">
                {[
                  'Be respectful and considerate',
                  'Focus on facts and evidence',
                  'Avoid personal attacks',
                  'Stay on topic',
                  'Report inappropriate content',
                ].map((guideline, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    <span className="text-slate-600">{guideline}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card title="Trending Topics">
            <div className="space-y-3">
              {[
                { topic: 'Road Infrastructure', posts: 245, color: 'bg-blue-100 text-blue-700' },
                { topic: 'Farming Subsidies', posts: 189, color: 'bg-green-100 text-green-700' },
                { topic: 'Digital Services', posts: 156, color: 'bg-purple-100 text-purple-700' },
              ].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="block p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-slate-900">{item.topic}</h4>
                    <span className={`text-xs ${item.color} px-2 py-1 rounded-full`}>
                      {item.posts} posts
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </Card>

          <Card title="Start a Petition">
            <p className="text-sm text-slate-600 mb-4">
              Have an issue that needs collective action? Start a petition to gather support.
            </p>
            <Button variant="outline" className="w-full">
              Create Petition
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

function Activity({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
    </svg>
  );
}

function CheckCircle2({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  );
}

export default CommunityFeedback;
