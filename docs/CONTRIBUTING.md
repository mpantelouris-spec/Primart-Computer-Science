# Contributing Guide

Welcome to the Primart Computer Science Platform development! This guide helps you contribute effectively.

## Development Setup

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- Git
- Code editor (VS Code recommended)

### Initial Setup

```bash
# Clone repository
git clone <repo>
cd Primart-Computer-Science

# Install root dependencies
npm install

# Start Docker services
docker-compose up -d

# Install frontend and backend dependencies
cd frontend && npm install && cd ..
cd backend && npm install && cd ..

# Run database migrations
cd backend && npm run db:migrate && cd ..

# Start development servers
npm run dev
```

Both frontend and backend should now be running:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Database: localhost:5432 (pgAdmin at http://localhost:5050)

## Git Workflow

### Branching Strategy

We use feature branch workflow:

```bash
# Create feature branch from latest main
git checkout -b feature/description

# Branch naming conventions
feature/user-authentication   # New features
fix/quiz-scoring-bug          # Bug fixes
docs/api-documentation        # Documentation
refactor/lesson-service       # Refactoring
perf/database-optimization    # Performance
```

### Commits

Write clear, concise commit messages:

```bash
git commit -m "Add student dashboard layout

- Implement responsive grid layout
- Add progress cards
- Add quick links navigation"
```

### Pull Requests

1. Push to your branch
2. Create PR with clear description
3. Link to related issues
4. Ensure CI passes
5. Request review from team
6. Address feedback and update
7. Merge when approved

PR Template:
```markdown
## Description
Brief description of changes

## Type
- [ ] Feature
- [ ] Bug fix
- [ ] Documentation
- [ ] Refactoring

## Related Issues
Fixes #123

## Testing
Describe testing approach

## Screenshots (if UI changes)
Include relevant screenshots
```

## Code Style

### TypeScript Guidelines

```typescript
// Use explicit types
interface User {
  id: string;
  email: string;
  role: UserRole;
}

// Use const for components
export const MyComponent = () => {
  return <div>Content</div>;
};

// Use arrow functions
const handleClick = () => {
  // Logic
};

// Use destructuring
const { name, email } = user;

// Use template literals
const message = `Hello ${name}`;
```

### Naming Conventions

```typescript
// Components: PascalCase
const UserDashboard = () => {};

// Functions/variables: camelCase
const getUserProgress = () => {};
let currentXp = 0;

// Constants: UPPER_SNAKE_CASE
const MAX_ATTEMPTS = 3;

// Types/Interfaces: PascalCase
interface Student {}
type Role = 'teacher' | 'student';

// Private variables/functions: _leading underscore (optional)
const _privateHelper = () => {};
```

### React/Next.js

```typescript
// Functional components with TypeScript
interface Props {
  title: string;
  onClose: () => void;
}

export const Modal: React.FC<Props> = ({ title, onClose }) => {
  return (
    <div>
      <h1>{title}</h1>
      <button onClick={onClose}>Close</button>
    </div>
  );
};

// Use hooks properly
useEffect(() => {
  // Effect logic
}, [dependency]); // Include all dependencies

// Custom hooks for reusable logic
const useProgress = (studentId: string) => {
  const [progress, setProgress] = useState(null);
  // Hook logic
  return progress;
};
```

### Backend/Node.js

```typescript
// Use async/await
const getUser = async (id: string): Promise<User> => {
  const user = await db.query('SELECT * FROM users WHERE id = $1', [id]);
  return user;
};

// Use type-safe database queries
interface UserRow {
  id: string;
  email: string;
}

const user: UserRow = await db.one('SELECT * FROM users WHERE id = $1', [id]);

// Error handling
try {
  const result = await riskyOperation();
  return result;
} catch (error) {
  logger.error('Operation failed', error);
  throw new AppError(500, 'Operation failed');
}
```

## Database Changes

### Creating Migrations

```bash
# Create migration file (from backend directory)
npm run db:create-migration create_users_table

# Edit the migration file in database/migrations/
# Add SQL for creating/modifying tables

# Run migration
npm run db:migrate

# Rollback if needed
npm run db:rollback
```

### Schema Changes

- Always write migrations, never modify init.sql directly
- Include rollback instructions
- Test migrations locally before committing
- Update types/interfaces when schema changes

## Testing

### Running Tests

```bash
# Frontend tests
cd frontend && npm test

# Backend tests
cd backend && npm test

# All tests
npm test
```

### Writing Tests

```typescript
// Unit test example (Jest)
describe('calculateXP', () => {
  it('should award correct XP for quiz completion', () => {
    const xp = calculateXP('quiz', 100);
    expect(xp).toBe(50);
  });

  it('should not award negative XP', () => {
    const xp = calculateXP('invalid', -10);
    expect(xp).toBeGreaterThanOrEqual(0);
  });
});

// React component test
import { render, screen } from '@testing-library/react';

describe('StudentDashboard', () => {
  it('should display student name', () => {
    render(<StudentDashboard student={{ name: 'John' }} />);
    expect(screen.getByText('John')).toBeInTheDocument();
  });
});
```

## Code Review Checklist

Before requesting review, ensure:
- [ ] Code follows style guide
- [ ] TypeScript compiles without errors
- [ ] No console.log statements (except errors)
- [ ] Comments added for complex logic
- [ ] Tests written/updated
- [ ] No console errors/warnings
- [ ] Functionality tested locally
- [ ] Related docs updated
- [ ] No hardcoded credentials/secrets

## Performance Guidelines

### Frontend
- Keep components small and focused
- Use React.memo for expensive components
- Implement proper loading states
- Lazy load images and heavy components
- Monitor bundle size
- Use production build for testing performance

### Backend
- Use database indexes for frequently queried columns
- Cache results with Redis
- Implement pagination for large datasets
- Optimize database queries (use EXPLAIN)
- Use connection pooling
- Monitor response times

## Documentation

### Comments

```typescript
// Good: Explains WHY, not WHAT
// Retry logic needed due to occasional race condition with async migrations
const retryOperation = async () => {
  // ...
};

// Avoid: States obvious
const name = user.name; // Set name variable
```

### Code Documentation

Add JSDoc for public APIs:

```typescript
/**
 * Calculate XP earned for completing a lesson
 * @param lessonId - The lesson ID
 * @param score - Quiz score percentage (0-100)
 * @returns XP points earned
 */
export const calculateLessonXP = (lessonId: string, score: number): number => {
  // Implementation
};
```

### README Updates

Update relevant README files when:
- Adding new dependencies
- Changing build process
- Adding new major features
- Changing configuration

## Issues & Bug Reports

### Creating Issues

**Title**: Clear, specific problem
```
Example: "Quiz submit button disabled on slow connections"
```

**Description**:
- What you expected to happen
- What actually happened
- Steps to reproduce
- Screenshots/videos if applicable
- Browser/device info

### Claiming Issues

- Comment to claim an issue
- Don't claim too many at once
- Update status in comments
- Link your PR when ready

## Communication

### Getting Help

- **Questions**: GitHub Discussions
- **Bugs**: GitHub Issues
- **Urgent**: Team Slack/email
- **Design**: Design document comments

### Team Norms

- Be respectful and inclusive
- Assume good intent
- Ask questions before blocking
- Share knowledge and learnings
- Celebrate wins together

## Release Process

1. Create release branch: `release/v1.0.0`
2. Update version in package.json files
3. Update CHANGELOG.md
4. Create PR to main
5. Tag commit: `v1.0.0`
6. Deploy to production
7. Create GitHub Release with notes

## Resources

- [Implementation Plan](../IMPLEMENTATION.md)
- [Technical Specification](../SPECIFICATION.md)
- [API Documentation](./API.md)
- [Database Schema](../database/init.sql)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [Next.js Docs](https://nextjs.org/docs)
- [Express.js Docs](https://expressjs.com/)

---

Thank you for contributing! 🎉
