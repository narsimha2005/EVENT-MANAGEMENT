-- ================================================
-- EventFlow Database Schema
-- Run this file in MySQL Workbench:
--   File > Open SQL Script > Select this file
--   Then press Ctrl+Shift+Enter to run all
-- ================================================

-- Create and select the database
CREATE DATABASE IF NOT EXISTS eventflow_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE eventflow_db;

-- ================================================
-- TABLE: users
-- ================================================
CREATE TABLE IF NOT EXISTS users (
    id         BIGINT       AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(150) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    role       VARCHAR(20)  NOT NULL DEFAULT 'USER',
    created_at DATETIME     DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_users_email (email)
);

-- ================================================
-- TABLE: events
-- ================================================
CREATE TABLE IF NOT EXISTS events (
    id              BIGINT         AUTO_INCREMENT PRIMARY KEY,
    title           VARCHAR(200)   NOT NULL,
    description     TEXT,
    location        VARCHAR(300)   NOT NULL,
    event_date      DATETIME       NOT NULL,
    price           DECIMAL(10,2)  NOT NULL DEFAULT 0.00,
    capacity        INT            NOT NULL,
    available_seats INT            NOT NULL,
    category        VARCHAR(100),
    image_url       VARCHAR(500),
    created_at      DATETIME       DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME       DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_events_date     (event_date),
    INDEX idx_events_category (category)
);

-- ================================================
-- TABLE: bookings
-- ================================================
CREATE TABLE IF NOT EXISTS bookings (
    id                BIGINT         AUTO_INCREMENT PRIMARY KEY,
    user_id           BIGINT         NOT NULL,
    event_id          BIGINT         NOT NULL,
    ticket_count      INT            NOT NULL DEFAULT 1,
    total_price       DECIMAL(10,2)  NOT NULL,
    status            VARCHAR(20)    NOT NULL DEFAULT 'CONFIRMED',
    booking_reference VARCHAR(30)    UNIQUE,
    booked_at         DATETIME       DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_booking_user  FOREIGN KEY (user_id)  REFERENCES users(id)  ON DELETE CASCADE,
    CONSTRAINT fk_booking_event FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    INDEX idx_bookings_user  (user_id),
    INDEX idx_bookings_event (event_id)
);

-- ================================================
-- SEED DATA: Default Users
-- admin@eventflow.com / admin123
-- john@example.com   / user123
-- ================================================
INSERT IGNORE INTO users (name, email, password, role) VALUES
    ('Admin User', 'admin@eventflow.com', 'admin123', 'ADMIN'),
    ('John Doe',   'john@example.com',    'user123',  'USER');

-- ================================================
-- SEED DATA: Sample Events
-- ================================================
INSERT IGNORE INTO events (title, description, location, event_date, price, capacity, available_seats, category, image_url) VALUES
(
    'Neon Nights Music Festival',
    'An electrifying night of electronic music with world-class DJs spinning the hottest beats. Expect stunning light shows and an unforgettable atmosphere.',
    'Riverside Arena, New York, NY',
    DATE_ADD(NOW(), INTERVAL 10 DAY),
    79.99, 500, 500, 'Music', '🎵'
),
(
    'Future Tech Summit 2025',
    'The premier technology conference featuring keynotes from industry leaders, hands-on workshops on AI and Web3, and invaluable networking opportunities.',
    'Silicon Convention Center, San Francisco, CA',
    DATE_ADD(NOW(), INTERVAL 15 DAY),
    149.00, 300, 300, 'Tech', '💻'
),
(
    'Street Food and Art Festival',
    'A celebration of global flavors and local artistry! Enjoy street food from 30+ vendors, live art installations, and performances from local musicians.',
    'Downtown Arts District, Austin, TX',
    DATE_ADD(NOW(), INTERVAL 7 DAY),
    25.00, 1000, 1000, 'Food', '🍕'
),
(
    'Champions League Watch Party',
    'Watch the biggest football match of the season on a giant 40-foot screen with fellow fans! Food, drinks, and incredible atmosphere guaranteed.',
    'Sports Bar Central, Chicago, IL',
    DATE_ADD(NOW(), INTERVAL 3 DAY),
    15.00, 200, 200, 'Sports', '⚽'
),
(
    'Modern Art Gala',
    'An exclusive evening showcasing emerging contemporary artists. Enjoy curated exhibits, meet the artists, and bid in our charity auction.',
    'Metropolitan Gallery, Los Angeles, CA',
    DATE_ADD(NOW(), INTERVAL 20 DAY),
    55.00, 150, 150, 'Arts', '🎨'
),
(
    'Startup Pitch Night',
    'Watch 10 promising startups pitch their ideas to a panel of top venture capitalists. Network with entrepreneurs, investors, and innovators.',
    'Innovation Hub, Seattle, WA',
    DATE_ADD(NOW(), INTERVAL 12 DAY),
    0.00, 250, 250, 'Business', '🚀'
),
(
    'Jazz and Blues Evening',
    'An intimate evening of jazz and blues featuring award-winning musicians in an elegant venue. Fine dining, craft cocktails, and soulful performances.',
    'Blue Note Lounge, New Orleans, LA',
    DATE_ADD(NOW(), INTERVAL 25 DAY),
    45.00, 100, 100, 'Music', '🎷'
),
(
    'Cloud and DevOps Workshop',
    'Hands-on workshop covering Kubernetes, Docker, CI/CD pipelines, and cloud-native architecture. Perfect for developers leveling up DevOps skills.',
    'Tech Campus, Denver, CO',
    DATE_ADD(NOW(), INTERVAL 18 DAY),
    89.00, 80, 80, 'Tech', '☁️'
);

-- ================================================
-- VERIFY: Check tables were created
-- ================================================
SELECT 'Users'    AS TableName, COUNT(*) AS RowCount FROM users
UNION ALL
SELECT 'Events',                COUNT(*)              FROM events
UNION ALL
SELECT 'Bookings',              COUNT(*)              FROM bookings;
