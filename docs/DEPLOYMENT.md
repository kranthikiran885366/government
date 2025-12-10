# 🚀 GovWatch Deployment Guide

## Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Build Process](#build-process)
3. [Firebase Hosting](#firebase-hosting)
4. [Netlify Deployment](#netlify-deployment)
5. [Vercel Deployment](#vercel-deployment)
6. [Environment Configuration](#environment-configuration)
7. [CI/CD Pipeline](#cicd-pipeline)
8. [Performance Optimization](#performance-optimization)
9. [Monitoring & Logging](#monitoring--logging)
10. [Troubleshooting](#troubleshooting)

---

## Pre-Deployment Checklist

- [ ] All tests passing
- [ ] No console errors or warnings
- [ ] Environment variables configured
- [ ] Firebase/Supabase project created
- [ ] Images optimized
- [ ] Bundle size analyzed
- [ ] Security audit completed
- [ ] Performance tested
- [ ] Mobile responsiveness verified
- [ ] Accessibility checked
- [ ] Documentation updated
- [ ] Backup created

---

## Build Process

### Local Build

```bash
# Install dependencies
pnpm install

# Build for production
pnpm run build

# Analyze bundle size
pnpm run build -- --analyze

# Preview production build
pnpm run preview
```

### Build Output

```
dist/
├── index.html          # Main HTML file
├── assets/
│   ├── index-*.js      # JavaScript bundles
│   ├── index-*.css     # CSS bundles
│   └── images/         # Optimized images
└── manifest.webmanifest # PWA manifest
```

### Environment Variables for Build

Create `.env.production`:

```env
VITE_FIREBASE_API_KEY=your_production_key
VITE_FIREBASE_AUTH_DOMAIN=your_production_domain
VITE_FIREBASE_PROJECT_ID=your_production_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_production_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_production_sender_id
VITE_FIREBASE_APP_ID=your_production_app_id
VITE_FIREBASE_VAPID_KEY=your_production_vapid_key
```

---

## Firebase Hosting

### Step 1: Setup Firebase Project

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase project
firebase init
```

### Step 2: Configure Firebase

Select the following options:

```
? Which Firebase features do you want to set up for this directory?
  ✔ Hosting: Configure files for Firebase Hosting and (optionally) set up GitHub Actions deploys

? What do you want to use as your public directory?
  dist

? Configure as a single-page app (rewrite all urls to /index.html)?
  Yes

? Set up automatic builds and deploys with GitHub?
  Yes (optional)
```

### Step 3: Update firebase.json

```json
{
  "hosting": {
    "public": "dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ],
    "headers": [
      {
        "source": "/assets/**",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=31536000, immutable"
          }
        ]
      }
    ]
  }
}
```

### Step 4: Deploy

```bash
# Build production version
pnpm run build

# Deploy to Firebase
firebase deploy

# View deployment
firebase open hosting:site
```

### Continuous Deployment (GitHub Actions)

Create `.github/workflows/firebase-hosting-pull-request.yml`:

```yaml
name: Firebase Hosting PR Preview

on: [pull_request]

jobs:
  build_and_preview:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm install -g pnpm && pnpm install

      - name: Build
        run: pnpm run build

      - name: Deploy to Firebase
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          projectId: your-project-id
          channelId: pull-request-${{ github.event.number }}
```

---

## Netlify Deployment

### Option 1: Git-Based Deployment

1. **Connect Repository**
   - Go to Netlify.com
   - Click "New site from Git"
   - Connect GitHub/GitLab/Bitbucket
   - Select repository

2. **Configure Build**
   - Build command: `pnpm run build`
   - Publish directory: `dist`
   - Node version: `18`

3. **Environment Variables**
   - Go to Site settings > Build & deploy > Environment
   - Add all `VITE_*` variables

4. **Deploy**
   - Push to main branch
   - Netlify automatically builds and deploys

### Option 2: CLI Deployment

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Build project
pnpm run build

# Deploy
netlify deploy --prod --dir=dist

# View site
netlify open site
```

### netlify.toml Configuration

```toml
[build]
  command = "pnpm run build"
  publish = "dist"
  functions = "functions"

[build.environment]
  NODE_VERSION = "18"
  NPM_VERSION = "9"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"
```

---

## Vercel Deployment

### Option 1: Git-Based Deployment

1. **Connect Repository**
   - Go to Vercel.com
   - Click "Import Project"
   - Select GitHub repository
   - Verify project settings

2. **Configure Build**
   - Framework: Vite
   - Build Command: `pnpm run build`
   - Output Directory: `dist`
   - Install Command: `pnpm install`

3. **Environment Variables**
   - Add all `VITE_*` variables
   - Can also use `.env.production`

4. **Deploy**
   - Click "Deploy"
   - Automatic deployments on push

### Option 2: CLI Deployment

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod

# View site
vercel ls
```

### vercel.json Configuration

```json
{
  "buildCommand": "pnpm run build",
  "outputDirectory": "dist",
  "installCommand": "pnpm install",
  "env": {
    "NODE_ENV": "production"
  },
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ],
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## Environment Configuration

### Firebase Console Setup

1. **Create Firebase Project**
   - Go to Firebase Console
   - Click "Create a project"
   - Name: "GovWatch Production"
   - Enable Google Analytics (optional)

2. **Enable Services**
   - Authentication
   - Firestore Database
   - Cloud Storage
   - Cloud Messaging (for notifications)

3. **Configure Authentication**
   - Email/Password
   - Google Sign-in
   - Anonymous auth (if needed)

4. **Setup Firestore**
   - Create collections (leaders, issues, feedback, etc.)
   - Set security rules
   - Enable indexing

5. **Configure Storage**
   - Create storage bucket
   - Set upload rules
   - Configure CORS

6. **Get Credentials**
   - Project settings
   - Service Accounts
   - Generate private key
   - Copy config to `.env.production`

### Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Default deny
    match /{document=**} {
      allow read, write: if false;
    }

    // Allow authenticated users to read
    match /leaders/{document=**} {
      allow read: if request.auth != null;
    }

    match /schemes/{document=**} {
      allow read: if request.auth != null;
    }

    // Allow authenticated users to submit issues
    match /issues/{document=**} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth.uid == resource.data.userId;
    }

    // Allow authenticated users to post feedback
    match /feedback/{document=**} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth.uid == resource.data.userId;
    }

    // Admin only
    match /spending/{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth.token.admin == true;
    }
  }
}
```

---

## CI/CD Pipeline

### GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'

      - name: Install pnpm
        run: npm install -g pnpm

      - name: Install dependencies
        run: pnpm install

      - name: Lint
        run: pnpm run lint

      - name: Build
        run: pnpm run build

      - name: Deploy to Firebase
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          projectId: govwatch-prod
          channelId: live

      - name: Slack Notification
        uses: slackapi/slack-github-action@v1
        with:
          webhook-url: ${{ secrets.SLACK_WEBHOOK }}
          payload: |
            {
              "text": "Deployment successful for commit ${{ github.sha }}"
            }
```

---

## Performance Optimization

### Bundle Analysis

```bash
# Analyze bundle size
pnpm run build -- --analyze

# Check with source-map-explorer
npm install -g source-map-explorer
source-map-explorer 'dist/assets/*.js'
```

### Code Splitting

```typescript
// Dynamic imports for routes
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const GovernmentSpending = lazy(() => import('@/pages/GovernmentSpending'));

// Suspense boundary
<Suspense fallback={<LoadingSpinner />}>
  <Routes>
    <Route path="/" element={<Dashboard />} />
    {/* ... */}
  </Routes>
</Suspense>
```

### Image Optimization

```bash
# Compress images
npx imagemin public/images/* --out-dir=dist/images

# Create WebP versions
cwebp image.jpg -o image.webp
```

### CSS Optimization

```bash
# Purge unused CSS
pnpm add -D purgecss-webpack-plugin

# Check CSS usage
npx unused-css dist/
```

---

## Monitoring & Logging

### Firebase Console Monitoring

- **Analytics**: Track user interactions
- **Crash Reporting**: Monitor errors
- **Performance**: Track load times
- **Logs**: View detailed logs

### Third-Party Monitoring

```typescript
// Sentry integration
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
  tracesSampleRate: 0.1,
});

export default Sentry.withProfiler(App);
```

### Custom Logging

```typescript
// Create logger utility
export const logger = {
  info: (message: string, data?: any) => {
    console.log(`[INFO] ${message}`, data);
  },
  error: (message: string, error?: Error) => {
    console.error(`[ERROR] ${message}`, error);
  },
  warn: (message: string, data?: any) => {
    console.warn(`[WARN] ${message}`, data);
  }
};
```

---

## Troubleshooting

### Common Issues

#### 1. "Module not found" error
**Solution**: Clear node_modules and reinstall
```bash
rm -rf node_modules
pnpm install
pnpm run build
```

#### 2. Firebase initialization fails
**Solution**: Check environment variables
```bash
# Verify all VITE_FIREBASE_* variables are set
echo $VITE_FIREBASE_API_KEY
```

#### 3. White screen on deployment
**Solution**: Check console for errors
- Open browser DevTools
- Check Console and Network tabs
- Verify routes are correct
- Check Firebase rules

#### 4. Images not loading
**Solution**: Check paths and CORS
```bash
# Verify images exist in dist/
ls -la dist/assets/images/

# Check CORS headers
curl -i https://your-domain.com/assets/image.jpg
```

#### 5. Slow deployment
**Solution**: Optimize build
```bash
# Analyze bundle
pnpm run build -- --analyze

# Reduce chunk size
# Update vite.config.ts rollup options
```

---

**Last Updated**: 2024  
**Version**: 1.0.0
