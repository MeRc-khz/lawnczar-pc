# Lawn Czar

A modernized estate sale management and routing application.

## 🚀 Features

- **Modern UI:** Built with Vanilla JavaScript Web Components and Tailwind CSS 4.
- **Interactive Map:** Leaflet-based map for visualizing sale locations.
- **Node.js Backend:** Modern authentication and data management.
- **Dockerized:** Easy deployment with Docker Compose.

## 🛠️ Getting Started

### Prerequisites

- Node.js (v20+)
- Docker & Docker Compose

### Running the App

1.  **Start the Backend & Database:**
    ```bash
    docker-compose up -d
    ```
2.  **Run the Modern Frontend (Development):**
    ```bash
    npm install
    npm run dev
    ```
3.  **Initialize the Database (First time):**
    ```bash
    cd server
    npm install
    node init_db.js
    ```

## 📂 Project Structure

- `src/`: Modern frontend source code.
- `server/`: Node.js backend source code.
- `legacy/`: Archived legacy files and experimental UIs.
- `specs/`: Project specifications and feature planning.

## 📄 License

ISC
