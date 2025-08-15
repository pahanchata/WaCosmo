# Overview

WaCosmo is a full-stack web application built with a React frontend and Express backend. The application features user authentication integrated with a Telegram bot for verification codes during registration. Users can register using Telegram verification codes and access a protected dashboard after login.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **UI Library**: Radix UI components with shadcn/ui styling system
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **Form Handling**: React Hook Form with Zod validation
- **Protected Routes**: Custom ProtectedRoute component that checks authentication status

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Authentication**: Passport.js with local strategy using session-based authentication
- **Password Hashing**: Node.js crypto module with scrypt for secure password storage
- **Session Management**: express-session with PostgreSQL session store
- **API Structure**: RESTful endpoints for authentication (/api/login, /api/register, /api/logout, /api/user)

## Data Layer
- **Database**: PostgreSQL with Neon serverless driver
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Two main tables - users and verification_codes
- **Migration**: Drizzle Kit for database schema management

## Authentication Flow
- **Registration**: Users must obtain verification codes from Telegram bot before registration
- **Verification**: Telegram bot generates 6-digit codes with 15-minute expiration, returns same code for same username until expiration
- **Code Persistence**: Fixed issue where bot generated different codes for same user - now properly checks for existing valid codes
- **Session Security**: Uses secure session cookies with PostgreSQL session store
- **Password Security**: Scrypt-based password hashing with random salts

## Project Structure
- **Monorepo Layout**: Client and server code in separate directories with shared schema
- **Type Safety**: Full TypeScript coverage with shared types between client and server
- **Path Aliases**: Configured aliases for cleaner imports (@/, @shared/, @assets/)
- **Build Process**: Vite for frontend, esbuild for backend production builds

# External Dependencies

## Database Services
- **Neon Database**: PostgreSQL serverless database hosting
- **Connection Pooling**: Neon serverless driver with WebSocket support

## Third-party Integrations
- **Telegram Bot API**: For sending verification codes to users
- **Node Telegram Bot API**: Library for interacting with Telegram Bot API

## UI and Styling
- **Radix UI**: Comprehensive set of low-level UI primitives
- **shadcn/ui**: Pre-built component library built on Radix UI
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

## Development Tools
- **Vite**: Fast frontend build tool with HMR
- **esbuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Static type checking
- **Drizzle Kit**: Database migration and introspection tool
- **Replit Integration**: Development environment plugins for Replit platform