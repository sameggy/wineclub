import db, { initDatabase, generateId } from './db';

export function seedDatabase() {
  // Initialize schema
  initDatabase();

  // Check if we already have data
  const existingEvents = db.prepare('SELECT COUNT(*) as count FROM events').get() as { count: number };
  if (existingEvents.count > 0) {
    console.log('Database already seeded');
    return;
  }

  // Create a sample member
  const memberId = generateId();
  db.prepare(`
    INSERT INTO members (id, name, email)
    VALUES (?, ?, ?)
  `).run(memberId, 'John Wine Lover', 'john@wineclub.com');

  // Create upcoming events
  const upcomingEvents = [
    {
      id: generateId(),
      title: 'Bordeaux Excellence',
      description: 'Explore the finest wines from Bordeaux region',
      region: 'Bordeaux, France',
      date: new Date('2025-11-15T18:00:00').toISOString(),
      location: 'Wine Club House',
    },
    {
      id: generateId(),
      title: 'Tuscan Treasures',
      description: 'Discover the rich flavors of Tuscany',
      region: 'Tuscany, Italy',
      date: new Date('2025-12-05T19:00:00').toISOString(),
      location: 'Wine Club House',
    },
    {
      id: generateId(),
      title: 'Napa Valley Classics',
      description: 'Premium selections from California\'s wine country',
      region: 'Napa Valley, USA',
      date: new Date('2026-01-20T18:30:00').toISOString(),
      location: 'Downtown Tasting Room',
    },
  ];

  // Insert events and wines
  upcomingEvents.forEach((event) => {
    db.prepare(`
      INSERT INTO events (id, title, description, region, date, location)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(event.id, event.title, event.description, event.region, event.date, event.location);

    // Add 5 wines for each event
    const wines = generateWinesForRegion(event.region, event.id);
    wines.forEach((wine) => {
      db.prepare(`
        INSERT INTO wines (id, name, winery, vintage, varietal, description, event_id)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(wine.id, wine.name, wine.winery, wine.vintage, wine.varietal, wine.description, wine.event_id);
    });
  });

  console.log('Database seeded successfully!');
}

function generateWinesForRegion(region: string, eventId: string) {
  const bordeauxWines = [
    {
      id: generateId(),
      name: 'Château Margaux',
      winery: 'Château Margaux',
      vintage: '2015',
      varietal: 'Cabernet Sauvignon Blend',
      description: 'Elegant and refined, with notes of blackcurrant and cedar',
      event_id: eventId,
    },
    {
      id: generateId(),
      name: 'Château Latour',
      winery: 'Château Latour',
      vintage: '2016',
      varietal: 'Cabernet Sauvignon',
      description: 'Powerful and structured with dark fruit and tobacco',
      event_id: eventId,
    },
    {
      id: generateId(),
      name: 'Château Haut-Brion',
      winery: 'Château Haut-Brion',
      vintage: '2014',
      varietal: 'Merlot Blend',
      description: 'Smooth and complex with earthy undertones',
      event_id: eventId,
    },
    {
      id: generateId(),
      name: 'Château Palmer',
      winery: 'Château Palmer',
      vintage: '2017',
      varietal: 'Merlot-Cabernet Blend',
      description: 'Velvety texture with floral and berry notes',
      event_id: eventId,
    },
    {
      id: generateId(),
      name: 'Château Pichon Baron',
      winery: 'Château Pichon Baron',
      vintage: '2018',
      varietal: 'Cabernet Sauvignon',
      description: 'Bold and expressive with layers of dark fruit',
      event_id: eventId,
    },
  ];

  const tuscanWines = [
    {
      id: generateId(),
      name: 'Tignanello',
      winery: 'Antinori',
      vintage: '2018',
      varietal: 'Sangiovese Blend',
      description: 'Rich and full-bodied with cherry and spice',
      event_id: eventId,
    },
    {
      id: generateId(),
      name: 'Sassicaia',
      winery: 'Tenuta San Guido',
      vintage: '2017',
      varietal: 'Cabernet Sauvignon',
      description: 'Elegant Super Tuscan with blackberry and herbs',
      event_id: eventId,
    },
    {
      id: generateId(),
      name: 'Brunello di Montalcino',
      winery: 'Biondi-Santi',
      vintage: '2016',
      varietal: 'Sangiovese',
      description: 'Traditional style with leather and dried fruit',
      event_id: eventId,
    },
    {
      id: generateId(),
      name: 'Ornellaia',
      winery: 'Ornellaia',
      vintage: '2019',
      varietal: 'Bordeaux Blend',
      description: 'Sophisticated with balanced tannins',
      event_id: eventId,
    },
    {
      id: generateId(),
      name: 'Solaia',
      winery: 'Antinori',
      vintage: '2017',
      varietal: 'Cabernet Sauvignon Blend',
      description: 'Powerful and concentrated with mocha notes',
      event_id: eventId,
    },
  ];

  const napaWines = [
    {
      id: generateId(),
      name: 'Opus One',
      winery: 'Opus One Winery',
      vintage: '2018',
      varietal: 'Bordeaux Blend',
      description: 'Luxurious blend with silky tannins',
      event_id: eventId,
    },
    {
      id: generateId(),
      name: 'Caymus Special Selection',
      winery: 'Caymus Vineyards',
      vintage: '2019',
      varietal: 'Cabernet Sauvignon',
      description: 'Rich and opulent with vanilla oak',
      event_id: eventId,
    },
    {
      id: generateId(),
      name: 'Silver Oak',
      winery: 'Silver Oak Cellars',
      vintage: '2017',
      varietal: 'Cabernet Sauvignon',
      description: 'Bold and smooth with dark chocolate notes',
      event_id: eventId,
    },
    {
      id: generateId(),
      name: 'Stag\'s Leap Wine Cellars S.L.V.',
      winery: 'Stag\'s Leap Wine Cellars',
      vintage: '2018',
      varietal: 'Cabernet Sauvignon',
      description: 'Refined with cassis and graphite',
      event_id: eventId,
    },
    {
      id: generateId(),
      name: 'Shafer Hillside Select',
      winery: 'Shafer Vineyards',
      vintage: '2017',
      varietal: 'Cabernet Sauvignon',
      description: 'Intense and layered with black fruit',
      event_id: eventId,
    },
  ];

  if (region.includes('Bordeaux')) return bordeauxWines;
  if (region.includes('Tuscany')) return tuscanWines;
  if (region.includes('Napa')) return napaWines;

  return bordeauxWines; // default
}

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase();
}
