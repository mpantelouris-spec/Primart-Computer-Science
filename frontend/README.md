# Primart Frontend

Next.js 14+ React application for the Primart Computer Science Learning Platform.

## Tech Stack

- **Framework**: Next.js 14+ with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Code Editor**: Monaco Editor
- **Block Coding**: Blockly
- **Animation**: Framer Motion
- **Testing**: Jest + React Testing Library

## Project Structure

```
frontend/
├── app/                 # Next.js app directory
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   ├── (auth)/          # Auth pages (login, signup)
│   ├── (student)/       # Student pages (dashboard, lessons)
│   ├── (teacher)/       # Teacher pages (dashboard, class management)
│   ├── (parent)/        # Parent pages (progress view)
│   └── (admin)/         # Admin pages (management)
├── components/          # Reusable React components
│   ├── auth/           # Auth components
│   ├── lesson/         # Lesson components
│   ├── editor/         # Code editor components
│   ├── dashboard/      # Dashboard components
│   ├── common/         # Common UI components
│   └── gamification/   # Gamification components
├── lib/                # Utility functions
│   ├── api.ts          # API client
│   ├── auth.ts         # Auth utilities
│   └── hooks.ts        # Custom hooks
├── store/              # Zustand state management
├── types/              # TypeScript type definitions
├── styles/             # Global styles
└── public/             # Static assets
```

## Getting Started

### Development

```bash
npm install
npm run dev
```

Visit http://localhost:3000

### Build

```bash
npm run build
npm start
```

### Testing

```bash
npm test
npm run test:watch
```

### Type Checking

```bash
npm run type-check
```

## Key Features

### Pages Implemented
- [ ] Home page (landing)
- [ ] Login
- [ ] Signup
- [ ] Student dashboard
- [ ] Lesson view
- [ ] Code editor
- [ ] Quiz view
- [ ] Teacher dashboard
- [ ] Parent dashboard
- [ ] Admin dashboard

### Components to Build
- [ ] Authentication components
- [ ] Navigation and layout
- [ ] Lesson content renderer
- [ ] Block coding editor
- [ ] Python editor
- [ ] Quiz component
- [ ] Progress tracker
- [ ] Leaderboard
- [ ] Achievement system
- [ ] Charts and analytics

### State Management (Zustand)
- [ ] Auth store (user, token, role)
- [ ] Lesson store (current lesson, content)
- [ ] Progress store (XP, level, achievements)
- [ ] UI store (theme, notifications)

## API Integration

All API calls handled through `lib/api.ts` client. Environment variables:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Styling Guidelines

- Use Tailwind CSS classes
- Dark mode support via `dark:` prefix
- Custom colors defined in `tailwind.config.js`
- No CSS modules unless necessary
- Responsive mobile-first design

## Performance

- Code splitting per route
- Image optimization
- CSS bundling
- Lazy loading components
- API caching with SWR

## Accessibility

- WCAG 2.1 AA compliant
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- High contrast support

## Environment Variables

```env
# Backend API
NEXT_PUBLIC_API_URL=http://localhost:5000

# Authentication
NEXT_PUBLIC_AUTH_DOMAIN=auth.primart.dev
NEXT_PUBLIC_AUTH_CLIENT_ID=your_client_id

# Analytics (optional)
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id
```

## Scripts

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm start            # Start production server
npm test             # Run tests
npm run lint         # Run ESLint
npm run type-check   # Type checking
npm run format       # Format code with Prettier
```

## Contributing

See root [CONTRIBUTING.md](../docs/CONTRIBUTING.md)

## Links

- [Backend](../backend/README.md)
- [Implementation Plan](../IMPLEMENTATION.md)
- [Main README](../README.md)
