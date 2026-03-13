CREATE TABLE users (
    id INTEGER PRIMARY KEY
);

INSERT INTO users (id) VALUES (1), (2);

CREATE TABLE events (
    id BIGSERIAL PRIMARY KEY,
    channel VARCHAR(255) NOT NULL,
    event_type VARCHAR(255) NOT NULL,
    payload JSONB NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_channel_id ON events(channel, id);

CREATE TABLE user_subscriptions (
    user_id INTEGER NOT NULL,
    channel VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, channel)
);

-- Initial subscriptions
INSERT INTO user_subscriptions (user_id, channel)
VALUES (1, 'test-channel'),
       (1, 'replay-channel'),
       (2, 'alerts');