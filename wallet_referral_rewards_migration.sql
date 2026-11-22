-- ==============================================================================
-- Karya Saarthi: Refer & Earn Wallet Rewards & 1-Year Expiration Schema
-- ==============================================================================

-- 1. Table: wallet_reward_credits
CREATE TABLE IF NOT EXISTS wallet_reward_credits (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  user_email VARCHAR(255),
  referral_code VARCHAR(32),
  referred_user_name VARCHAR(255),
  amount NUMERIC(10, 2) NOT NULL DEFAULT 500.00,
  remaining_amount NUMERIC(10, 2) NOT NULL DEFAULT 500.00,
  earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'used', 'expired')),
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for lightning-fast active balance and FIFO lookup
CREATE INDEX IF NOT EXISTS idx_wallet_credits_user_status ON wallet_reward_credits(user_id, status);
CREATE INDEX IF NOT EXISTS idx_wallet_credits_expires_at ON wallet_reward_credits(expires_at ASC);

-- 2. Table: wallet_transactions
CREATE TABLE IF NOT EXISTS wallet_transactions (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('credit', 'debit', 'expired')),
  amount NUMERIC(10, 2) NOT NULL,
  description TEXT NOT NULL,
  credit_id VARCHAR(64) REFERENCES wallet_reward_credits(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_wallet_txns_user ON wallet_transactions(user_id, created_at DESC);

-- 3. Stored Procedure: Auto-expire rewards past 1-year validity
CREATE OR REPLACE FUNCTION expire_overdue_wallet_rewards()
RETURNS INTEGER AS $$
DECLARE
  expired_row RECORD;
  expired_count INTEGER := 0;
BEGIN
  FOR expired_row IN
    SELECT id, user_id, remaining_amount
    FROM wallet_reward_credits
    WHERE status = 'active'
      AND expires_at < NOW()
      AND remaining_amount > 0
  LOOP
    -- Mark credit as expired
    UPDATE wallet_reward_credits
    SET status = 'expired',
        remaining_amount = 0,
        updated_at = NOW()
    WHERE id = expired_row.id;

    -- Log transaction
    INSERT INTO wallet_transactions (id, user_id, type, amount, description, credit_id, created_at)
    VALUES (
      'txn-exp-' || expired_row.id || '-' || FLOOR(EXTRACT(EPOCH FROM NOW())),
      expired_row.user_id,
      'expired',
      expired_row.remaining_amount,
      'Expired (1-Year Validity Ended) - ₹' || expired_row.remaining_amount || ' from referral reward',
      expired_row.id,
      NOW()
    );

    expired_count := expired_count + 1;
  END LOOP;

  RETURN expired_count;
END;
$$ LANGUAGE plpgsql;
