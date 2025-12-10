# 🏛️ GovWatch - Government Transparency & Accountability Platform

> A comprehensive web application for government transparency, citizen engagement, and accountability tracking.

![GovWatch Logo](https://img.shields.io/badge/GovWatch-v1.0-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwindcss&logoColor=white)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Core Pages](#core-pages)
- [Technology Stack](#technology-stack)
- [Configuration](#configuration)
- [Development](#development)
- [Deployment](#deployment)
- [API Integration](#api-integration)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

GovWatch is a citizen-centric platform that brings transparency to government operations. Citizens can:

- 📊 **Track Government Spending** - Real-time budget allocation and spending trends
- 👥 **Monitor Leaders** - Performance metrics, attendance, and promise tracking
- 🌾 **Compare Agricultural Prices** - MSP vs market prices for informed decisions
- 📝 **Report Issues** - Anonymous corruption and accountability reporting
- 🏛️ **Browse Schemes** - Find and apply for government benefits
- 💬 **Engage Socially** - Community discussions and feedback

## ✨ Features

### 1. **Interactive Dashboard**
- Key performance indicators (KPIs) with trend indicators
- Real-time data visualizations
- Monthly spending overview charts
- Quick access shortcuts to all sections
- Mobile-responsive grid layout

### 2. **Government Spending Tracker**
- Total budget overview with utilization percentage
- Budget allocation by category (pie chart visualization)
- Monthly spending trends (bar chart)
- Detailed spending breakdown table
- Filter and export functionality
- Tab-based navigation for different views

### 3. **Leader Performance Monitoring**
- Leader profiles with photo and ratings
- Performance metrics:
  - Attendance percentage
  - Bills proposed
  - Promises kept vs total
- Star rating system (1-5 stars)
- Grid and list view toggle
- Search and filter capabilities
- Load more functionality

### 4. **Agriculture Price Comparison**
- Real-time MSP (Minimum Support Price) tracking
- Market vs Government price comparison
- 30-day price trend charts
- Category filtering (cereals, pulses, oilseeds, etc.)
- Last update timestamps
- Market analysis and recommendations
- Farmer-friendly insights

### 5. **Issue Reporting System**
- Multi-category reporting:
  - Corruption
  - Officer accountability
  - Infrastructure issues
  - Scheme implementation problems
- Anonymous reporting option
- Evidence upload capability
- Secure submission with reference numbers
- Reporting guidelines and process info
- Emergency situation guidance

### 6. **Government Schemes Browser**
- Browse 1000+ government schemes
- Category filtering (Agriculture, Healthcare, Housing, Business, etc.)
- Expandable scheme details
- Eligibility criteria listing
- Required documents list
- Last updated information
- Online application links
- Download guidelines
- Helpline support information

### 7. **Community Engagement**
- Discussion threads on multiple topics
- Upvote/downvote voting system
- Comment threads with nested replies
- Topic filtering
- User profiles with avatars
- Trending topics sidebar
- Community guidelines
- Petition creation system

### 8. **Advanced Analytics**
- Issue sentiment analysis
- Resolution time prediction using ML
- Spending trend analysis
- Geographic hotspot identification
- Automatic insights generation
- Custom report generation

## 🚀 Quick Start

### Prerequisites
- Node.js 16.0 or higher
- pnpm 10.0+ (or npm/yarn)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/govwatch.git
cd govwatch

# Install dependencies
pnpm install

# Copy environment template
cp .env.example .env

# Start development server
pnpm run dev

# Open in browser
# Visit: http://localhost:5173
```

### Build for Production

```bash
# Build
pnpm run build

# Preview production build
pnpm run preview

# Deploy (see Deployment section)
```

## 📁 Project Structure

```
govwatch/
├── src/
│   ├── components/
│   │   ├── charts/              # Data visualization components
│   │   │   ├── BarChart.tsx      # Bar chart wrapper
│   │   │   ├── LineChart.tsx     # Line chart wrapper
│   │   │   └── PieChart.tsx      # Pie chart wrapper
│   │   ├── layout/              # Layout components
│   │   │   ├── Layout.tsx       # Main layout wrapper
│   │   │   ├── Logo.tsx         # App branding
│   │   │   └── UserDropdown.tsx # User menu
│   │   ├── ui/                  # Reusable UI components
│   │   │   ├── Button.tsx       # Customizable button
│   │   │   ├── Card.tsx         # Card container
│   │   │   ├── ChartCard.tsx    # Chart container
│   │   │   ├── DataCard.tsx     # Metric card
│   │   │   ├── SearchBar.tsx    # Search input
│   │   │   └── Tabs.tsx         # Tab navigation
│   │   └── ErrorBoundary.tsx    # Error handling
│   │
│   ├── lib/
│   │   ├── hooks/
│   │   │   ├── useAuth.ts       # Firebase authentication
│   │   │   └── useRealtime.ts   # Real-time subscriptions
│   │   ├── analytics.ts         # Analytics engine with ML
│   │   ├── firebase.ts          # Firebase config
│   │   └── supabase.ts          # Supabase config
│   │
│   ├── pages/
│   │   ├── Dashboard.tsx        # Home dashboard
│   │   ├── GovernmentSpending.tsx
│   │   ├── LeaderPerformance.tsx
│   │   ├── AgriculturePrices.tsx
│   │   ├── ReportIssues.tsx
│   │   ├── SchemeDetails.tsx
│   │   └── CommunityFeedback.tsx
│   │
│   ├── stores/
│   │   └── useStore.ts          # Zustand state management
│   │
│   ├── styles/
│   │   └── animations.css       # Custom animations
│   │
│   ├── App.tsx                  # Main app component
│   ├── index.css                # Global styles
│   └── main.tsx                 # Entry point
│
├── public/
│   └── images/                  # Static assets
│
├── docs/
│   ├── FEATURES.md              # Feature documentation
│   ├── API.md                   # API integration guide
│   ├── DEPLOYMENT.md            # Deployment guide
│   └── CONTRIBUTING.md          # Contribution guidelines
│
├── .env.example                 # Environment template
├── .env                         # Environment variables (local)
├── package.json                 # Dependencies
├── vite.config.ts               # Vite configuration
├── tailwind.config.js           # Tailwind CSS config
├── tsconfig.json                # TypeScript config
├── eslint.config.js             # ESLint configuration
└── README.md                    # This file
```

## 📄 Core Pages

### 1. Dashboard (`/`)
- Overview of key metrics
- Government spending summary
- Active schemes counter
- Issues reported counter
- Community activity metrics
- Interactive charts
- Quick access navigation

### 2. Government Spending (`/spending`)
- Total budget overview with progress indicator
- Budget allocation breakdown
- Monthly spending trends
- Category-wise spending details
- Filter and export options
- Multiple view tabs

### 3. Leader Performance (`/leaders`)
- Leader directory with photos
- Performance ratings
- Attendance tracking
- Bills proposed metrics
- Promise fulfillment tracking
- Grid/list view toggle
- Search and filter options

### 4. Agriculture Prices (`/agriculture`)
- MSP price tracking
- Market price comparison
- Price trend analytics
- Category-based filtering
- Real-time price updates
- Farmer recommendations
- Market insights

### 5. Report Issues (`/report`)
- Multi-category issue reporting
- Anonymous reporting option
- Evidence upload
- Secure submission
- Reference number generation
- Reporting guidelines
- Emergency contact info

### 6. Scheme Details (`/schemes`)
- Browse government schemes
- Eligibility checking
- Required documents listing
- Application links
- Guideline downloads
- Category filtering
- Helpline information

### 7. Community Feedback (`/community`)
- Discussion threads
- Topic filtering
- Voting system
- Comment threads
- User profiles
- Trending topics
- Petition creation

## 🛠️ Technology Stack

### Frontend
- **React 18.3** - UI library
- **TypeScript 5.5** - Type safety
- **Tailwind CSS 3.4** - Utility-first CSS
- **React Router DOM v6** - Routing

### State Management
- **Zustand** - Lightweight state management
- **React Context** - Component-level state

### Data Visualization
- **Chart.js 4.4** - Chart library
- **React ChartJS 2** - React wrapper for charts

### Backend & Database
- **Firebase Firestore** - NoSQL database
- **Firebase Authentication** - User auth
- **Firebase Storage** - File storage
- **Firebase Messaging** - Push notifications

### Additional Services (Optional)
- **Supabase** - PostgreSQL backend alternative
- **Mapbox GL** - Map visualization
- **React Map GL** - React map component

### Development Tools
- **Vite 5.4** - Build tool
- **ESLint** - Code linting
- **TypeScript** - Static typing
- **PostCSS** - CSS processing

### UI & Icons
- **Lucide React** - Icon library
- **React Hot Toast** - Toast notifications

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
VITE_FIREBASE_VAPID_KEY=your_firebase_vapid_key

# Supabase Configuration (Optional)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Mapbox Configuration (Optional)
VITE_MAPBOX_TOKEN=your_mapbox_token
```

### Firebase Setup

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Firestore, Authentication, and Storage
3. Get your project credentials
4. Add to `.env` file

### Tailwind Configuration

Configured in `tailwind.config.js` with:
- Custom color palette
- Extended spacing
- Custom animation keyframes

## 👨‍💻 Development

### Available Scripts

```bash
# Start development server
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview

# Run ESLint
pnpm run lint
```

### Code Standards

- Use TypeScript for all components
- Follow React functional component patterns
- Use hooks for state management
- Write meaningful variable and function names
- Keep components focused and reusable
- Follow Tailwind CSS conventions

## 📦 Deployment

### Deploy to Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Build the project
pnpm run build

# Deploy
firebase deploy
```

### Deploy to Netlify

```bash
# Build the project
pnpm run build

# Deploy using Netlify CLI
netlify deploy --prod --dir=dist
```

### Deploy to Vercel

```bash
# Build the project
pnpm run build

# Deploy using Vercel CLI
vercel --prod
```

### Environment Variables on Hosting

Set the same environment variables on your hosting platform:
- Firebase Hosting: Project settings
- Netlify: Build & deploy settings > Environment
- Vercel: Project settings > Environment Variables

## 🔌 API Integration

### Firebase Firestore

**Collections:**
- `leaders` - Leader profiles and performance data
- `projects` - Government projects
- `spending` - Budget and spending data
- `agriculture_prices` - Agricultural commodity prices
- `issues` - Reported issues
- `feedback` - Community feedback and discussions
- `schemes` - Government schemes

**Real-time Subscriptions:**
All collections support real-time updates via `useRealtime` hook.

### Authentication

Use Firebase Authentication for:
- User registration and login
- User profile management
- Session management
- Role-based access control

## 🎨 UI/UX Features

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interfaces
- Adaptive navigation

### Accessibility
- ARIA labels where applicable
- Keyboard navigation support
- High contrast colors
- Semantic HTML

### Performance
- Optimized images
- Code splitting
- Lazy loading of routes
- Efficient state management
- Production build optimization

## 📊 Data Insights

The platform uses ML-powered analytics to provide:

- **Issue Sentiment Analysis** - Understand the tone of reported issues
- **Resolution Time Prediction** - Estimate how long issues take to resolve
- **Spending Trends** - Identify patterns in government spending
- **Hotspot Detection** - Find geographic areas with most issues
- **Automated Reports** - Generate comprehensive reports

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- Government data sources and APIs
- Community contributors
- Firebase ecosystem
- Tailwind CSS team
- React and TypeScript communities

## 📞 Support & Contact

- **Issues**: Open an issue on GitHub
- **Questions**: Create a discussion
- **Email**: support@govwatch.app
- **Website**: https://www.govwatch.app

---

**Made with ❤️ for Government Transparency**

Last Updated: 2024
