# West LA Film Studios - Creative Community Platform

## Overview

West LA Film Studios is a modern full-stack web application for a creative film community platform. The application serves as a comprehensive hub for film creators, offering studio tours, membership management, equipment access, and community engagement features. Built with React on the frontend and Express.js on the backend, it provides a seamless experience for users to explore facilities, book tours, submit contact inquiries, and manage memberships.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/UI components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and dark theme support
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Component Structure**: Modular component architecture with reusable UI components

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful API endpoints for tours, contacts, and member management
- **Validation**: Zod schemas for request/response validation
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **Error Handling**: Centralized error handling middleware

### Data Storage Solutions
- **Database**: PostgreSQL configured with Drizzle ORM
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for rapid development
- **Connection**: Neon Database serverless PostgreSQL driver

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Member System**: Email-based member identification and check-in tracking

### Build and Development
- **Monorepo Structure**: Shared TypeScript schemas between frontend and backend
- **Development Server**: Vite dev server with Express middleware integration
- **Production Build**: Separate builds for client (Vite) and server (esbuild)
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database queries and schema management

### UI and Styling
- **Radix UI**: Headless UI primitives for accessibility and behavior
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography
- **React Icons**: Additional icon sets (Social media icons)

### Development Tools
- **Vite**: Fast build tool with hot module replacement
- **TypeScript**: Type safety across the entire stack
- **PostCSS**: CSS processing with Autoprefixer

### Third-party Integrations
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form handling with validation
- **Zod**: Schema validation for type-safe data handling
- **Date-fns**: Date manipulation and formatting utilities
- **Embla Carousel**: Carousel/slider functionality

### Hosting and Deployment
- **Replit**: Development and hosting platform with integrated tooling
- **Vite Plugin Runtime Error Modal**: Development error overlay
- **Cartographer**: Replit-specific development enhancement