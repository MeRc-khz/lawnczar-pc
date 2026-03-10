# Quickstart: Modernize Application and Migrate to Firebase

## Project Setup
1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd lawnczar-pc
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure Firebase**:
   - Create a Firebase project in the console.
   - Copy the configuration object and add it to `src/services/firebase.js`.
   - Enable Authentication (Email/Password), Firestore, and Hosting.

## Migration (MySQL to Firestore)
1. **Set up credentials**:
   - Create a service account in Firebase Console.
   - Save the key as `tools/migration/serviceAccountKey.json`.
   - Configure MySQL credentials in `.env`.
2. **Run migration script**:
   ```bash
   node tools/migration/migrate.js
   ```

## Development
1. **Start the local server**:
   ```bash
   npm run dev
   ```
2. **Build the application**:
   ```bash
   npm run build
   ```
3. **Deploy to Firebase Hosting**:
   ```bash
   firebase deploy
   ```

## Directory Structure
- `src/components/`: Native Web Components for the UI.
- `src/services/`: Singleton services for Firebase and Map logic.
- `src/utils/`: Common helpers and formatters.
- `tools/migration/`: Node.js script for data migration.
