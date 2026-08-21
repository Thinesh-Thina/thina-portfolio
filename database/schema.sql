-- =============================================================================
--  portfolio_db  ·  Full Schema
--  Run this in pgAdmin's Query Tool or via psql (see setup.sql for psql usage)
--  Compatible with PostgreSQL 13+
-- =============================================================================

-- 1. Create the database (run this as a superuser OUTSIDE of portfolio_db)
--    Uncomment if you haven't created the DB yet:
-- CREATE DATABASE portfolio_db
--     WITH OWNER = postgres
--          ENCODING = 'UTF8'
--          LC_COLLATE = 'en_US.UTF-8'
--          LC_CTYPE   = 'en_US.UTF-8'
--          TEMPLATE   = template0;

-- 2. Connect to portfolio_db before running the rest
-- \c portfolio_db        ← psql command; in pgAdmin just switch to the DB

-- =============================================================================
--  EXTENSIONS
-- =============================================================================
CREATE EXTENSION IF NOT EXISTS "pgcrypto";   -- gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS "citext";     -- case-insensitive text for emails

-- =============================================================================
--  TABLE: contact_messages
--  Stores every portfolio contact form submission.
-- =============================================================================
CREATE TABLE IF NOT EXISTS contact_messages (
    id          BIGSERIAL        PRIMARY KEY,
    name        VARCHAR(100)     NOT NULL,
    email       CITEXT           NOT NULL,          -- stored & compared case-insensitively
    subject     VARCHAR(200)     NOT NULL,
    message     TEXT             NOT NULL,
    is_read     BOOLEAN          NOT NULL DEFAULT FALSE,
    ip_address  INET,                               -- optionally captured server-side
    created_at  TIMESTAMPTZ      NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ      NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE  contact_messages               IS 'Portfolio contact form submissions';
COMMENT ON COLUMN contact_messages.email         IS 'Case-insensitive sender email (citext)';
COMMENT ON COLUMN contact_messages.is_read       IS 'TRUE once the owner has read/actioned the message';
COMMENT ON COLUMN contact_messages.ip_address    IS 'Optional: sender IP captured by Express (req.ip)';

-- =============================================================================
--  TABLE: projects   (optional — seed your portfolio projects here)
-- =============================================================================
CREATE TABLE IF NOT EXISTS projects (
    id          SERIAL           PRIMARY KEY,
    title       VARCHAR(150)     NOT NULL,
    description TEXT             NOT NULL,
    tags        TEXT[]           NOT NULL DEFAULT '{}',   -- e.g. ARRAY['React','Node']
    github_url  VARCHAR(300),
    live_url    VARCHAR(300),
    sort_order  SMALLINT         NOT NULL DEFAULT 0,
    is_visible  BOOLEAN          NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMPTZ      NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE projects IS 'Portfolio projects — can be fetched by the frontend via GET /api/projects';

-- =============================================================================
--  INDEXES
-- =============================================================================
-- Speed up unread-count queries
CREATE INDEX IF NOT EXISTS idx_messages_is_read
    ON contact_messages (is_read)
    WHERE is_read = FALSE;

-- Speed up lookups/dedup by sender email
CREATE INDEX IF NOT EXISTS idx_messages_email
    ON contact_messages (email);

-- Speed up ordered project list
CREATE INDEX IF NOT EXISTS idx_projects_sort
    ON projects (sort_order ASC, id ASC);

-- =============================================================================
--  TRIGGER: auto-update updated_at on contact_messages
-- =============================================================================
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_messages_updated_at ON contact_messages;
CREATE TRIGGER trg_messages_updated_at
    BEFORE UPDATE ON contact_messages
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- =============================================================================
--  SEED DATA  —  sample projects
-- =============================================================================
INSERT INTO projects (title, description, tags, github_url, sort_order)
VALUES
    (
        'Weather App',
        'A responsive weather application that fetches real-time weather data using a public API. '
        'Users can search for any city and instantly view temperature, humidity, wind speed, and weather conditions.',
        ARRAY['HTML','CSS','JavaScript','API'],
        'https://github.com/YOURUSERNAME/weather-app',
        1
    ),
    (
        'Expense Tracker',
        'A personal finance management application that allows users to track income and expenses in real time.',
        ARRAY['HTML','CSS','JavaScript'],
        'https://github.com/YOURUSERNAME/expense-tracker',
        2
    ),
    (
        'E-Commerce Page',
        'A responsive e-commerce interface designed to showcase products with a modern UI.',
        ARRAY['CSS','React.js'],
        'https://github.com/YOURUSERNAME/ecommerce-page',
        3
    )
ON CONFLICT DO NOTHING;

-- =============================================================================
--  USEFUL QUERIES (for pgAdmin Query Tool)
-- =============================================================================

-- View all unread messages:
-- SELECT id, name, email, subject, LEFT(message,80) AS preview, created_at
-- FROM contact_messages
-- WHERE is_read = FALSE
-- ORDER BY created_at DESC;

-- Count unread:
-- SELECT COUNT(*) AS unread FROM contact_messages WHERE is_read = FALSE;

-- Mark all as read:
-- UPDATE contact_messages SET is_read = TRUE WHERE is_read = FALSE;

-- View all projects:
-- SELECT * FROM projects ORDER BY sort_order;
