#!/usr/bin/env bash
# =============================================================================
#  database/setup.sh  —  One-shot psql setup for portfolio_db
#
#  Usage:
#    chmod +x setup.sh
#    ./setup.sh
#
#  Requirements:  psql (PostgreSQL client) must be installed and on PATH.
#  Runs as the 'postgres' superuser; adjust PG_USER below if needed.
# =============================================================================

set -euo pipefail

# ── Config ───────────────────────────────────────────────────────────────────
PG_HOST="${PG_HOST:-localhost}"
PG_PORT="${PG_PORT:-5432}"
PG_USER="${PG_USER:-postgres}"
DB_NAME="portfolio_db"

echo ""
echo "╔══════════════════════════════════════════════╗"
echo "║   Portfolio DB  ·  PostgreSQL Setup Script   ║"
echo "╚══════════════════════════════════════════════╝"
echo ""

# ── Step 1: Create the database if it doesn't exist ──────────────────────────
echo "▶  Step 1/3 — Creating database '$DB_NAME' (if not exists)..."

DB_EXISTS=$(psql -h "$PG_HOST" -p "$PG_PORT" -U "$PG_USER" -tAc \
  "SELECT 1 FROM pg_database WHERE datname = '$DB_NAME';" 2>/dev/null || echo "")

if [ "$DB_EXISTS" = "1" ]; then
  echo "   ✓ Database '$DB_NAME' already exists — skipping creation."
else
  psql -h "$PG_HOST" -p "$PG_PORT" -U "$PG_USER" \
    -c "CREATE DATABASE $DB_NAME WITH OWNER = $PG_USER ENCODING = 'UTF8';"
  echo "   ✓ Database '$DB_NAME' created."
fi

# ── Step 2: Apply schema ──────────────────────────────────────────────────────
echo ""
echo "▶  Step 2/3 — Applying schema (schema.sql)..."

psql -h "$PG_HOST" -p "$PG_PORT" -U "$PG_USER" -d "$DB_NAME" -f "$(dirname "$0")/schema.sql"

echo "   ✓ Schema applied."

# ── Step 3: Verify tables ─────────────────────────────────────────────────────
echo ""
echo "▶  Step 3/3 — Verifying tables..."

psql -h "$PG_HOST" -p "$PG_PORT" -U "$PG_USER" -d "$DB_NAME" -c \
  "\dt contact_messages projects"

echo ""
echo "✅  Setup complete!  Database '$DB_NAME' is ready."
echo ""
echo "   Next steps:"
echo "   1. Copy backend/.env.example → backend/.env"
echo "   2. Fill in DB_PASSWORD in backend/.env"
echo "   3. cd backend && npm install && npm run dev"
echo ""
