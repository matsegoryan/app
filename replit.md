# Apple Store Frontend Application

## Overview

This is a Vue 3-based e-commerce frontend application for an Apple Store. The application provides a modern shopping experience with product browsing, cart management, and favorites functionality. It connects to a REST API backend hosted on Render to fetch product data and images. The app features a clean, responsive design with TypeScript support and SCSS styling.

**Status:** ✅ **COMPLETED** - All requirements implemented and tested successfully

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Framework
- **Vue 3 with Composition API**: Chosen for its reactivity system, component-based architecture, and excellent TypeScript support
- **TypeScript**: Provides type safety and better developer experience with enhanced IDE support
- **Vite**: Modern build tool for fast development and optimized production builds

### State Management
- **Pinia**: Official Vue store library replacing Vuex, offering better TypeScript integration and simpler API
- **Store Structure**: Separate stores for products, cart, and favorites to maintain clean separation of concerns
- **Reactive State**: Computed properties for derived state like filtered products and cart totals

### Routing
- **Vue Router 4**: Client-side routing with history mode for clean URLs
- **Route Structure**: Home page, product details, cart, and favorites pages with parameterized routes for products

### Styling Architecture
- **SCSS**: CSS preprocessor for enhanced styling capabilities with variables and nesting
- **Component Scoping**: Modular CSS approach to prevent style conflicts
- **External Libraries**: Font Awesome for icons and Google Fonts for typography

### Data Layer
- **API Service**: Centralized service class for HTTP requests with error handling
- **Type Safety**: Strong typing for all API responses and data structures
- **Image Handling**: Dynamic image URL generation through the API service

### Component Architecture
- **Single File Components**: Vue SFC format combining template, script, and style
- **Composition API**: Modern Vue approach for better code organization and reusability
- **Props and Events**: Standard Vue communication patterns between components

## External Dependencies

### Backend API
- **Apple Store Backend**: Hosted on Render at `https://apple-store-backend.onrender.com`
- **Endpoints**: Products, categories, subcategories, and image serving
- **Data Format**: JSON responses with standardized product and category structures

### CDN Resources
- **Google Fonts**: Inter font family for consistent typography
- **Font Awesome**: Icon library for UI elements and visual indicators

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript Compiler**: Type checking and compilation
- **SCSS Processor**: Style preprocessing and compilation

### Runtime Libraries
- **Vue 3**: Core framework with reactivity and component system
- **Vue Router**: Client-side routing solution
- **Pinia**: State management library for Vue applications