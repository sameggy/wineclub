# Wine Tasting Club Community Portal

A community portal for wine tasting club members to discover events, register for tastings, and share their wine tasting experiences.

## Features

- **Event Dashboard**: View all upcoming and past wine tasting events
- **Event Details**: See detailed information about each tasting session including region, date, and location
- **Wine Catalog**: Browse 5 curated wines per event with detailed information
- **Registration**: Join or leave upcoming tasting events
- **Tasting Notes**: Record your personal tasting notes and ratings for each wine
- **Regional Focus**: Each event focuses on wines from a specific region (Bordeaux, Tuscany, Napa Valley, etc.)

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite with better-sqlite3
- **UI**: React with Server and Client Components

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd wineclub
```

2. Install dependencies:
```bash
npm install
```

3. Seed the database with sample data:
```bash
npx tsx lib/seed.ts
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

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
