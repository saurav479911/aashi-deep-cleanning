# Aashi Deep Cleaning Services

A premium, high-conversion, and SEO-optimized web application built for Aashi Deep Cleaning Services (serving Greater Noida, Noida, Delhi NCR, and Gurgaon). The project was recently migrated and modernized to provide a state-of-the-art cinematic user experience.

## 🚀 Tech Stack

- **Framework**: [Next.js 16.3](https://nextjs.org/) (App Router)
- **Library**: React 19.2
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Forms & Validation**: React Hook Form + Zod
- **API Integration**: Google Apps Script (for Contact Form submissions)

## ✨ Key Features

- **Modern Design System**: Features trending UI/UX elements like Glassmorphism (frosted glass headers), Aurora background gradients, and sophisticated card hover physics.
- **Dynamic Banners**: Cinematic, auto-playing Hero carousel and "Ken Burns" slow-zoom effects on all internal pages.
- **Performance Optimized**: Uses `.webp` format for all imagery and Next.js `<Image />` component for optimal Core Web Vitals.
- **Fully Responsive**: Flawless layout scaling across mobile, tablet, and ultra-wide desktop monitors.
- **SEO Ready**: Semantic HTML, dynamic routing, and optimized metadata to capture local service queries.

## 🛠️ Getting Started Locally

### Prerequisites
- Node.js (v20 or higher recommended)
- npm or yarn

### 1. Install Dependencies

```bash
# Using npm
npm install
```

### 2. Run the Development Server

```bash
# Start the Next.js development server
npm run dev
```

The application will start on `http://localhost:3000`. Any changes you make to the code in the `src/` directory will auto-reload in the browser.

### 3. Environment Variables
If required, copy the `.env.example` file to `.env.local` and add your specific API endpoints or secrets (such as the Google Apps Script Web App URL for the contact form).

## 📦 Building for Production

To create an optimized production build of the application:

```bash
npm run build
```

To start the production server:

```bash
npm run start
```

## 📁 Project Structure Overview

- `src/app/` - Next.js App Router pages and global CSS.
- `src/components/` - Reusable React components (UI, Layout, Sections).
- `src/data/` - Static JSON data (e.g., Services data).
- `public/` - Static assets, heavily optimized `.webp` images, and SVGs.
- `docs/` - Project documentation, QA audits, and testing matrices.
