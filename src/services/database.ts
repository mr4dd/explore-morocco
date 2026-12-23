import * as SQLite from "expo-sqlite";

export type DatabaseDestination = {
  id: number;
  name: string;
  coordinates: string | null;
  categories: string | null;
  description: string | null;
  best_time_to_visit: string | null;
  rating: number | null;
  advice: string | null;
};

export type LocalUser = {
  id: number;
  username: string;
};

let databasePromise: Promise<SQLite.SQLiteDatabase> | null = null;

export function getDatabase() {
  if (!databasePromise) {
    databasePromise = openDatabase();
  }
  return databasePromise;
}

async function openDatabase() {
  const database = await SQLite.openDatabaseAsync("explore_morocco.db");

  await database.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      recovery_pin_hash TEXT,
      travel INTEGER NOT NULL DEFAULT 0,
      favorites INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS destinations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      coordinates TEXT,
      categories TEXT,
      description TEXT,
      best_time_to_visit TEXT,
      rating REAL,
      advice TEXT
    );

    CREATE TABLE IF NOT EXISTS photos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      url TEXT NOT NULL,
      destination_id INTEGER NOT NULL,
      FOREIGN KEY (destination_id) REFERENCES destinations(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      destination_id INTEGER NOT NULL,
      user_id INTEGER,
      FOREIGN KEY (destination_id) REFERENCES destinations(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS travel (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      destination_id INTEGER NOT NULL,
      start_date TEXT,
      end_date TEXT,
      user_id INTEGER,
      FOREIGN KEY (destination_id) REFERENCES destinations(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS travel_locations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      travel_id INTEGER NOT NULL,
      destination_id INTEGER NOT NULL,
      travel_date TEXT,
      FOREIGN KEY (travel_id) REFERENCES travel(id) ON DELETE CASCADE,
      FOREIGN KEY (destination_id) REFERENCES destinations(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      theme TEXT NOT NULL DEFAULT 'system',
      language TEXT NOT NULL DEFAULT 'en',
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );

    INSERT OR IGNORE INTO categories (id, name) VALUES
      (1, 'culture'),
      (2, 'plage'),
      (3, 'montagne'),
      (4, 'desert'),
      (5, 'gastronomie'),
      (6, 'histoire');

    INSERT OR IGNORE INTO destinations (id, name, coordinates, categories, description, best_time_to_visit, rating, advice) VALUES
      (1, 'Marrakech', '31.6295,-7.9811', 'culture,gastronomie,histoire', 'Explore the markets, gardens, and lively streets of the Red City.', 'March-May and September-November', 4.8, 'Leave room for unplanned wandering in the medina and carry small cash for souks.'),
      (2, 'Chefchaouen', '35.1688,-5.2636', 'culture,montagne', 'Wander through the blue-painted streets of the Rif Mountains.', 'April-June and September-October', 4.7, 'Start early for quieter lanes, and wear good shoes for steep streets.'),
      (3, 'Sahara Desert', '31.0802,-4.0134', 'desert', 'Discover sweeping dunes and unforgettable desert sunsets.', 'October-April', 4.9, 'Pack warm layers, sun protection, and enough water for excursions.'),
      (4, 'Fes', '34.0331,-5.0003', 'culture,histoire,gastronomie', 'Get lost in one of the world''s oldest and most atmospheric medinas.', 'March-May and September-November', 4.8, 'Hire a local guide for the first day and keep valuables secure in crowded lanes.'),
      (5, 'Essaouira', '31.5085,-9.7595', 'plage,culture,gastronomie', 'A breezy Atlantic port known for ramparts, seafood, and relaxed artsy streets.', 'April-June and September-November', 4.6, 'Bring a wind layer even in summer and explore the port near sunset.'),
      (6, 'Ouarzazate', '30.9335,-6.9370', 'culture,montagne,desert', 'Gateway to fortified kasbahs and dramatic landscapes in southern Morocco.', 'October-April', 4.5, 'Allow a full day for nearby Ait Benhaddou and check road conditions.'),
      (7, 'Rabat', '34.0209,-6.8416', 'culture,histoire,plage', 'Morocco''s coastal capital blends historic monuments with a modern waterfront.', 'March-June and September-November', 4.4, 'Combine the Kasbah, medina, and Hassan Tower in a walkable day.'),
      (8, 'Tangier', '35.7595,-5.8340', 'culture,plage,histoire', 'Where the Atlantic meets the Mediterranean at the edge of Africa.', 'April-June and September-October', 4.5, 'Watch ferry schedules and spend an evening around the medina and port.'),
      (9, 'Merzouga', '31.0994,-4.0133', 'desert,culture', 'A desert village beside the towering dunes of Erg Chebbi.', 'October-April', 4.9, 'Choose a licensed camp and confirm transfers before setting out.'),
      (10, 'Imlil', '31.1397,-7.9238', 'montagne', 'A mountain base for Toubkal trails and Berber villages in the High Atlas.', 'April-June and September-November', 4.7, 'Use a local guide for longer treks and acclimatize before high-altitude routes.'),
      (11, 'Agadir', '30.4278,-9.5981', 'plage,culture', 'A relaxed beach city with a broad promenade and fresh seafood.', 'March-June and September-November', 4.3, 'The ocean can be lively; check swimming conditions before entering.'),
      (12, 'Meknes', '33.8935,-5.5473', 'culture,histoire,gastronomie', 'An imperial city of monumental gates, granaries, and lively squares.', 'March-May and September-November', 4.4, 'Visit Volubilis early, then return to Meknes for the evening medina.');

    UPDATE destinations SET
      best_time_to_visit = COALESCE(best_time_to_visit, 'March-May and September-November'),
      rating = COALESCE(rating, 4.5),
      advice = COALESCE(advice, 'Plan ahead, stay hydrated, and respect local customs.');

    INSERT OR IGNORE INTO photos (id, url, destination_id) VALUES
      (1, 'asset:icon', 1),
      (2, 'asset:icon', 1),
      (3, 'asset:icon', 2),
      (4, 'asset:icon', 2),
      (5, 'asset:icon', 3),
      (6, 'asset:icon', 3),
      (7, 'asset:icon', 4),
      (8, 'asset:icon', 5),
      (9, 'asset:icon', 6),
      (10, 'asset:icon', 7),
      (11, 'asset:icon', 8),
      (12, 'asset:icon', 9),
      (13, 'asset:icon', 10),
      (14, 'asset:icon', 11),
      (15, 'asset:icon', 12);

    UPDATE photos SET url = CASE destination_id
      WHEN 1 THEN 'https://images.unsplash.com/photo-1597212618440-806ec94eeda4?auto=format&fit=crop&w=1200&q=85'
      WHEN 2 THEN 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1200&q=85'
      WHEN 3 THEN 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=85'
      WHEN 4 THEN 'https://images.unsplash.com/photo-1548018560-c7196548e84d?auto=format&fit=crop&w=1200&q=85'
      WHEN 5 THEN 'https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?auto=format&fit=crop&w=1200&q=85'
      WHEN 6 THEN 'https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=1200&q=85'
      WHEN 7 THEN 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&w=1200&q=85'
      WHEN 8 THEN 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=85'
      WHEN 9 THEN 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85'
      WHEN 10 THEN 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85'
      WHEN 11 THEN 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85'
      WHEN 12 THEN 'https://images.unsplash.com/photo-1548018560-c7196548e84d?auto=format&fit=crop&w=1200&q=85'
      ELSE url
    END
    WHERE url = 'asset:icon';
  `);

  return database;
}

export async function createLocalAccount(username: string, passwordHash: string) {
  const database = await getDatabase();
  const result = await database.runAsync(
    "INSERT INTO users (username, password_hash) VALUES (?, ?)",
    username,
    passwordHash,
  );
  const id = Number(result.lastInsertRowId);
  await database.runAsync(
    "INSERT INTO settings (user_id) VALUES (?)",
    id,
  );
  return { id, username };
}

export async function loginLocalAccount(username: string, passwordHash: string) {
  const database = await getDatabase();
  const user = await database.getFirstAsync<
    LocalUser & { password_hash: string }
  >(
    "SELECT id, username, password_hash FROM users WHERE username = ?",
    username,
  );
  if (!user || user.password_hash !== passwordHash) {
    return null;
  }
  return { id: user.id, username: user.username };
}

export async function toggleFavorite(userId: number, destinationId: number) {
  const database = await getDatabase();
  const existing = await database.getFirstAsync<{ id: number }>(
    "SELECT id FROM favorites WHERE user_id = ? AND destination_id = ?",
    userId,
    destinationId,
  );
  if (existing) {
    await database.runAsync("DELETE FROM favorites WHERE id = ?", existing.id);
    return false;
  }
  await database.runAsync(
    "INSERT INTO favorites (destination_id, user_id) VALUES (?, ?)",
    destinationId,
    userId,
  );
  return true;
}

export async function getFavoriteDestinations(userId: number) {
  const database = await getDatabase();
  return database.getAllAsync<DatabaseDestination>(
    `SELECT d.id, d.name, d.coordinates, d.categories, d.description,
            d.best_time_to_visit, d.rating, d.advice
       FROM destinations d
       JOIN favorites f ON f.destination_id = d.id
      WHERE f.user_id = ?
      ORDER BY d.name`,
    userId,
  );
}

export type LocalTrip = {
  id: number;
  name: string | null;
  destination_id: number;
  destination_name: string;
  start_date: string | null;
  end_date: string | null;
  categories: string | null;
  best_time_to_visit: string | null;
  rating: number | null;
  advice: string | null;
  coordinates: string | null;
  description: string | null;
};

export async function createTrip(
  userId: number,
  destinationId: number,
  name: string,
  startDate: string,
  endDate: string,
) {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO travel (name, destination_id, start_date, end_date, user_id)
     VALUES (?, ?, ?, ?, ?)`,
    name,
    destinationId,
    startDate || null,
    endDate || null,
    userId,
  );
}

export async function getTrips(userId: number) {
  const database = await getDatabase();
  return database.getAllAsync<LocalTrip>(
    `SELECT t.id, t.name, t.destination_id, d.name AS destination_name,
            t.start_date, t.end_date, d.categories, d.best_time_to_visit,
            d.rating, d.advice, d.coordinates, d.description
       FROM travel t
       JOIN destinations d ON d.id = t.destination_id
      WHERE t.user_id = ?
      ORDER BY t.id DESC`,
    userId,
  );
}

export async function getSettings(userId: number) {
  const database = await getDatabase();
  return database.getFirstAsync<{ theme: string; language: string }>(
    "SELECT theme, language FROM settings WHERE user_id = ?",
    userId,
  );
}

export async function updateSettings(
  userId: number,
  theme: string,
  language: string,
) {
  const database = await getDatabase();
  await database.runAsync(
    "UPDATE settings SET theme = ?, language = ? WHERE user_id = ?",
    theme,
    language,
    userId,
  );
}

export async function getDestinations() {
  const database = await getDatabase();
  return database.getAllAsync<DatabaseDestination>(
    "SELECT id, name, coordinates, categories, description, best_time_to_visit, rating, advice FROM destinations ORDER BY name",
  );
}

export async function getDestinationPhotos(destinationId: number) {
  const database = await getDatabase();
  return database.getAllAsync<{ id: number; url: string }>(
    "SELECT id, url FROM photos WHERE destination_id = ? ORDER BY id",
    destinationId,
  );
}

export async function syncDestinations(
  destinations: Array<{
    name: string;
    coordinates?: string;
    categories?: string;
    description?: string;
  }>,
) {
  const database = await getDatabase();
  for (const destination of destinations) {
    const existing = await database.getFirstAsync<{ id: number }>(
      "SELECT id FROM destinations WHERE name = ?",
      destination.name,
    );
    if (existing) {
      await database.runAsync(
        "UPDATE destinations SET coordinates = ?, categories = ?, description = ? WHERE id = ?",
        destination.coordinates ?? null,
        destination.categories ?? null,
        destination.description ?? null,
        existing.id,
      );
    } else {
      await database.runAsync(
        "INSERT INTO destinations (name, coordinates, categories, description) VALUES (?, ?, ?, ?)",
        destination.name,
        destination.coordinates ?? null,
        destination.categories ?? null,
        destination.description ?? null,
      );
    }
  }
}
