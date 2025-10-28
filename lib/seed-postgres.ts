import { sql } from '@vercel/postgres';
import { createTables, generateId } from './db-postgres';
import bcrypt from 'bcryptjs';

export async function seedDatabase() {
  try {
    // Create tables first
    await createTables();

    // Check if we already have data
    const existingEvents = await sql`SELECT COUNT(*) as count FROM events`;
    if (existingEvents.rows[0].count > 0) {
      console.log('Database already seeded');
      return;
    }

    // Create sample members with hashed passwords
    const password = await bcrypt.hash('password123', 10);

    const member1Id = generateId();
    await sql`
      INSERT INTO members (id, name, email, password)
      VALUES (${member1Id}, 'John Wine Lover', 'john@wineclub.com', ${password})
    `;

    const member2Id = generateId();
    await sql`
      INSERT INTO members (id, name, email, password)
      VALUES (${member2Id}, 'Sarah Sommelier', 'sarah@wineclub.com', ${password})
    `;

    // Create upcoming events
    const event1Id = generateId();
    await sql`
      INSERT INTO events (id, title, description, region, date, location)
      VALUES (
        ${event1Id},
        'Bordeaux Excellence',
        'Explore the finest wines from Bordeaux region',
        'Bordeaux, France',
        '2025-11-15 18:00:00',
        'Wine Club House'
      )
    `;

    const event2Id = generateId();
    await sql`
      INSERT INTO events (id, title, description, region, date, location)
      VALUES (
        ${event2Id},
        'Tuscan Treasures',
        'Discover the rich flavors of Tuscany',
        'Tuscany, Italy',
        '2025-12-05 19:00:00',
        'Wine Club House'
      )
    `;

    const event3Id = generateId();
    await sql`
      INSERT INTO events (id, title, description, region, date, location)
      VALUES (
        ${event3Id},
        'Napa Valley Classics',
        'Premium selections from California''s wine country',
        'Napa Valley, USA',
        '2026-01-20 18:30:00',
        'Downtown Tasting Room'
      )
    `;

    // Add wines for Bordeaux event
    const bordeauxWines = [
      {
        id: generateId(),
        name: 'Château Margaux',
        winery: 'Château Margaux',
        vintage: '2015',
        varietal: 'Cabernet Sauvignon Blend',
        description: 'Elegant and refined, with notes of blackcurrant and cedar',
        event_id: event1Id,
      },
      {
        id: generateId(),
        name: 'Château Latour',
        winery: 'Château Latour',
        vintage: '2016',
        varietal: 'Cabernet Sauvignon',
        description: 'Powerful and structured with dark fruit and tobacco',
        event_id: event1Id,
      },
      {
        id: generateId(),
        name: 'Château Haut-Brion',
        winery: 'Château Haut-Brion',
        vintage: '2014',
        varietal: 'Merlot Blend',
        description: 'Smooth and complex with earthy undertones',
        event_id: event1Id,
      },
      {
        id: generateId(),
        name: 'Château Palmer',
        winery: 'Château Palmer',
        vintage: '2017',
        varietal: 'Merlot-Cabernet Blend',
        description: 'Velvety texture with floral and berry notes',
        event_id: event1Id,
      },
      {
        id: generateId(),
        name: 'Château Pichon Baron',
        winery: 'Château Pichon Baron',
        vintage: '2018',
        varietal: 'Cabernet Sauvignon',
        description: 'Bold and expressive with layers of dark fruit',
        event_id: event1Id,
      },
    ];

    for (const wine of bordeauxWines) {
      await sql`
        INSERT INTO wines (id, name, winery, vintage, varietal, description, event_id)
        VALUES (${wine.id}, ${wine.name}, ${wine.winery}, ${wine.vintage},
                ${wine.varietal}, ${wine.description}, ${wine.event_id})
      `;
    }

    // Add wines for Tuscan event
    const tuscanWines = [
      {
        id: generateId(),
        name: 'Tignanello',
        winery: 'Antinori',
        vintage: '2018',
        varietal: 'Sangiovese Blend',
        description: 'Rich and full-bodied with cherry and spice',
        event_id: event2Id,
      },
      {
        id: generateId(),
        name: 'Sassicaia',
        winery: 'Tenuta San Guido',
        vintage: '2017',
        varietal: 'Cabernet Sauvignon',
        description: 'Elegant Super Tuscan with blackberry and herbs',
        event_id: event2Id,
      },
      {
        id: generateId(),
        name: 'Brunello di Montalcino',
        winery: 'Biondi-Santi',
        vintage: '2016',
        varietal: 'Sangiovese',
        description: 'Traditional style with leather and dried fruit',
        event_id: event2Id,
      },
      {
        id: generateId(),
        name: 'Ornellaia',
        winery: 'Ornellaia',
        vintage: '2019',
        varietal: 'Bordeaux Blend',
        description: 'Sophisticated with balanced tannins',
        event_id: event2Id,
      },
      {
        id: generateId(),
        name: 'Solaia',
        winery: 'Antinori',
        vintage: '2017',
        varietal: 'Cabernet Sauvignon Blend',
        description: 'Powerful and concentrated with mocha notes',
        event_id: event2Id,
      },
    ];

    for (const wine of tuscanWines) {
      await sql`
        INSERT INTO wines (id, name, winery, vintage, varietal, description, event_id)
        VALUES (${wine.id}, ${wine.name}, ${wine.winery}, ${wine.vintage},
                ${wine.varietal}, ${wine.description}, ${wine.event_id})
      `;
    }

    // Add wines for Napa event
    const napaWines = [
      {
        id: generateId(),
        name: 'Opus One',
        winery: 'Opus One Winery',
        vintage: '2018',
        varietal: 'Bordeaux Blend',
        description: 'Luxurious blend with silky tannins',
        event_id: event3Id,
      },
      {
        id: generateId(),
        name: 'Caymus Special Selection',
        winery: 'Caymus Vineyards',
        vintage: '2019',
        varietal: 'Cabernet Sauvignon',
        description: 'Rich and opulent with vanilla oak',
        event_id: event3Id,
      },
      {
        id: generateId(),
        name: 'Silver Oak',
        winery: 'Silver Oak Cellars',
        vintage: '2017',
        varietal: 'Cabernet Sauvignon',
        description: 'Bold and smooth with dark chocolate notes',
        event_id: event3Id,
      },
      {
        id: generateId(),
        name: 'Stag\'s Leap Wine Cellars S.L.V.',
        winery: 'Stag\'s Leap Wine Cellars',
        vintage: '2018',
        varietal: 'Cabernet Sauvignon',
        description: 'Refined with cassis and graphite',
        event_id: event3Id,
      },
      {
        id: generateId(),
        name: 'Shafer Hillside Select',
        winery: 'Shafer Vineyards',
        vintage: '2017',
        varietal: 'Cabernet Sauvignon',
        description: 'Intense and layered with black fruit',
        event_id: event3Id,
      },
    ];

    for (const wine of napaWines) {
      await sql`
        INSERT INTO wines (id, name, winery, vintage, varietal, description, event_id)
        VALUES (${wine.id}, ${wine.name}, ${wine.winery}, ${wine.vintage},
                ${wine.varietal}, ${wine.description}, ${wine.event_id})
      `;
    }

    console.log('Database seeded successfully!');
    console.log('Sample login credentials:');
    console.log('Email: john@wineclub.com or sarah@wineclub.com');
    console.log('Password: password123');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}
