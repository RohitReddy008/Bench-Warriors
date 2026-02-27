# 🎨 CampusCraft Hub - NHCE Campus-Exclusive E-Commerce Platform

A unique, secure marketplace built specifically for New Horizon College of Engineering student creators to showcase, sell, and stream their crafts, art, and products within the college ecosystem.

## 🌟 Unique Features (Competition Differentiators)

### 1. **AR Product Preview** 🔮
- View products in your dorm room using WebXR/AR technology
- See how crafts look in your space before buying
- Interactive 3D product visualization

### 2. **Live Crafting Streams** 📹
- Watch creators make products in real-time
- Interactive live sessions with Q&A
- Learn techniques from fellow students
- Build trust through transparency

### 3. **Campus Map Integration** 🗺️
- Find sellers' workshop locations on interactive campus map
- Navigate to pickup points easily
- Discover nearby creators
- Real-time location updates

### 4. **Skill Exchange Marketplace** 🔄
- Trade skills for products (barter system)
- Offer services in exchange for crafts
- Build a collaborative campus economy
- Skill-based matching algorithm

### 5. **QR-Based Campus Verification** 🎫
- Scan campus ID for instant verification
- Ensures platform exclusivity to verified students
- Secure authentication system
- Prevents unauthorized access

### 6. **Social Trading Feed** 📱
- Instagram-like product discovery
- Follow favorite creators
- Like, share, and comment on products
- Trending products algorithm

### 7. **Escrow Payment System** 💰
- Secure payment holding
- Dispute resolution mechanism
- Buyer and seller protection
- Automated release on confirmation

### 8. **Creator Reputation & Badges** 🏆
- Gamified seller profiles
- Earn badges for quality and reliability
- Reputation scoring system
- Top creator leaderboards

## 🚀 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Routing**: React Router v6
- **Styling**: TailwindCSS + Custom Design System
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **State Management**: Zustand
- **API Calls**: Axios + TanStack Query
- **Forms**: React Hook Form + Zod
- **Build Tool**: Vite
- **Maps**: Leaflet + React Leaflet
- **QR Code**: html5-qrcode + qrcode.react
- **Real-time**: Socket.io Client

## � Quick Start

### Prerequisites
- Node.js 18+ and npm
- Modern web browser with WebXR support (for AR features)
- Google Maps API Key (for campus map feature)
- MongoDB Atlas account (free tier available)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd campus-craft-hub

# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..

# Set up environment variables
cp .env.example .env
cp server/.env.example server/.env

# Edit .env files with your credentials
# Frontend (.env):
# - VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
# - VITE_API_URL=http://localhost:5000/api
#
# Backend (server/.env):
# - MONGODB_URI=your_mongodb_connection_string
# - JWT_SECRET=your_jwt_secret

# Start backend server (in one terminal)
cd server
npm run dev

# Start frontend (in another terminal)
npm run dev
```

Visit `http://localhost:3001` to see the application.

### Database Setup

See [DATABASE_SETUP.md](./DATABASE_SETUP.md) for detailed MongoDB Atlas setup instructions.

### Getting a Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Maps JavaScript API**
4. Create credentials (API Key)
5. Add the API key to your `.env` file

## �📦 Installation

### Prerequisites
- Node.js 18+ and npm/yarn
- Git

