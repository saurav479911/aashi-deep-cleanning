# 🛠️ Project Setup & Installation Guide

Welcome to the **Aashi Deep Cleaning Services** web application repository. This document outlines the step-by-step process for developers or server administrators to configure, install, and run this application in a local or production environment.

## 📋 Prerequisites

Before you begin, ensure your local development machine has the following installed:
1. **Node.js**: Version `20.0.0` or higher is recommended. Download it from [nodejs.org](https://nodejs.org/).
2. **Package Manager**: `npm` (comes with Node.js) or `yarn`/`pnpm`.
3. **Git**: To clone the repository.

---

## 💻 Local Development Setup

### 1. Clone the Repository
Clone the repository to your local machine and navigate into the project directory:
```bash
git clone <your-repository-url>
cd aashi-deep-cleanning/next-app
```

### 2. Install Dependencies
Install all the required packages (Next.js, React, Tailwind CSS, Lucide Icons, etc.):
```bash
npm install
# or
yarn install
```

### 3. Configure Environment Variables
This project requires environment variables to function correctly (especially the Contact Form integration).
1. Create a `.env.local` file in the root of the project (`next-app/`).
2. If you are using the Google Apps Script integration for the contact form, add your Web App URL to this file. 
*(If you do not have it, refer to your deployment notes or team lead).*

### 4. Start the Development Server
Run the local development server with Hot Module Replacement (HMR):
```bash
npm run dev
# or
yarn dev
```

Open your browser and navigate to **[http://localhost:3000](http://localhost:3000)**.
Any changes you make to the source code will instantly update in the browser.

---

## 🚀 Building for Production

When you are ready to deploy the application or test the fully optimized build locally, you need to compile the Next.js application.

### 1. Build the Application
This command generates the static HTML, CSS, and optimizes all images/assets:
```bash
npm run build
```

### 2. Start the Production Server
Once the build is complete, you can start the optimized production server:
```bash
npm run start
```
The optimized production build will now run on `http://localhost:3000`.

---

## ☁️ Deployment (Vercel/Host)

Since this project is built with Next.js, the easiest and most performant way to deploy it is via **Vercel**.

1. Create an account on [Vercel](https://vercel.com).
2. Connect your GitHub/GitLab repository.
3. Select this project directory.
4. **Important**: Add your environment variables in the Vercel dashboard before hitting Deploy.
5. Click **Deploy**. Vercel will automatically run `npm run build` and host the application globally.

---

## 📂 Understanding the Codebase
- `src/app/`: Contains the Next.js App Router logic (Pages, Layouts, API Routes).
- `src/components/`: Modular React components (UI elements, headers, footers).
- `public/`: Static assets. Images are located in `public/images/` (Strictly use `.webp` format for performance).
- `docs/`: Technical documentation, QA matrices, and audit logs from the development phase.
