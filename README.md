
# ClearPay — Modern Fintech Website

A responsive, multi-page fintech website designed for a fictional financial technology company, combining a premium visual identity with interactive functionality, accessibility, and modern front-end development practices.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)

## Live Demo

[View ClearPay Live Website](https://clearpay-aotg.netlify.app/)

## Project Preview

### Light Mode

![ClearPay Homepage Light Mode](./screenshots/home-light.png)

### Dark Mode

![ClearPay Homepage Dark Mode](./screenshots/home-dark.png)

### Interactive Pricing Calculator

![ClearPay Pricing Calculator](./screenshots/pricing-calculator.png)

## Project Overview

ClearPay is a fictional fintech website developed as a demo project during my Frontend Development Internship at Appverse Technologies.

The project demonstrates how modern front-end technologies can be combined to create a responsive, accessible, interactive, and visually consistent digital experience.

The design focuses on simplicity, financial transparency, usability, and a premium brand identity.

## Pages

| Page | Description |
| --- | --- |
| Home | Brand introduction, benefits, service overview, pricing preview, and FAQs |
| Products | Dynamically filterable financial products and features |
| Plans | Pricing plans, real-time pricing calculator, and plan comparison table |
| Contact | Accessible contact form with client-side validation |
| 404 | Custom page for invalid routes |

## Key Features

### Responsive Design

- Mobile-first responsive layouts
- Designed to support viewport widths from 320px to 2560px
- CSS Grid and Flexbox
- Responsive typography and spacing
- Accessible mobile navigation

### Interactive Pricing Calculator

- Real-time monthly cost calculations
- Adjustable monthly transaction volume
- Adjustable number of transactions
- Dynamic pricing plan selection
- Optional advanced analytics add-on
- Detailed monthly cost breakdown
- Synchronised pricing cards and calculator
- Reusable calculation utilities

### Filterable Products

- Dynamic category-based filtering
- React state-driven rendering
- Accessible filter controls
- Dynamic results count
- Empty-state handling

### Light and Dark Mode

- Theme switching across all pages
- Persistent theme preferences using localStorage
- CSS custom properties for theme management
- Consistent design tokens across both themes

### Contact Form

- Client-side form validation
- Accessible labels and error messages
- Dynamic validation feedback
- Submission confirmation
- Keyboard-friendly interaction

The contact form is a front-end demonstration and does not send data to a backend.

### Animations and Micro-interactions

- IntersectionObserver-based scroll reveal animations
- Floating hero card animation
- Interactive buttons and cards
- Smooth visual transitions
- Reduced-motion support
- Reusable procedurally generated SVG ribbon inspired by financial security patterns

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface |
| JavaScript ES6+ | Application logic and interactivity |
| Vite | Development environment and production build |
| Tailwind CSS | Responsive styling and utility classes |
| CSS3 | Design tokens, animations, and custom styling |
| React Router | Client-side navigation |
| Lucide React | Interface icons |
| IntersectionObserver API | Scroll-based animations |
| localStorage | Persistent theme preferences |
| Git and GitHub | Version control |
| Netlify | Hosting and continuous deployment |

## Design System

ClearPay uses a custom design token system based on CSS custom properties, integrated with Tailwind CSS.

The design system provides consistent:

- Colour palettes
- Typography
- Spacing
- Border radii
- Surface colours
- Shadows
- Transitions
- Light and dark themes

### Brand Colours

| Colour | Hex | Purpose |
| --- | --- | --- |
| Midnight Navy | #142D40 | Brand identity and primary actions |
| Ocean Blue | #27658A | Primary accent |
| Sage Green | #445A4E | Secondary accent |
| Warm Ivory | #F3F1E9 | Light background |
| Soft Ivory | #FCFBF7 | Light surface |
| Deep Navy | #101C25 | Dark background |
| Steel Blue | #78B2D3 | Dark mode accent |

Typography: Manrope.

The signature engraved SVG ribbon creates a consistent visual identity inspired by guilloché patterns traditionally found in banknotes and financial documents.

## Project Architecture

The application follows a modular, component-based architecture with separation of concerns.

```text
clearpay/
├── public/
│   ├── _redirects
│   ├── robots.txt
│   └── favicon.svg
├── screenshots/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

### Architecture Principles

- Reusable UI components
- Separation of presentation and business logic
- Centralised pricing and product data
- Custom hooks for reusable React behaviour
- Utility functions for independent calculations
- Shared state between related components
- Consistent styling through design tokens

## React Concepts Applied

- Functional components
- Props and component composition
- State management with useState
- Side effects with useEffect
- DOM references with useRef
- Unique accessible identifiers with useId
- Custom React hooks
- Lifting state up
- Controlled form components
- Derived state
- Conditional rendering
- Dynamic list rendering
- Event handling

## Accessibility

Accessibility was considered throughout the development process.

Implemented practices include:

- Semantic HTML5 elements
- Logical heading hierarchy
- Keyboard-accessible controls
- Visible focus indicators
- Skip-to-content navigation
- Accessible mobile navigation dialog
- Form labels and validation feedback
- ARIA attributes where appropriate
- Live regions for dynamic feedback
- Alternative text for meaningful images
- Decorative graphics hidden from assistive technologies
- Reduced-motion support
- Accessible colour contrast considerations

## Performance and Lighthouse

The project uses several performance-conscious techniques:

- Optimised WebP imagery
- Production bundling with Vite
- Lightweight SVG graphics
- Reusable components
- CSS-based animations
- Native browser APIs
- Optimised font loading

### Lighthouse Results

Initial production audit:

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| Home | 95 | 100 | 100 | 83 |
| Products | Pending | Pending | Pending | Pending |
| Plans | Pending | Pending | Pending | Pending |
| Contact | Pending | Pending | Pending | Pending |

SEO improvements have been implemented following the initial audit. Final Lighthouse results will be updated after testing the latest deployment.

## Testing

The project testing process includes:

- ESLint code quality checks
- Production build verification
- Responsive viewport testing
- Keyboard navigation testing
- Lighthouse audits
- Pricing calculator verification
- Product filtering
- Contact form validation
- Theme persistence
- Client-side routing
- Direct-route refresh testing

## Getting Started

### Prerequisites

- Node.js compatible with the project's Vite version
- npm
- Git

### Installation

Clone the repository using its GitHub URL.

Navigate to the project directory:

```bash
cd clearpay
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Code Quality

Run ESLint:

```bash
npm run lint
```

### Production Build

Generate an optimised production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

The project is deployed on Netlify using continuous deployment from GitHub.

Deployment configuration:

| Setting | Value |
| --- | --- |
| Build command | npm run build |
| Publish directory | dist |

The public/_redirects file provides SPA routing support:

```text
/* /index.html 200
```

This allows users to access and refresh individual routes directly.

## Learning Outcomes

Through this project, I developed and strengthened my understanding of:

- Building complete multi-page React applications
- Designing scalable component architectures
- Implementing interactive financial calculations
- Managing shared and derived React state
- Creating reusable custom hooks and utility functions
- Developing responsive design systems
- Implementing accessibility best practices
- Optimising front-end performance
- Testing and deploying production applications

## Project Information

- Project: ClearPay Responsive Multi-Page Website
- Program: Frontend Development Internship
- Organisation: Appverse Technologies
- Phase: Web Foundations and JavaScript Mastery
- Focus: CSS Layout, Responsive Design, and Animation
- Year: 2026

## Author

**Delaram Farzad**

Front-End Developer

[GitHub](https://github.com/delaramfarzad9) |
[Portfolio](https://dela-codes.vercel.app/)

## Disclaimer

ClearPay is a fictional educational fintech project. It does not provide real financial services, process payments, or collect actual financial information.
