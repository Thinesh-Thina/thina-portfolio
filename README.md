# Portfolio 2.0 — Full-Stack Setup

```
portfolio-full/
├── pages/           ← React page components
├── src/             ← Vite entry + global CSS
├── public/
├── index.html
├── package.json     ← Frontend deps (React + Vite)
├── vite.config.js   ← Dev proxy → backend :5000
│
├── backend/
│   ├── server.js    ← Express app (PORT 5000)
│   ├── db.js        ← pg Pool connection
│   ├── routes/
│   │   └── contact.js  ← POST/GET/PATCH/DELETE /api/contact
│   ├── package.json
│   └── .env.example ← Copy → .env and fill in DB creds
│
└── database/
    ├── schema.sql   ← Full schema (pgAdmin or psql)
    ├── setup.sh     ← One-command psql setup script
    └── queries.sql  ← Handy queries for pgAdmin Query Tool
```

---

## 1 — Database (PostgreSQL)

### Option A — pgAdmin Query Tool
1. Open pgAdmin → right-click **Databases** → **Create** → name it `portfolio_db`
2. Select `portfolio_db` → open **Query Tool**
3. Open `database/schema.sql`, paste into Query Tool, press **F5**

### Option B — psql / terminal
```bash
cd database
chmod +x setup.sh
./setup.sh          # creates DB + applies schema + seeds projects
```

Tables created:
- **contact_messages** — every form submission
- **projects** — your portfolio projects (can expose via API later)

---

## 2 — Backend

```bash
cd backend
cp .env.example .env     # fill in your DB_PASSWORD (and any other values)
npm install
npm run dev              # starts on http://localhost:5000
```

### API endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/contact` | Save a contact form submission |
| `GET` | `/api/contact` | List all messages (protect in production) |
| `PATCH` | `/api/contact/:id/read` | Mark a message as read |
| `DELETE` | `/api/contact/:id` | Delete a message |
| `GET` | `/api/health` | Health check |

Rate-limited to **10 requests / 15 min per IP** on the contact route.

---

## 3 — Frontend

```bash
# from the project root (portfolio-full/)
npm install
npm run dev              # starts on http://localhost:5173
```

Vite proxies all `/api/*` calls to `http://localhost:5000`, so no CORS issues during development.

---

## Production checklist
- [ ] Set `NODE_ENV=production` in backend `.env`
- [ ] Set `CORS_ORIGIN` to your real frontend domain
- [ ] Add auth middleware to `GET /api/contact` (protect your messages!)
- [ ] Use a connection pooler (PgBouncer) or managed DB (Supabase/Neon) for scale
- [ ] Run `npm run build` in the frontend root; serve `dist/` with Nginx or Vercel
