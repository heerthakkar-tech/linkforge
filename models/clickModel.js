const db = require("../db");

// Insert a new click
const insertClick = async (urlId, device, browser, ref) => {
  await db.query(
    "INSERT INTO clicks (url_id, device_type, browser, referrer) VALUES (?, ?, ?, ?)",
    [urlId, device, browser, ref],
  );
};

// Get total clicks for a URL
const getTotalClicks = async (urlId) => {
  const [[result]] = await db.query(
    "SELECT COUNT(*) AS total_clicks FROM clicks WHERE url_id = ?",
    [urlId],
  );
  return result.total_clicks;
};

// Get clicks per day
const getClicksPerDay = async (urlId) => {
  const [result] = await db.query(
    `SELECT DATE_FORMAT(CONVERT_TZ(created_at, '+00:00', '+05:30'), '%Y-%m-%d') AS date,
            COUNT(*) AS clicks
     FROM clicks WHERE url_id = ?
     GROUP BY DATE_FORMAT(CONVERT_TZ(created_at, '+00:00', '+05:30'), '%Y-%m-%d')
     ORDER BY date`,
    [urlId],
  );
  return result;
};

// Get clicks by device
const getClicksByDevice = async (urlId) => {
  const [result] = await db.query(
    "SELECT device_type, COUNT(*) AS count FROM clicks WHERE url_id = ? GROUP BY device_type",
    [urlId],
  );
  return result;
};

// Get clicks by browser
const getClicksByBrowser = async (urlId) => {
  const [result] = await db.query(
    "SELECT browser, COUNT(*) AS count FROM clicks WHERE url_id = ? GROUP BY browser",
    [urlId],
  );
  return result;
};

// Get clicks by referrer
const getClicksByReferrer = async (urlId) => {
  const [result] = await db.query(
    "SELECT referrer, COUNT(*) AS count FROM clicks WHERE url_id = ? GROUP BY referrer",
    [urlId],
  );
  return result;
};

module.exports = {
  insertClick,
  getTotalClicks,
  getClicksPerDay,
  getClicksByDevice,
  getClicksByBrowser,
  getClicksByReferrer,
};
