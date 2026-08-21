import pg from 'pg';

const { Pool } = require("pg");
require("dotenv").config();

const db = new pg.Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Verify connectivity at startup (non-fatal warning if DB is not yet ready)
pool.connect((err, client, release) => {
  if (err) {
    console.warn("⚠️  Could not connect to PostgreSQL:", err.message);
  } else {
    console.log("✅  PostgreSQL connected:", process.env.DB_NAME);
    release();
  }
});

module.exports = pool;