### Setup Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd campus-craft-hub
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:3000
```

## 🎯 Project Structure

```
campus-craft-hub/
├── src/
│   ├── components/          # Reusable UI components
│   │   └── Layout.tsx       # Main layout with navigation
│   ├── pages/               # Page components
│   │   ├── HomePage.tsx     # Landing page
│   │   ├── LoginPage.tsx    # Authentication
│   │   ├── RegisterPage.tsx # User registration
│   │   ├── MarketplacePage.tsx    # Product listings
│   │   ├── ProductPage.tsx        # Product details
│   │   ├── ProfilePage.tsx        # User profiles
│   │   ├── CreateProductPage.tsx  # Product creation
│   │   ├── LiveStreamsPage.tsx    # Live crafting streams
│   │   ├── CampusMapPage.tsx      # Campus map integration
│   │   ├── SkillExchangePage.tsx  # Skill trading
│   │   └── DashboardPage.tsx      # Seller dashboard
│   ├── store/               # State management
│   │   └── authStore.ts     # Authentication state
│   ├── lib/                 # Utilities
│   │   └── utils.ts         # Helper functions
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── package.json             # Dependencies
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
└── tsconfig.json            # TypeScript configuration
```

## 🎨 Features Overview

### For Buyers
- Browse products by category
- Search and filter functionality
- AR preview before purchase
- View seller profiles and ratings
- Secure checkout with escrow
- Track orders
- Rate and review products
- Follow favorite creators

### For Sellers
- Easy product listing
- Upload multiple images
- Set pricing and categories
- Manage inventory
- Track sales analytics
- Live streaming capabilities
- Respond to buyer inquiries
- Build reputation through badges

### For the Community
- Skill exchange platform
- Campus map for discovery
- Social features (likes, comments, shares)
- Live crafting tutorials
- Creator spotlights
- Trending products

## 🔐 Security Features

1. **Campus Email Verification**
   - Only verified students can access
   - Email domain validation

2. **QR Code Authentication**
   - Scan campus ID for instant verification
   - Secure token-based system

3. **Escrow System**
   - Payment protection for both parties
   - Dispute resolution

4. **Secure Sessions**
   - JWT-based authentication
   - Persistent login with secure storage

## 🎓 Use Cases

1. **Art Students** - Sell paintings, sketches, digital art
2. **Fashion Design** - Custom clothing, accessories, jewelry
3. **Engineering** - 3D printed items, electronics projects
4. **Craft Enthusiasts** - Handmade items, pottery, macrame
5. **Photography** - Prints, custom photo sessions
6. **Digital Creators** - Graphic design, video editing services

## 🌈 Unique Selling Points

### Why CampusCraft Hub Stands Out:

1. **Campus-Exclusive** - Creates a trusted, closed ecosystem
2. **AR Integration** - See before you buy with augmented reality
3. **Live Streaming** - Watch products being made in real-time
4. **Skill Barter** - Trade skills instead of just money
5. **Location-Based** - Find creators on campus easily
6. **Social Features** - Instagram-like discovery experience
7. **Gamification** - Badges and reputation system
8. **Secure Escrow** - Protected transactions

## 📱 Responsive Design

- Mobile-first approach
- Tablet optimized
- Desktop enhanced
- Touch-friendly interfaces
- Adaptive layouts

## 🔮 Future Enhancements

- [ ] Mobile app (React Native)
- [ ] Push notifications
- [ ] In-app messaging
- [ ] Video product demos
- [ ] AI-powered recommendations
- [ ] Multi-campus support
- [ ] Cryptocurrency payments
- [ ] NFT integration for digital art
- [ ] Workshop booking system
- [ ] Collaborative projects marketplace

## 🤝 Contributing

This project was built for a vibethon competition. Contributions, issues, and feature requests are welcome!

## 📄 License

MIT License - feel free to use this project for educational purposes.

## 👥 Team

Built with ❤️ for the campus creator community

## 🎯 Competition Highlights

**What makes this unique for the competition:**

1. **AR Preview** - Not just images, see products in your space
2. **Live Streams** - Transparency and trust through real-time creation
3. **Campus Map** - Physical discovery meets digital marketplace
4. **Skill Exchange** - Beyond money, trade what you know
5. **QR Verification** - Instant, secure campus-only access
6. **Social Feed** - Discovery through community engagement
7. **Escrow System** - Enterprise-grade security for students
8. **Gamification** - Badges and reputation drive quality

## 🚀 Quick Start Guide

### For First-Time Users:

1. **Register** with your campus email
2. **Verify** using QR code scanner (optional)
3. **Browse** the marketplace
4. **Use AR** to preview products
5. **Watch** live crafting streams
6. **Buy** or trade skills
7. **Rate** your experience

### For Sellers:

1. **Create** your profile
2. **List** your first product
3. **Enable AR** for better visibility
4. **Go Live** to showcase your process
5. **Build** your reputation
6. **Earn** badges
7. **Grow** your campus business

## 📞 Support

For issues or questions, please open an issue in the repository.

---

**Built for creators, by creators. Welcome to CampusCraft Hub!** 🎨✨
