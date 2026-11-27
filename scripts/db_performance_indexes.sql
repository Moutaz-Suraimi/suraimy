-- ==============================================================================
-- SURIIX Performance & Index Optimization Migration (PostgreSQL / Supabase)
-- ==============================================================================
-- Purpose:
--   1. Accelerate query execution times by eliminating sequential table scans.
--   2. Optimize sorting on `created_at DESC` for paginated queries (LIMIT 20).
--   3. Fast lookup of unread notifications without full table evaluation.
--   4. Prevent N+1 query bottlenecks during joins and user reference lookups.
-- ==============================================================================

-- 1. Table: notifications
-- Used in: fetchForUser, realtime filtering, and unread counts
CREATE INDEX IF NOT EXISTS idx_notifications_user_created 
  ON notifications (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_notifications_role_created 
  ON notifications (role, created_at DESC) 
  WHERE role IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_notifications_unread 
  ON notifications (user_id, is_read) 
  WHERE is_read = FALSE;

CREATE INDEX IF NOT EXISTS idx_notifications_composite_fetch 
  ON notifications (user_id, role, created_at DESC);

-- 2. Table: notification_logs
-- Used for asynchronous operational and audit logging
CREATE INDEX IF NOT EXISTS idx_notification_logs_created 
  ON notification_logs (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_notification_logs_command_status 
  ON notification_logs (command, status);

-- 3. Table: support_messages
-- Used for customer contact inquiries and support tracking
CREATE INDEX IF NOT EXISTS idx_support_messages_created 
  ON support_messages (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_support_messages_email 
  ON support_messages (email);

-- 4. Table: users
-- Used for referral codes and user profile lookups
CREATE INDEX IF NOT EXISTS idx_users_referral_code 
  ON users (referral_code) 
  WHERE referral_code IS NOT NULL;

-- 5. Foreign Key & Relationship indexes to eliminate N+1 latency
-- (Applied conditionally if tables exist in the schema)
DO $$
BEGIN
  -- If orders table exists, index user_id and created_at
  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'orders') THEN
    EXECUTE 'CREATE INDEX IF NOT EXISTS idx_orders_user_created ON orders (user_id, created_at DESC)';
  END IF;

  -- If wallets / wallet_transactions exist
  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'wallet_transactions') THEN
    EXECUTE 'CREATE INDEX IF NOT EXISTS idx_wallet_tx_user_created ON wallet_transactions (user_id, created_at DESC)';
  END IF;
END $$;
