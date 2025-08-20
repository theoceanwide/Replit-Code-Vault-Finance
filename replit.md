# Vault Finance - Commercial Lending Marketplace

## Overview

Vault Finance is a B2B commercial lending marketplace that connects commercial borrowers with institutional lenders through an intelligent matching platform. The application facilitates the entire lending process from initial application through document management and deal closure, targeting enterprise-level users in the commercial real estate and business finance sectors.

The platform serves two primary user types: borrowers seeking commercial loans (acquisition, refinancing, construction, SBA loans, working capital) and lenders (banks, credit unions, private lenders) looking for qualified investment opportunities. The system uses sophisticated matching algorithms to pair borrowers with suitable lenders based on loan criteria, risk profiles, and institutional preferences.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built with React 18 using TypeScript and Vite as the build tool. The UI layer leverages shadcn/ui components built on top of Radix UI primitives, providing a professional, accessible component library. Styling is handled through Tailwind CSS with a custom design system featuring financial industry-appropriate colors and typography (Inter font family).

The routing system uses Wouter for lightweight client-side navigation, with conditional route rendering based on authentication status. State management is handled through TanStack Query (React Query) for server state and React Hook Form with Zod validation for form handling.

Key architectural decisions include:
- Component-based architecture with reusable UI primitives
- TypeScript for type safety across the entire application
- Custom CSS variables for consistent theming
- Responsive design patterns for desktop, tablet, and mobile support

### Backend Architecture
The server-side implementation uses Express.js with TypeScript, configured as an ESM application. The architecture follows a layered approach with clear separation between routes, business logic, and data access.

Authentication is handled through Replit's OpenID Connect integration with session management via express-session and PostgreSQL session storage. The system supports role-based access control with user types (borrower, lender, admin).

The API layer is RESTful with dedicated endpoints for:
- User authentication and profile management
- Borrower application processing
- Lender onboarding and profile management
- File upload and document management
- Matching algorithm execution
- Contact form submissions

### Data Storage Solutions
The application uses PostgreSQL as the primary database with Drizzle ORM for type-safe database operations. The database schema supports the core business entities:

- Users table (mandatory for Replit Auth integration)
- Sessions table for authentication state
- Borrower applications with comprehensive loan details
- Lender profiles with investment criteria and preferences
- Matches table for algorithm-generated borrower-lender pairs
- Contact submissions for lead generation
- Uploaded files metadata with Box.com integration

Schema design prioritizes data integrity with proper foreign key relationships and includes audit fields (createdAt, updatedAt) for tracking record lifecycle.

### Authentication and Authorization
The system implements OpenID Connect through Replit's authentication service, providing secure user authentication with session-based state management. User sessions are stored in PostgreSQL with configurable TTL (Time To Live) settings.

Authorization is role-based with three primary user types:
- Borrowers: Can submit applications, upload documents, view matches
- Lenders: Can review applications, manage investment criteria, access portfolio tools
- Admins: Full system access for user and platform management

Session security includes HTTP-only cookies, secure transmission, and automatic session expiration handling.

## External Dependencies

### Third-Party Services
**Box.com Integration**: Enterprise-grade document storage and management through Box Node SDK. Provides secure file upload, folder organization per user, shared link generation, and document access controls. This integration ensures GDPR and SOX compliance for sensitive financial documents.

**Neon Database**: Serverless PostgreSQL hosting with connection pooling and automatic scaling. Chosen for its compatibility with edge deployments and built-in security features.

**Replit Authentication**: OpenID Connect provider for user authentication, eliminating the need for custom auth implementation while providing enterprise-grade security.

### Development Dependencies
**Vite**: Build tool and development server with hot module replacement and optimized production builds. Includes Replit-specific plugins for development environment integration.

**Drizzle Kit**: Database migration and schema management tool that works seamlessly with the PostgreSQL setup.

**TanStack Query**: Server state management with automatic caching, background refetching, and optimistic updates for improved user experience.

**React Hook Form + Zod**: Form handling with client-side validation using schema-first approach for type safety and consistent validation rules.

### UI and Styling Dependencies
**Tailwind CSS**: Utility-first CSS framework with custom configuration for the Vault Finance design system.

**Radix UI**: Headless component library providing accessible, customizable primitives for complex UI components.

**Lucide React**: Icon library providing consistent iconography throughout the application.

**Class Variance Authority**: Utility for creating variant-based component APIs with TypeScript support.

The architecture prioritizes security, scalability, and maintainability while providing a professional user experience suitable for enterprise financial services. The technology stack supports both rapid development and production deployment with proper separation of concerns and clear data flow patterns.