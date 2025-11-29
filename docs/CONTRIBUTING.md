# 🤝 Contributing to GovWatch

Thank you for your interest in contributing to GovWatch! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How to Contribute](#how-to-contribute)
- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Enhancements](#suggesting-enhancements)

---

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inspiring community for all. We pledge to:

- Use welcoming and inclusive language
- Be respectful of differing opinions and experiences
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

---

## How to Contribute

### Types of Contributions

1. **Bug Reports** - Report issues you find
2. **Feature Requests** - Suggest new features
3. **Code Improvements** - Submit pull requests
4. **Documentation** - Improve docs and guides
5. **Design** - Create mockups and designs
6. **Testing** - Test features and report issues

---

## Development Setup

### Prerequisites

- Node.js 16.0+
- pnpm 10.0+
- Git
- Firebase account (optional, for real backend)

### Setup Steps

```bash
# 1. Fork repository
# (Click "Fork" on GitHub)

# 2. Clone your fork
git clone https://github.com/your-username/govwatch.git
cd govwatch

# 3. Add upstream remote
git remote add upstream https://github.com/original-owner/govwatch.git

# 4. Install dependencies
pnpm install

# 5. Create feature branch
git checkout -b feature/YourFeatureName

# 6. Start dev server
pnpm run dev

# 7. Open in browser
# Visit http://localhost:5173
```

### Development Workflow

```bash
# Keep your fork in sync
git fetch upstream
git rebase upstream/main

# Make your changes
# Edit files as needed

# Test your changes
pnpm run lint
pnpm run build

# Commit changes (see Commit Guidelines below)
git commit -m "feat: Add new feature"

# Push to your fork
git push origin feature/YourFeatureName

# Create Pull Request on GitHub
```

---

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Define proper types for all variables
- Avoid `any` type unless absolutely necessary
- Use strict mode

```typescript
// ✅ Good
interface User {
  id: string;
  name: string;
  email: string;
}

const user: User = {
  id: '123',
  name: 'John',
  email: 'john@example.com'
};

// ❌ Avoid
const user: any = { ...data };
```

### React Components

- Use functional components with hooks
- Keep components focused and single-purpose
- Extract reusable logic into custom hooks
- Memoize expensive computations

```typescript
// ✅ Good Component
interface ProfileProps {
  userId: string;
}

export const UserProfile: React.FC<ProfileProps> = ({ userId }) => {
  const [user, setUser] = React.useState<User | null>(null);

  React.useEffect(() => {
    fetchUser(userId).then(setUser);
  }, [userId]);

  if (!user) return <LoadingSpinner />;

  return (
    <div className="user-profile">
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
};

export default UserProfile;
```

### File Organization

```
src/
├── components/
│   ├── FeatureName/
│   │   ├── FeatureName.tsx       # Main component
│   │   ├── FeatureName.test.tsx  # Tests
│   │   ├── hooks/                # Custom hooks
│   │   └── types.ts              # TypeScript types
│   └── ui/                       # Reusable UI components
├── lib/
│   ├── api.ts
│   ├── utils.ts
│   └── hooks/
├── pages/                        # Page components
├── stores/                       # State management
└── styles/                       # Global styles
```

### Naming Conventions

```typescript
// Components (PascalCase)
export const UserProfile: React.FC = () => {};

// Functions (camelCase)
const calculateTotal = (items: Item[]): number => {};

// Constants (UPPER_SNAKE_CASE)
const MAX_ITEMS = 100;
const API_ENDPOINT = 'https://api.example.com';

// Types/Interfaces (PascalCase)
interface User {
  id: string;
  name: string;
}

// Variables (camelCase)
const userName = 'John';
let itemCount = 0;
```

### Styling

- Use Tailwind CSS utility classes
- Avoid inline styles
- Keep responsive design in mind
- Use consistent color palette

```typescript
// ✅ Good
<div className="w-full md:w-1/2 lg:w-1/3 p-4">
  <h1 className="text-2xl font-bold text-slate-800">Title</h1>
</div>

// ❌ Avoid
<div style={{ width: '33%', padding: '16px' }}>
  <h1 style={{ fontSize: '24px', color: '#1e293b' }}>Title</h1>
</div>
```

### Comments

- Write clear, meaningful comments
- Document complex logic
- Keep comments updated with code

```typescript
// ✅ Good
// Fetch user data and cache it for subsequent requests
const cacheUser = async (userId: string): Promise<User> => {
  if (userCache.has(userId)) {
    return userCache.get(userId)!;
  }
  const user = await api.getUser(userId);
  userCache.set(userId, user);
  return user;
};

// ❌ Avoid
// Set user
const user = await api.getUser(id);

// Get the data
const data = user.data;
```

---

## Commit Guidelines

### Commit Message Format

Use semantic commit messages:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only
- `style`: Changes that don't affect meaning (formatting, etc.)
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Code change that improves performance
- `test`: Adding missing tests
- `chore`: Changes to build process or dependencies

### Examples

```bash
# Feature
git commit -m "feat(dashboard): add monthly spending chart"

# Bug fix
git commit -m "fix(auth): resolve login timeout issue"

# Documentation
git commit -m "docs: update installation instructions"

# Refactoring
git commit -m "refactor(api): simplify error handling logic"

# With detailed description
git commit -m "feat(search): add advanced search filters

- Add date range filter
- Add category filter
- Improve search performance with indexing

Closes #123"
```

---

## Pull Request Process

### Before Submitting

1. **Update your branch**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run tests and lint**
   ```bash
   pnpm run lint
   pnpm run build
   ```

3. **Test in browser**
   - Manual testing of your changes
   - Check responsive design
   - Test error cases

4. **Keep commits clean**
   ```bash
   # Squash related commits
   git rebase -i HEAD~3
   ```

### Creating PR

1. **Push to your fork**
   ```bash
   git push origin feature/YourFeatureName
   ```

2. **Create Pull Request**
   - Go to GitHub
   - Click "Compare & pull request"
   - Fill in the PR template

3. **PR Title Format**
   ```
   [Type] Brief description (Closes #issue-number)
   
   Examples:
   - [Feature] Add user profile page (Closes #45)
   - [Fix] Resolve navigation bug (Closes #78)
   - [Docs] Update API documentation
   ```

4. **PR Description Template**
   ```markdown
   ## Description
   Brief description of changes

   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update

   ## Changes Made
   - Change 1
   - Change 2
   - Change 3

   ## Testing
   - How to test the changes
   - Expected behavior

   ## Screenshots (if applicable)
   - Before
   - After

   ## Checklist
   - [ ] Code follows style guidelines
   - [ ] Self-review completed
   - [ ] Comments added where needed
   - [ ] Documentation updated
   - [ ] No new warnings generated
   - [ ] Tests added/updated
   ```

### Review Process

1. **Automated Checks**
   - Tests must pass
   - Linting must pass
   - Build must succeed

2. **Code Review**
   - At least one maintainer review
   - Suggestions should be addressed
   - Discussions are encouraged

3. **Approval & Merge**
   - PR approved by maintainer
   - All conversations resolved
   - Ready for merge to main

---

## Reporting Bugs

### Bug Report Template

**Title**: Clear and descriptive title

**Description**: Detailed description of the bug

**Steps to Reproduce**:
1. Go to '...'
2. Click on '...'
3. Observe the problem

**Expected Behavior**: What should happen

**Actual Behavior**: What actually happened

**Environment**:
- OS: [e.g., Ubuntu 20.04]
- Browser: [e.g., Chrome 90]
- Node Version: [e.g., 16.0]

**Screenshots**: If applicable

**Additional Context**: Any other context

---

## Suggesting Enhancements

### Enhancement Request Template

**Title**: Clear and descriptive title

**Description**: Detailed description of the enhancement

**Motivation**: Why would this be useful?

**Proposed Solution**: How should it work?

**Alternative Solutions**: Other approaches considered

**Additional Context**: Any other context

---

## Questions?

- **GitHub Issues**: Open a GitHub discussion
- **Discussions**: Use GitHub Discussions
- **Email**: Contact maintainers
- **Slack**: Join community Slack (if available)

---

## Additional Resources

- [GitHub Flow Guide](https://guides.github.com/introduction/flow/)
- [React Best Practices](https://reactjs.org/docs/thinking-in-react.html)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Firebase Documentation](https://firebase.google.com/docs)

---

**Thank you for contributing to GovWatch! 🙏**

Your contributions help make government more transparent and accountable.

---

**Last Updated**: 2024  
**Version**: 1.0.0
