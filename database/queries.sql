-- =============================================================================
--  database/queries.sql  —  Handy psql / pgAdmin queries for portfolio_db
--
--  Connect first:
--    psql -h localhost -U postgres -d portfolio_db
--  Or open in pgAdmin → Query Tool (with portfolio_db selected)
-- =============================================================================


-- ─── CONTACT MESSAGES ────────────────────────────────────────────────────────

-- List all messages (newest first)
SELECT id, name, email, subject,
       LEFT(message, 80) AS preview,
       is_read, created_at
FROM contact_messages
ORDER BY created_at DESC;

-- Unread messages only
SELECT id, name, email, subject, message, created_at
FROM contact_messages
WHERE is_read = FALSE
ORDER BY created_at DESC;

-- Count unread
SELECT COUNT(*) AS unread_count
FROM contact_messages
WHERE is_read = FALSE;

-- Read a full message by ID
SELECT * FROM contact_messages WHERE id = 1;

-- Mark a specific message as read
UPDATE contact_messages
SET is_read = TRUE
WHERE id = 1;

-- Mark ALL as read
UPDATE contact_messages
SET is_read = TRUE
WHERE is_read = FALSE;

-- Delete a message by ID
DELETE FROM contact_messages WHERE id = 1;

-- Messages received in the last 7 days
SELECT id, name, email, subject, created_at
FROM contact_messages
WHERE created_at >= NOW() - INTERVAL '7 days'
ORDER BY created_at DESC;

-- Search by sender email
SELECT * FROM contact_messages
WHERE email = 'someone@example.com'   -- citext: case-insensitive match
ORDER BY created_at DESC;


-- ─── PROJECTS ────────────────────────────────────────────────────────────────

-- List all visible projects in order
SELECT id, title, tags, github_url, live_url, sort_order
FROM projects
WHERE is_visible = TRUE
ORDER BY sort_order, id;

-- Add a new project
INSERT INTO projects (title, description, tags, github_url, live_url, sort_order)
VALUES (
    'New Project',
    'Project description here.',
    ARRAY['React', 'Node.js', 'PostgreSQL'],
    'https://github.com/YOURUSERNAME/new-project',
    'https://new-project.example.com',
    4
);

-- Update a project's title and description
UPDATE projects
SET title = 'Updated Title',
    description = 'Updated description.'
WHERE id = 1;

-- Hide a project (keep data, just don't show it)
UPDATE projects SET is_visible = FALSE WHERE id = 1;

-- Delete a project permanently
DELETE FROM projects WHERE id = 1;


-- ─── DATABASE INFO ───────────────────────────────────────────────────────────

-- List all tables
\dt

-- Describe a table's columns
\d contact_messages
\d projects

-- Show table sizes
SELECT
    relname AS table_name,
    pg_size_pretty(pg_total_relation_size(relid)) AS total_size
FROM pg_catalog.pg_statio_user_tables
ORDER BY pg_total_relation_size(relid) DESC;
