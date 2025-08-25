# Kiki's Kart E-commerce Platform

## Overview

Kiki's Kart is a modern e-commerce website specializing in Indian ethnic fashion, particularly sarees and accessories. The platform embodies the tagline "Where Tradition Meets Trend" by combining traditional Indian fashion with contemporary web technologies. Built as a full-stack application, it features a React frontend with TypeScript, an Express.js backend, and PostgreSQL database integration through Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **Typography**: Playfair Display (serif) for headings, Inter (sans-serif) for body text
- **State Management**: Zustand for client-side state (cart, wishlist, mobile menu, search)
- **Routing**: Wouter for client-side routing
- **Data Fetching**: TanStack Query (React Query) for server state management
- **UI Components**: Radix UI primitives through shadcn/ui for accessible, customizable components

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for products, cart, wishlist, reviews, and newsletter
- **Session Management**: Session-based authentication for cart and wishlist functionality
- **Data Storage**: In-memory storage with interface abstraction for future database integration
- **Development**: Hot reload with Vite integration in development mode

### Database Schema Design
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Core Entities**:
  - Products: Hierarchical categorization (sarees/accessories with subcategories)
  - Cart Items: Session-based shopping cart with quantity management
  - Wishlist Items: User favorite products tracking
  - Reviews: Customer feedback with ratings and location data
  - Newsletter Subscribers: Email marketing list
  - Users: Authentication system (prepared but not actively used)

### Product Categorization System
- **Primary Categories**: Sarees and Accessories
- **Saree Subcategories**: Silk, Cotton, Handloom, Festive
- **Accessory Subcategories**: Jumkas, Invisible Chains, Hair Clips, Bands
- **Product Features**: Pricing, ratings, availability, bestseller status, and tagging system

### Responsive Design Strategy
- **Mobile-First**: Tailwind CSS breakpoints for responsive layouts
- **Component Adaptation**: Mobile-optimized navigation with hamburger menu
- **Touch-Friendly**: Appropriate touch targets and gesture support
- **Performance**: Optimized images and lazy loading considerations

### Development Workflow
- **Build Process**: Vite for frontend bundling, esbuild for backend compilation
- **Development Server**: Integrated Vite dev server with Express backend proxy
- **Type Safety**: Shared TypeScript schemas between frontend and backend
- **Asset Management**: Static asset serving with proper path resolution

## External Dependencies

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with custom color palette
- **Radix UI**: Headless UI components for accessibility and customization
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Playfair Display and Inter font families

### State and Data Management
- **TanStack Query**: Server state synchronization and caching
- **Zustand**: Lightweight state management for client-side state
- **React Hook Form**: Form handling with validation

### Development and Build Tools
- **Vite**: Fast development server and build tool
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast JavaScript/TypeScript bundler for production builds

### Database and ORM
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL support
- **Neon Database**: Serverless PostgreSQL database provider (configured but not actively used in current implementation)

### Validation and Utilities
- **Zod**: Schema validation library integrated with Drizzle
- **clsx/tailwind-merge**: Utility for conditional CSS class composition
- **date-fns**: Date manipulation and formatting library

### Replit Integration
- **Replit Development Tools**: Custom vite plugins for Replit environment optimization
- **Runtime Error Overlay**: Development debugging assistance