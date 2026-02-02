const db = require('./db');

async function init() {
    try {
        console.log("Initializing database...");
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS uczars (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(50) NOT NULL UNIQUE,
                email VARCHAR(100) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                ip VARCHAR(50),
                lastlogin DATETIME,
                date DATETIME
            )
        `;
        await db.query(createTableQuery);
        console.log("Table 'uczars' created or already exists.");
        process.exit(0);
    } catch (err) {
        console.error("Error initializing database:", err);
        process.exit(1);
    }
}

init();
