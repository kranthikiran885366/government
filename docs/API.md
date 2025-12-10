# 🔌 GovWatch API Integration Guide

## Table of Contents

1. [Overview](#overview)
2. [Firebase Firestore](#firebase-firestore)
3. [Real-time Features](#real-time-features)
4. [Authentication](#authentication)
5. [Data Models](#data-models)
6. [API Methods](#api-methods)
7. [Error Handling](#error-handling)
8. [Rate Limiting](#rate-limiting)
9. [Best Practices](#best-practices)

---

## Overview

GovWatch uses a modern serverless architecture with Firebase as the primary backend. The application supports real-time synchronization of data across all clients.

### Architecture

```
┌─────────────┐
│   React UI  │
└──────┬──────┘
       │
       ├── Zustand (State)
       ├── React Hooks (Components)
       └── Custom Hooks (useAuth, useRealtime)
       │
┌──────▼──────────────────────┐
│    Firebase SDK              │
├──────────────────────────────┤
│ ├── Authentication (Auth)    │
│ ├── Database (Firestore)     │
│ ├── Storage (Cloud Storage)  │
│ └── Messaging (Cloud Msg)    │
└──────┬──────────────────────┘
       │
       └──── Firebase Backend
```

---

## Firebase Firestore

### Database Collections

#### 1. **leaders**
Stores information about government officials and their performance.

**Document Structure:**
```json
{
  "id": "leader_001",
  "name": "Amita Patel",
  "position": "Member of Parliament",
  "constituency": "Central Delhi",
  "party": "National Democratic Party",
  "image": "https://...",
  "rating": 4.2,
  "attendanceRate": 87,
  "billsProposed": 12,
  "promises": {
    "kept": 8,
    "total": 15
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-20T14:45:30Z"
}
```

**Indexes:**
- `createdAt` (descending) - For sorting
- `rating` (descending) - For filtering
- `party` (ascending) - For categorization

---

#### 2. **spending**
Government budget allocation and spending records.

**Document Structure:**
```json
{
  "id": "spend_2024_001",
  "date": "2024-01-15",
  "category": "Healthcare",
  "amount": 5832000000,
  "percentage": 21,
  "ministry": "Ministry of Health & Family Welfare",
  "projects": ["Project A", "Project B"],
  "description": "Healthcare budget allocation",
  "status": "active",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-15T12:00:00Z"
}
```

**Indexes:**
- `date` (descending) - For timeline
- `category` (ascending) - For filtering
- `amount` (descending) - For sorting

---

#### 3. **agriculture_prices**
Real-time agricultural commodity prices.

**Document Structure:**
```json
{
  "id": "price_paddy_001",
  "name": "Paddy (Common)",
  "category": "cereals",
  "msp": 2040,
  "market": 2250,
  "unit": "quintal",
  "change": 2.5,
  "trend": "up",
  "updatedAt": "2024-01-20T14:30:00Z",
  "lastUpdated": "2 hours ago",
  "region": "National"
}
```

**Indexes:**
- `updatedAt` (descending) - For real-time
- `category` (ascending) - For filtering
- `market` (descending) - For sorting

---

#### 4. **issues**
Reported issues and complaints.

**Document Structure:**
```json
{
  "id": "issue_2024_00001",
  "type": "corruption",
  "title": "Bribery at Municipal Office",
  "description": "Officer demanding bribe for construction permit",
  "location": "Delhi",
  "isAnonymous": true,
  "evidence": ["photo_url_1", "video_url_2"],
  "status": "pending",
  "sentiment": "negative",
  "predictedResolutionDays": 14,
  "votes": { "up": 45, "down": 2 },
  "comments": 12,
  "createdAt": "2024-01-20T10:00:00Z",
  "updatedAt": "2024-01-20T14:00:00Z",
  "resolvedAt": null
}
```

**Indexes:**
- `createdAt` (descending) - For timeline
- `status` (ascending) - For filtering
- `type` (ascending) - For categorization
- `location` (ascending) - For geographic queries

---

#### 5. **feedback**
Community feedback and discussions.

**Document Structure:**
```json
{
  "id": "feedback_2024_001",
  "user": {
    "name": "Rahul Singh",
    "avatar": "https://...",
    "location": "Delhi"
  },
  "content": "The highway project is taking too long...",
  "topic": "infrastructure",
  "votes": {
    "upvotes": 45,
    "downvotes": 5
  },
  "comments": 12,
  "createdAt": "2024-01-20T14:30:00Z",
  "updatedAt": "2024-01-20T15:00:00Z"
}
```

**Indexes:**
- `createdAt` (descending) - For timeline
- `topic` (ascending) - For filtering
- `upvotes` (descending) - For trending

---

#### 6. **schemes**
Government schemes and benefits information.

**Document Structure:**
```json
{
  "id": "scheme_pm_kisan",
  "name": "PM-KISAN",
  "category": "agriculture",
  "ministry": "Ministry of Agriculture & Farmers Welfare",
  "description": "Income support to landholding farmers...",
  "eligibility": [
    "Small and Marginal Farmers",
    "Must have Aadhaar card"
  ],
  "documents": [
    "Aadhaar Card",
    "Land Records"
  ],
  "benefits": "₹6000 per year in 3 installments",
  "applicationLink": "https://pmkisan.gov.in",
  "lastUpdated": "2024-01-15T10:00:00Z",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

**Indexes:**
- `category` (ascending) - For filtering
- `lastUpdated` (descending) - For freshness

---

#### 7. **projects**
Government projects and initiatives.

**Document Structure:**
```json
{
  "id": "project_highway_001",
  "name": "National Highway Project",
  "description": "4-lane highway construction",
  "budget": 5000000000,
  "spent": 3200000000,
  "status": "in-progress",
  "startDate": "2023-01-15",
  "endDate": "2024-12-31",
  "progress": 64,
  "location": "Delhi-Agra",
  "ministry": "Ministry of Road Transport",
  "createdAt": "2023-01-15T00:00:00Z",
  "updatedAt": "2024-01-20T12:00:00Z"
}
```

---

## Real-time Features

### Firestore Real-time Subscriptions

The platform uses Firestore's `onSnapshot()` for real-time updates.

### Setup

```typescript
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from './firebase';

// Subscribe to real-time updates
const unsubscribe = onSnapshot(
  query(collection(db, 'leaders'), orderBy('createdAt', 'desc')),
  (snapshot) => {
    const leaders = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    console.log('Leaders updated:', leaders);
  },
  (error) => {
    console.error('Subscription error:', error);
  }
);

// Unsubscribe when component unmounts
return () => unsubscribe();
```

### Custom Hook: `useRealtime`

```typescript
import { useRealtime } from '@/lib/hooks/useRealtime';

// Usage in component
const { data: leaders, loading, error } = useRealtime({
  collectionName: 'leaders',
  orderByField: 'createdAt',
  orderDirection: 'desc'
});
```

---

## Authentication

### Firebase Authentication Setup

```typescript
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

const auth = getAuth();

// Sign in
await signInWithEmailAndPassword(auth, email, password);

// Sign up
await createUserWithEmailAndPassword(auth, email, password);

// Sign out
await signOut(auth);

// Get current user
const currentUser = auth.currentUser;
```

### Custom Hook: `useAuth`

```typescript
import { useAuth } from '@/lib/hooks/useAuth';

// Usage in component
const { user, loading, error, signIn, signUp, signOut } = useAuth();

// Sign in
await signIn(email, password);

// Sign up
await signUp(email, password);

// Sign out
await signOut();
```

---

## Data Models

### TypeScript Interfaces

#### Leader Model
```typescript
interface Leader {
  id: string;
  name: string;
  position: string;
  constituency: string;
  party: string;
  image: string;
  rating: number;
  attendanceRate: number;
  billsProposed: number;
  promises: {
    kept: number;
    total: number;
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

#### Issue Model
```typescript
interface Issue {
  id: string;
  type: 'corruption' | 'officer' | 'infrastructure' | 'scheme';
  title: string;
  description: string;
  location: string;
  isAnonymous: boolean;
  evidence: string[];
  status: 'pending' | 'in-progress' | 'resolved' | 'closed';
  sentiment: 'positive' | 'neutral' | 'negative';
  predictedResolutionDays: number;
  votes: { up: number; down: number };
  comments: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  resolvedAt: Timestamp | null;
}
```

#### Feedback Model
```typescript
interface Feedback {
  id: string;
  user: {
    name: string;
    avatar: string;
    location: string;
  };
  content: string;
  topic: string;
  votes: {
    upvotes: number;
    downvotes: number;
  };
  comments: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

---

## API Methods

### Zustand Store Methods

#### Fetch Methods

```typescript
// Fetch leaders
const { fetchLeaders } = useStore();
await fetchLeaders();

// Fetch spending data
const { fetchSpending } = useStore();
await fetchSpending();

// Fetch agriculture prices
const { fetchAgriculturePrices } = useStore();
await fetchAgriculturePrices();

// Fetch issues
const { fetchIssues } = useStore();
await fetchIssues();

// Fetch feedback
const { fetchFeedback } = useStore();
await fetchFeedback();

// Fetch analytics
const { fetchAnalytics } = useStore();
await fetchAnalytics();
```

#### Add Methods

```typescript
// Add issue report
const { addIssue } = useStore();
await addIssue({
  type: 'corruption',
  title: 'Bribery incident',
  description: 'Officer demanding bribe',
  location: 'Delhi',
  isAnonymous: true
});

// Add feedback
const { addFeedback } = useStore();
await addFeedback({
  content: 'Great initiative!',
  topic: 'infrastructure',
  user: {
    name: 'John',
    location: 'Mumbai'
  }
});
```

#### Update Methods

```typescript
// Update issue status
const { updateIssueStatus } = useStore();
await updateIssueStatus('issue_id', 'resolved');

// Vote on feedback
const { voteFeedback } = useStore();
await voteFeedback('feedback_id', 'up'); // or 'down'
```

#### Prediction Methods

```typescript
// Predict issue resolution time
const { predictIssueResolution } = useStore();
const prediction = await predictIssueResolution(issue);
// Returns: { estimatedDays: 14, confidence: 0.82 }

// Generate report
const { generateReport } = useStore();
const report = await generateReport();
```

---

## Error Handling

### Firestore Errors

```typescript
try {
  const issue = await addDoc(collection(db, 'issues'), data);
} catch (error: any) {
  if (error.code === 'permission-denied') {
    console.error('Not authorized');
  } else if (error.code === 'not-found') {
    console.error('Collection not found');
  } else if (error.code === 'invalid-argument') {
    console.error('Invalid data');
  }
}
```

### Authentication Errors

```typescript
try {
  await signInWithEmailAndPassword(auth, email, password);
} catch (error: any) {
  if (error.code === 'auth/user-not-found') {
    console.error('User not found');
  } else if (error.code === 'auth/wrong-password') {
    console.error('Wrong password');
  } else if (error.code === 'auth/too-many-requests') {
    console.error('Too many login attempts');
  }
}
```

---

## Rate Limiting

### Firestore Rate Limits

| Operation | Limit | Notes |
|-----------|-------|-------|
| Reads | 50,000/day (free) | Cumulative |
| Writes | 20,000/day (free) | Cumulative |
| Deletes | 20,000/day (free) | Cumulative |
| Queries | Unlimited | Within read limits |
| Real-time | Unlimited | Counts as reads |

### Optimization Tips

1. **Batch Operations**: Combine multiple writes
2. **Index Queries**: Use composite indexes
3. **Limit Results**: Use `limit()` clause
4. **Cache Data**: Use local storage
5. **Debounce**: Delay rapid updates

---

## Best Practices

### 1. Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Leaders - read-only public
    match /leaders/{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth.token.admin == true;
    }

    // Issues - authenticated users
    match /issues/{document=**} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }

    // Feedback - authenticated users
    match /feedback/{document=**} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }
  }
}
```

### 2. Data Validation

```typescript
// Validate before saving
function validateIssue(issue: any): boolean {
  if (!issue.title || issue.title.trim().length === 0) {
    throw new Error('Title is required');
  }
  if (!issue.description || issue.description.trim().length < 10) {
    throw new Error('Description must be at least 10 characters');
  }
  if (!['corruption', 'officer', 'infrastructure', 'scheme'].includes(issue.type)) {
    throw new Error('Invalid issue type');
  }
  return true;
}
```

### 3. Pagination

```typescript
// Implement pagination
let lastVisible = null;

async function loadMore() {
  let q = query(
    collection(db, 'issues'),
    orderBy('createdAt', 'desc'),
    limit(10)
  );

  if (lastVisible) {
    q = query(
      collection(db, 'issues'),
      orderBy('createdAt', 'desc'),
      startAfter(lastVisible),
      limit(10)
    );
  }

  const snapshot = await getDocs(q);
  lastVisible = snapshot.docs[snapshot.docs.length - 1];
  return snapshot.docs;
}
```

### 4. Offline Support

```typescript
import { enableIndexedDbPersistence } from 'firebase/firestore';

// Enable offline persistence
enableIndexedDbPersistence(db)
  .catch((err) => {
    if (err.code == 'failed-precondition') {
      // Multiple tabs open
    } else if (err.code == 'unimplemented') {
      // Browser doesn't support
    }
  });
```

---

**Last Updated**: 2024  
**Version**: 1.0.0
