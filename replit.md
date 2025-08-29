# Overview

LearnHub is a modern learning management system (LMS) built as a full-stack web application. The platform allows users to discover, enroll in, and track progress through online courses. It features a React-based frontend with a Node.js/Express backend, PostgreSQL database, and comprehensive course management capabilities including video playback, progress tracking, achievements, and analytics.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: Radix UI primitives with custom styling via class-variance-authority

## Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for RESTful API endpoints
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Build System**: ESBuild for production bundling, TSX for development

## Database Design
- **Database**: PostgreSQL with Neon Database serverless hosting
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Core Entities**:
  - Users (profiles, preferences, learning stats)
  - Courses (content, metadata, lessons structure)
  - Enrollments (user-course relationships, progress tracking)
  - Reviews (course ratings and feedback)
  - Achievements (gamification system)
  - User Progress (lesson completion tracking)

## API Structure
- RESTful endpoints organized by resource type
- User management (`/api/users/:id`)
- Course catalog (`/api/courses`)
- Enrollment tracking (`/api/enrollments`)
- Analytics and statistics (`/api/users/:id/analytics`)
- Review system (`/api/reviews`)

## Key Features
- **Course Discovery**: Search and filtering with category-based organization
- **Video Learning**: Custom video player with progress tracking
- **Progress Analytics**: Learning statistics and visual progress charts
- **Achievement System**: Gamification with badges and milestones
- **Responsive Design**: Mobile-first approach with desktop optimization

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting for production data storage
- **Drizzle ORM**: Database toolkit for schema management and type-safe queries

## Frontend Libraries
- **React Ecosystem**: React 18, React DOM, TanStack Query for data fetching
- **UI Framework**: Radix UI component primitives, Tailwind CSS for styling
- **Development Tools**: Vite for bundling, TypeScript for type safety

## Backend Services
- **Express.js**: Web framework for API endpoints and middleware
- **Session Management**: PostgreSQL-based session storage with connect-pg-simple

## Development Tools
- **Replit Integration**: Custom Vite plugins for Replit development environment
- **TypeScript**: Full-stack type safety with shared schema definitions
- **Build Tools**: ESBuild for production, TSX for development server