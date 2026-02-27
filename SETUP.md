# 🚀 Setup & Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download](https://git-scm.com/)

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React & React DOM
- TypeScript
- Vite
- TailwindCSS
- Lucide React (icons)
- Framer Motion (animations)
- React Router
- Zustand (state management)
- And more...

### 2. Start Development Server

```bash
npm run dev
```

The application will start at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### 4. Preview Production Build

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Environment Setup (Optional)

Create a `.env` file in the root directory for environment variables:

```env
VITE_API_URL=http://localhost:5000
VITE_CAMPUS_DOMAIN=@college.edu
```

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, Vite will automatically use the next available port.

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
The current lint errors are expected as dependencies need to be installed. They will resolve after running `npm install`.

## Next Steps

1. Install dependencies: `npm install`
2. Start the dev server: `npm run dev`
3. Open browser to `http://localhost:3000`
4. Register a new account
5. Explore the unique features!

## Features to Test

- ✅ QR Code Authentication
- ✅ AR Product Preview
- ✅ Live Crafting Streams
- ✅ Campus Map Integration
- ✅ Skill Exchange
- ✅ Product Marketplace
- ✅ Social Features

## Development Tips

- Hot Module Replacement (HMR) is enabled
- TypeScript strict mode is on
- TailwindCSS JIT mode for fast styling
- React Fast Refresh for instant updates

Enjoy building with CampusCraft Hub! 🎨
