# Heritage Boutique Hotel - Modern Hotel Website

A fully-featured, production-ready hotel website built with React, TypeScript, Tailwind CSS, and Express. Features booking functionality, room management, special offers, and administrative dashboard.

## 🏨 Project Overview

Heritage Boutique Hotel is a complete hotel website solution featuring:

- **Modern Hotel Website** with hero section, room showcase, and booking engine
- **Responsive Design** optimized for mobile, tablet, and desktop
- **Booking System** with real-time availability and reservation confirmation
- **Admin Dashboard** for managing bookings, rooms, and guests
- **SEO Optimized** with JSON-LD schema markup and meta tags
- **Accessibility First** using Headless UI and ARIA standards
- **Mock API** for search, reservations, and room management
- **Image Optimization** with lazy loading and responsive images

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS
- **React Router** - SPA routing
- **Radix UI** - Accessible component library
- **React Query** - Server state management
- **Framer Motion** - Animation library

### Backend
- **Express** - Node.js server framework
- **TypeScript** - Type-safe backend
- **Zod** - Schema validation

### Tools & Services
- **Vitest** - Unit testing
- **Prettier** - Code formatting
- **ESLint** - Code linting

## 📋 Features

### Guest-Facing Pages
- **Home** - Hero section, featured rooms, special offers, reviews, location map
- **Rooms** - Browse all rooms with search and filtering
- **Room Detail** - Full room information, gallery, amenities, booking form
- **Offers** - Special packages and promotions
- **Amenities** - Complete list of hotel facilities and services
- **Dining** - Restaurant information, menus, reservations
- **Events** - Hotel events and private event hosting
- **Local Guide** - Nearby attractions and neighborhood highlights
- **About** - Hotel history, team, awards
- **Contact** - Contact form, location map, FAQ
- **Booking Confirmation** - Booking details and next steps

### Admin Features
- **Dashboard** - Overview of bookings and metrics
- **Bookings Management** - View and manage reservations
- **Room Management** - Edit room details and availability
- **Guests Management** - Guest information and history
- **Reports** - Analytics and revenue reports
- **Settings** - Hotel configuration

### Core Components
- **Hero** - Full-screen hero with video support
- **BookingWidget** - Search form for available rooms (compact & modal variants)
- **RoomCard** - Room preview card with amenities
- **GalleryCarousel** - Image gallery with 360° support
- **OffersGrid** - Special offers display
- **ReviewsBlock** - Guest reviews with schema markup
- **MapSection** - Location map and contact info

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm 10.14+ (or npm/yarn)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open browser to http://localhost:5173
```

The app runs on a single port with both frontend and backend served together.

### Build & Deploy

```bash
# Build for production
pnpm build

# Start production server
pnpm start

# Run type checking
pnpm typecheck

# Run tests
pnpm test
```

## 📁 Project Structure

```
client/
├── pages/
│   ├── hotel/              # Hotel website pages
│   │   ├── Home.tsx
│   │   ├── Rooms.tsx
│   │   ├── RoomDetail.tsx
│   │   ├── Offers.tsx
│   │   ├── Amenities.tsx
│   │   ├── Dining.tsx
│   │   ├── Events.tsx
│   │   ├── LocalGuide.tsx
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   └── BookingConfirmation.tsx
│   ├── Dashboard/          # Admin pages
│   ├── Auth/               # Authentication pages
│   └── Onboarding/         # Onboarding flow
├── components/
│   ├── hotel/              # Hotel-specific components
│   │   ├── Hero.tsx
│   │   ├── BookingWidget.tsx
│   │   ├── RoomCard.tsx
│   │   ├── GalleryCarousel.tsx
│   │   ├── OffersGrid.tsx
│   │   ├── ReviewsBlock.tsx
│   │   └── MapSection.tsx
│   ├── ui/                 # Radix UI components
│   ├── Layout.tsx          # Main layout wrapper
│   └── DashboardLayout.tsx # Dashboard layout
├── lib/
│   ├── seo.ts              # SEO utilities
│   └── utils.ts            # Utility functions
├── App.tsx                 # Main app component & routing
├── main.tsx                # Entry point
└── global.css              # Global styles

server/
├── routes/
│   ├── rooms.ts            # Room API endpoints
│   ├── offers.ts           # Offers API endpoints
│   ├── search.ts           # Search API endpoint
│   ├── reservations.ts     # Booking API endpoint
│   ├── mock-data.ts        # Mock database
│   └── demo.ts
├── index.ts                # Express server setup
└── node-build.ts           # Build script

shared/
└── api.ts                  # Shared TypeScript types

public/
└── robots.txt

