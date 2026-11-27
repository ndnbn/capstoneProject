# GovAI - Multilingual Government Scheme Assistant

GovAI is a multilingual government-scheme discovery platform built with **React**, **Vite**, and a **Java backend API**. Local development uses MySQL; the Render deployment can use free hosted PostgreSQL.

---

## Project Structure

```text
├── src/                  # React frontend source code
├── public/               # Static frontend assets
├── backend/              # Java Backend API
│   ├── src/              # Java source code (CapstoneServer.java, Database.java)
│   ├── lib/              # JDBC drivers
│   └── schema.sql        # Local MySQL database & table schema
├── package.json          # Node dependencies & Vite scripts
└── vite.config.js        # Vite build & proxy configuration
```

---

## Prerequisites

- **Node.js** (v18+) & **npm**
- **Java JDK** (17+)
- **MySQL Server** (5.5+ or 8.x) for local development

---

## Database Setup (MySQL)

1. Start your MySQL server on `localhost:3306`.
2. The Java backend will **automatically create** the database `govai_db` and tables (`users`, `login_logs`) on startup.
3. If you want to import or inspect manually:
   ```bash
   mysql -u root -p < backend/schema.sql
   ```

### Environment Variables (Optional):
- `DB_HOST`: default `localhost`
- `DB_PORT`: default `3306`
- `DB_NAME`: default `govai_db`
- `DB_USER`: default `root`
- `DB_PASSWORD`: default `MySQL` (or configured password)
- `DB_TYPE`: defaults to `mysql`; use `postgres` with a hosted PostgreSQL database
- `DATABASE_URL`: optional PostgreSQL JDBC or connection URI
- `PORT`: default `8080`

---

## Running Locally

### 1. Start the Java Backend Server
```powershell
# Compile
javac -encoding UTF-8 -cp "backend/lib/*" -d "backend/bin" backend/src/module-info.java backend/src/govai/*.java

# Run
java -cp "backend/bin;backend/lib/*" govai.CapstoneServer
```
Backend runs at `http://localhost:8080`.

### 2. Start the Frontend Dev Server
```powershell
npm install
npm run dev
```
Open the Vite URL (e.g. `http://localhost:5173`) in your browser.

---

## Website Deployment

### Deploy to Render

1. Create a PostgreSQL project on [Neon's free plan](https://console.neon.tech/app/projects), choosing a region near your Render service (for example, Singapore).
2. In Neon, copy the PostgreSQL connection URI from **Connect**. The backend accepts `postgresql://...` or `jdbc:postgresql://...`.
3. In the Render backend service's environment settings, set `DB_TYPE=postgres` and `DATABASE_URL` to that connection URI. Keep the URI private; never commit it. The backend creates its `users` and `login_logs` tables on startup.
4. Keep the API on Render's free plan (`plan: free` in `render.yaml`). The frontend API URL is configured from the backend service's public URL.
5. Set `ADMIN_API_KEY` to a strong private key and `ADMIN_ALLOWED_ORIGIN` to the frontend's origin. Keep the key private; do not add it to the frontend or commit it.
6. After both services finish deploying, open the frontend's `onrender.com` URL. Add `/admin` to view login records after entering the admin key. The API health endpoint is available at `/api/health` on the backend URL.

Neon's free plan is $0 with no credit card, but has usage limits (including 1 GB of database storage and 100 compute-hours per project) and automatically suspends idle compute. Render's free API service can also spin down when idle. Existing records in a local MySQL database are not copied automatically. For other hosts, set `VITE_API_URL` to the backend base URL ending in `/api`.
