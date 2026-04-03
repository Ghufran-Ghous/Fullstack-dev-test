CREATE TABLE alert_rules (
    id SERIAL PRIMARY KEY,
    campaign_id INTEGER,
    metric VARCHAR(50),
    operator VARCHAR(10),
    threshold NUMERIC
);

CREATE TABLE alerts (
    id SERIAL PRIMARY KEY,
    campaign_id INTEGER,
    message TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