tailwind.config.ts          # Tailwind configuration
postcss.config.js           # PostCSS configuration
```

## 🔌 API Endpoints

### Rooms
```
GET /api/rooms           # Get all rooms
GET /api/rooms/:id       # Get single room
```

### Offers
```
GET /api/offers          # Get all special offers
```

### Search
```
GET /api/search?checkIn=DATE&checkOut=DATE&guests=NUMBER[&roomType=ID]
```

### Reservations
```
POST /api/reservations   # Create a booking
```

## 🗄️ Database Schema

### Rooms Table
```sql
CREATE TABLE rooms (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  max_guests INT NOT NULL,
  amenities JSON NOT NULL,
  images JSON NOT NULL,
  rating DECIMAL(2, 1) NOT NULL,
  reviews INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Reservations Table
```sql
CREATE TABLE reservations (
  id VARCHAR(36) PRIMARY KEY,
  confirmation_id VARCHAR(255) UNIQUE NOT NULL,
  room_id VARCHAR(36) NOT NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guest_name VARCHAR(255) NOT NULL,
  guest_email VARCHAR(255) NOT NULL,
  guest_phone VARCHAR(20) NOT NULL,
  guests_count INT NOT NULL,
  special_requests TEXT,
  total_price DECIMAL(10, 2) NOT NULL,
  status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'confirmed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (room_id) REFERENCES rooms(id),
  INDEX idx_check_in (check_in),
  INDEX idx_check_out (check_out),
  INDEX idx_guest_email (guest_email)
);
```

### Offers Table
```sql
CREATE TABLE offers (
  id VARCHAR(36) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  discount INT NOT NULL,
  valid_from DATE NOT NULL,
  valid_until DATE NOT NULL,
  room_types JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_valid_dates (valid_from, valid_until)
);
```

### Guests Table
```sql
CREATE TABLE guests (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address TEXT,
  preferences JSON,
  visit_count INT DEFAULT 1,
  total_spending DECIMAL(10, 2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email)
);
```

## 🌱 Sample Seed Data

### Rooms

```json
[
  {
    "id": "1",
    "name": "Deluxe City View Suite",
    "description": "Experience refined comfort in our Deluxe City View Suite, featuring a spacious king bed with premium Egyptian cotton linens...",
    "price": 350,
    "maxGuests": 2,
    "amenities": [
      "King Bed with Premium Linens",
      "Floor-to-Ceiling Windows with City View",
      "Marble Bathroom with Rainfall Shower",
      "Daily Gourmet Breakfast Included",
      "Free High-Speed Wi-Fi",
      "In-Room Climate Control",
      "Smart Television with Streaming",
      "Nightly Housekeeping Service"
    ],
    "images": ["https://images.pexels.com/photos/12277300/pexels-photo-12277300.jpeg"],
    "rating": 4.8,
    "reviews": 156
  },
  {
    "id": "2",
    "name": "Romantic River View Room",
    "description": "Indulge in romance with views of the historic riverfront...",
    "price": 280,
    "maxGuests": 2,
    "amenities": [
      "Queen Bed with Premium Bedding",
      "Private River View Balcony",
      "Complimentary Wine & Cheese",
      "Luxury Bath Products",
      "Free Wi-Fi",
      "Flat-Screen TV",
      "Mini Bar",
      "Turndown Service"
    ],
    "images": ["https://images.pexels.com/photos/6743737/pexels-photo-6743737.jpeg"],
    "rating": 4.7,
    "reviews": 103
  },
  {
    "id": "3",
    "name": "Family Suite",
    "description": "Ideal for families, our spacious Family Suite offers two separate bedroom areas...",
    "price": 450,
    "maxGuests": 4,
    "amenities": [
      "Two Queen Beds",
      "Living Area with Sofa Bed",
      "Two Full Bathrooms",
      "Kitchenette",
      "Family-Friendly Entertainment",
      "Extra Storage",
      "Daily Breakfast for Four",
      "Children's Welcome Gift"
    ],
    "images": ["https://images.pexels.com/photos/12277300/pexels-photo-12277300.jpeg"],
    "rating": 4.6,
    "reviews": 89
  }
]
```

### Offers

```json
[
  {
    "id": "1",
    "title": "Historic Heart Stay",
    "description": "Experience the soul of our historic city with complimentary local guided walking tours...",
    "discount": 15,
    "validFrom": "2024-01-01",
    "validUntil": "2024-12-31",
    "roomTypes": ["1", "2", "3"]
  },
  {
    "id": "2",
    "title": "Culinary Getaway",
    "description": "Indulge in our award-winning restaurant with a complimentary four-course tasting menu...",
    "discount": 20,
    "validFrom": "2024-02-01",
    "validUntil": "2024-12-31",
    "roomTypes": ["1", "2"]
  }
]
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md, lg)
- **Desktop**: > 1024px (xl, 2xl)

All components are built mobile-first and scale appropriately.

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Semantic HTML throughout
- ARIA labels and roles where needed
- Keyboard navigation support
- Focus indicators on all interactive elements
- Screen reader tested

## 🔒 Security

- No sensitive data stored in frontend
- Validation on both client and server
- CORS configured for API endpoints
- Environment variables for secrets
- Input sanitization on all forms

## 📊 SEO Features

- Meta tags for all pages (title, description, og:*)
- JSON-LD schema markup (Hotel, Room, Review, BreadcrumbList)
- Canonical URLs
- Sitemap ready
- Mobile-friendly
- Core Web Vitals optimized

## 🎨 Customization

### Change Hotel Name & Branding
Update in:
- `client/components/Layout.tsx` - Navigation brand
- `client/lib/seo.ts` - Hotel schema
- `client/pages/hotel/Home.tsx` - Hero content

### Update Colors
Edit `client/global.css` - CSS variables section:
```css
--primary: 217 100% 43%;
--secondary: 215 28% 17%;
```

### Add Custom Fonts
Update `client/global.css` - @import section

## 🚢 Deployment

### Netlify
```bash
pnpm build
# Deploy the dist/spa folder
```

### Vercel
```bash
pnpm build
# Deploy using Vercel CLI
```

### Traditional Server
```bash
pnpm build
pnpm start
# Runs on port 3000 by default
```

## 📝 Environment Variables

Create `.env` file:
```
VITE_API_URL=http://localhost:5173/api
```

## 🤝 Contributing

1. Create feature branch
2. Commit changes
3. Push to branch
4. Create Pull Request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🆘 Support

For issues or questions:
- Email: support@heritagehotel.com
- Phone: +1 (555) 123-4567
- Web: /contact

---

Built with ❤️ for modern hotels
