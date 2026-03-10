import mysql from 'mysql2/promise';
import admin from 'firebase-admin';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

// Firestore Setup
const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || './service-account.json';
if (fs.existsSync(serviceAccountPath)) {
  const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
} else {
  console.warn("Firebase service account file not found. Set FIREBASE_SERVICE_ACCOUNT_PATH or create ./service-account.json");
}

const db = admin.firestore();

// MySQL Setup
const mysqlConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'lawnczars'
};

async function migrate() {
  let connection;
  try {
    connection = await mysql.createConnection(mysqlConfig);
    console.log("Connected to MySQL.");

    // 1. Migrate Users (uczars)
    console.log("Migrating users...");
    const [users] = await connection.execute('SELECT * FROM uczars');
    for (const user of users) {
      await db.collection('users').doc(user.username).set({
        username: user.username,
        email: user.email,
        legacyId: user.id,
        createdAt: user.date || new Date().toISOString()
      }, { merge: true });
    }
    console.log(`Migrated ${users.length} users.`);

    // 2. Migrate Sale Locations (czpersist)
    console.log("Migrating sale locations...");
    const [locations] = await connection.execute('SELECT * FROM czpersist');
    for (const loc of locations) {
      const data = {
        name: loc.name,
        address: loc.street,
        city: loc.city,
        state: loc.state,
        zip: loc.zip,
        infoz: loc.infoz,
        createdAt: new Date().toISOString(),
        legacy: true
      };
      
      const crypto = await import('crypto');
      const hash = crypto.createHash('sha256').update(JSON.stringify(data)).digest('hex');
      
      await db.collection('locations').doc(hash).set(data, { merge: true });
    }
    console.log(`Migrated ${locations.length} locations.`);

    console.log("Migration complete!");
  } catch (error) {
    console.error("Migration failed:", error);
  } finally {
    if (connection) await connection.end();
  }
}

migrate();
