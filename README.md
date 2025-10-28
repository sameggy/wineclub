# Wine Tasting Club Community Portal

A production-ready community portal for wine tasting club members to discover events, register for tastings, and share their wine tasting experiences.

## Features

- **User Authentication**: Secure login and signup with hashed passwords
- **Event Dashboard**: View all upcoming and past wine tasting events
- **Event Details**: See detailed information about each tasting session including region, date, and location
- **Wine Catalog**: Browse 5 curated wines per event with detailed information
- **Event Registration**: Join or leave upcoming tasting events
- **Private Tasting Notes**: Record your personal tasting notes and ratings for each wine (only you can see your notes)
- **Regional Focus**: Each event focuses on wines from a specific region (Bordeaux, Tuscany, Napa Valley, etc.)
- **Persistent Data**: All data stored in Vercel Postgres (cloud database)

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Vercel Postgres (PostgreSQL)
- **Authentication**: NextAuth.js
- **UI**: React with Server and Client Components

## Deployment to Vercel (Recommended)

### 1. Fork and Connect Repository
- Push your code to GitHub
- Go to [vercel.com](https://vercel.com) and sign in
- Click "Add New..." → "Project"
- Import your GitHub repository

### 2. Set Up Vercel Postgres
- In your Vercel project dashboard, go to the "Storage" tab
- Click "Create Database" → Select "Postgres"
- Click "Create" (this will automatically set all POSTGRES_* environment variables)

### 3. Add Environment Variables
In your Vercel project settings, add these environment variables:

```bash
# NextAuth Secret (generate with: openssl rand -base64 32)
NEXTAUTH_SECRET=your-random-secret-key-here

# NextAuth URL (automatically set by Vercel, but you can override)
NEXTAUTH_URL=https://your-project-name.vercel.app
```

### 4. Seed the Database
After deployment, run the seed script:
- Go to your Vercel project dashboard
- Navigate to "Settings" → "Functions"
- Or use Vercel CLI: `vercel env pull` then `npx tsx lib/seed-postgres.ts`
- Alternatively, create a one-time API route to seed data

### 5. Access Your App
- Visit your deployed URL
- Sign in with demo credentials:
  - Email: `john@wineclub.com` or `sarah@wineclub.com`
  - Password: `password123`
- Or create a new account!

## Local Development

### Prerequisites

- Node.js 18+ and npm
- A Vercel account (for Postgres database)

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd wineclub
```

2. Install dependencies:
```bash
npm install --legacy-peer-deps
```

3. Set up Vercel Postgres locally:
```bash
# Install Vercel CLI
npm i -g vercel

# Link to your Vercel project
vercel link

# Pull environment variables (includes database credentials)
vercel env pull .env.local
```

4. Add NextAuth secret to `.env.local`:
```bash
# Generate a secret
openssl rand -base64 32

# Add to .env.local
NEXTAUTH_SECRET=<your-generated-secret>
NEXTAUTH_URL=http://localhost:3000
```

5. Seed the database:
```bash
npx tsx lib/seed-postgres.ts
```

6. Run the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) and sign in!

## Project Structure

```
wineclub/
├── app/
│   ├── api/              # API routes
│   │   ├── events/       # Event management endpoints
│   │   ├── members/      # Member endpoints
│   │   └── tasting-notes/# Tasting notes endpoints
│   ├── events/           # Event pages
│   │   └── [id]/         # Dynamic event detail page
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Dashboard (home page)
├── lib/
│   ├── db.ts             # Database connection and schema
│   ├── seed.ts           # Database seeding script
│   └── types.ts          # TypeScript type definitions
└── wineclub.db           # SQLite database file
```

## Database Schema

### Members
- User information and authentication

### Events
- Wine tasting event details
- Region, date, location information

### Wines
- Wine details per event
- Winery, vintage, varietal information

### Event Registrations
- Track which members are attending which events

### Tasting Notes
- Member notes and ratings for each wine

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Sample Data

The application comes with pre-seeded sample data including:
- 3 upcoming events (Bordeaux, Tuscany, Napa Valley)
- 5 wines per event with detailed descriptions
- 1 sample member account

## Features in Detail

### Dashboard
- Displays all events organized by upcoming and past
- Shows registration status for each event
- Quick navigation to event details

### Event Detail Page
- Complete event information
- Register/Unregister functionality
- List of all wines being tasted
- Add/edit personal tasting notes
- Rate wines (1-5 stars)

### Tasting Notes
- Rich text notes for each wine
- Star rating system
- Persistent storage per member/wine combination
- Edit existing notes

## Future Enhancements

Potential features for future development:
- User authentication and login
- Member profiles
- Event creation and management
- Wine photo uploads
- Social features (comments, likes)
- Export tasting notes
- Event notifications
- Calendar integration

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
