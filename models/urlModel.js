const db = require("../db");

// Check if user already shortened this URL
const findByLongUrl = async (longUrl, userId) => {
  const [result] = await db.query(
    "SELECT short_code FROM urls WHERE long_url = ? AND user_id = ?",
    [longUrl, userId],
  );
  return result;
};

// Save new URL to database
const createUrl = async (shortCode, longUrl, userId) => {
  await db.query(
    "INSERT INTO urls (short_code, long_url, user_id, created_at, clicks) VALUES (?, ?, ?, NOW(), 0)",
    [shortCode, longUrl, userId],
  );
};

// Get all URLs for a specific user
const getUrlsByUser = async (userId) => {
  const [result] = await db.query(
    "SELECT * FROM urls WHERE user_id = ? ORDER BY created_at DESC",
    [userId],
  );
  return result;
};

// Find URL by short code
const findByShortCode = async (code) => {
  const [result] = await db.query(
    "SELECT id, long_url FROM urls WHERE short_code = ?",
    [code],
  );
  return result;
};

// Delete a URL
const deleteUrl = async (code, userId) => {
  const [result] = await db.query(
    "DELETE FROM urls WHERE short_code = ? AND user_id = ?",
    [code, userId],
  );
  return result;
};

// Get URL for analytics
const findUrlForAnalytics = async (code, userId) => {
  const [result] = await db.query(
    "SELECT id FROM urls WHERE short_code = ? AND user_id = ?",
    [code, userId],
  );
  return result;
};

// Update click count
const incrementClicks = async (urlId) => {
  await db.query("UPDATE urls SET clicks = clicks + 1 WHERE id = ?", [urlId]);
};

module.exports = {
  findByLongUrl,
  createUrl,
  getUrlsByUser,
  findByShortCode,
  deleteUrl,
  findUrlForAnalytics,
  incrementClicks,
};
