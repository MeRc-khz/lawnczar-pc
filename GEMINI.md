# Lawn Czar - Project Context

## Project Overview
**Lawn Czar** is a web-based estate sale management and routing application. It features an interactive map interface for managing customer yard sales locations and routes, utilizing Leaflet for mapping and routing capabilities.

The project is currently in a hybrid state, transitioning from a legacy **PHP/Apache** backend to a more modern **Node.js/Express** backend.

### Architecture
- **Frontend:** HTML/PHP, Vanilla CSS, and JavaScript. Uses Leaflet for mapping.
- **Backend (Legacy):** PHP 7.4 scripts (`scripts/*.php`) handling database interactions and authentication (using MD5 hashing).
- **Backend (Modern):** Node.js/Express server (`server/`) handling authentication (using Bcrypt hashing) and serving static files.
- **Database:** MySQL (managed via `mysqli` in PHP and `mysql2` in Node.js).
- **Deployment:** Dockerized using Docker Compose (PHP/Apache + MySQL).

---

## Building and Running

### Prerequisites
- Docker and Docker Compose
- Node.js and npm (for the modern backend)

### 1. Running the PHP/Apache Stack (with MySQL)
The primary deployment environment uses Docker to host the PHP application and the MySQL database.
```bash
docker-compose up -d
```
The application will be available at `http://localhost:8080`.

### 2. Running the Node.js Server
The Node.js server provides modern authentication endpoints and serves static files.
```bash
cd server
npm install
npm start
# Or for development with nodemon:
npm run dev
```
The server runs on port `3000` by default.

### 3. Database Initialization
To initialize the database tables (e.g., `uczars` table for the Node.js auth), run:
```bash
cd server
node init_db.js
```

---

## Key Files and Directories

### Root Directory
- `index.html`: Main modernized application entry point.
- `Dockerfile`: Configures PHP 7.4-Apache environment (Legacy support).
- `docker-compose.yml`: Orchestrates the web and database services.
- `src/`: Modern application source code (ESM, components, services).
- `server/`: Modernized Node.js/Express backend.
- `legacy/`: Archived legacy files, experimental UIs, and original assets.

### `server/` (Node.js Backend)
- `app.js`: Main Express application setup.
- `db.js`: Database connection pool using `mysql2/promise`.
- `routes/auth.js`: Authentication routes (Signup, Login, Logout, Session check).
- `init_db.js`: Script to initialize required database tables.

### `legacy/` (Legacy Components)
- `js/`: Legacy frontend logic (dialui.js, gmap.js, etc.).
- `css/`: Legacy CSS files (lawn.css).
- `czarui/`: Experimental UI variations.
- `icongrafx/` & `images/`: Original application assets and icons.
- `assets/`: Root-level legacy PNG assets.
- `lcui2.html`: Original main interface.

### `src/` (Modern Component Library)
- `app.js`: Application entry point and layout.
- `components/`: Custom Web Components for UI and features.
- `services/`: Core application services (Auth, Map, Store).

---

## Development Conventions

### 1. Authentication Transition
The project is migrating from MD5-based PHP auth to Bcrypt-based Node.js auth. New features should prefer the Node.js backend (`/auth/*` endpoints). Note that sessions and passwords are not directly compatible between the two systems without manual synchronization.

### 2. Environment Variables
The application uses environment variables for database configuration:
- `DB_HOST`: Database server hostname.
- `DB_USER`: Database username.
- `DB_PASS`: Database password.
- `DB_NAME`: Database name.

### 3. Static Assets
The Node.js server is configured to serve static files from the project root (`app.use(express.static('../'))`).

### 4. Mapping
Leaflet is used for all mapping functionalities. Avoid introducing other mapping libraries unless necessary.

## Active Technologies
- JavaScript (ESM), Node.js (v20+ for migration tools) + Firebase SDK (v10+), Tailwind CSS (v4) (001-modernize-firebase-migration)
- Firebase Firestore (NoSQL), Firebase Authentication (001-modernize-firebase-migration)
- JavaScript (ESM / Node.js v20+) + Firebase SDK v10+, Leaflet, Tailwind CSS v4 (002-add-map-pin)

## Recent Changes
- 001-modernize-firebase-migration: Added JavaScript (ESM), Node.js (v20+ for migration tools) + Firebase SDK (v10+), Tailwind CSS (v4)
