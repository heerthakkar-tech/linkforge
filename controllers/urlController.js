const { nanoid } = require("nanoid");
const validator = require("validator");
const urlModel = require("../models/urlModel");
const clickModel = require("../models/clickModel");

// Home page
const getHome = (req, res) => {
  res.render("index", { shortUrl: null, message: null });
};

// Shorten URL
const shortenUrl = async (req, res) => {
  const longUrl = req.body.longUrl;
  const customCode = req.body.customCode;
  const userId = req.user.userId;

  if (!validator.isURL(longUrl, { require_protocol: true })) {
    return res.render("index", {
      shortUrl: null,
      message:
        "Invalid URL. Please enter a valid URL starting with http:// or https://",
    });
  }

  try {
    const existing = await urlModel.findByLongUrl(longUrl, userId);

    if (existing.length > 0) {
      return res.render("index", {
        shortUrl: existing[0].short_code,
        message: "This URL was already shortened.",
      });
    }

    const shortCode =
      customCode && customCode.trim() !== ""
        ? customCode.trim().toLowerCase()
        : nanoid(6);

    await urlModel.createUrl(shortCode, longUrl, userId);

    res.render("index", {
      shortUrl: shortCode,
      message: "New short URL created!",
    });
  } catch (err) {
    console.log(err);
    if (err.code === "ER_DUP_ENTRY") {
      return res.render("index", {
        shortUrl: null,
        message:
          "That custom short code is already taken! Please try a different one.",
      });
    }
    res.render("index", {
      shortUrl: null,
      message: "Something went wrong. Please try again.",
    });
  }
};

// Get history
const getHistory = async (req, res) => {
  const userId = req.user.userId;
  try {
    const history = await urlModel.getUrlsByUser(userId);
    res.render("history", { history });
  } catch (err) {
    console.log(err);
    res.send("Database error: " + err.message);
  }
};

// Delete URL
const deleteUrl = async (req, res) => {
  const userId = req.user.userId;
  const code = req.params.code;
  try {
    const result = await urlModel.deleteUrl(code, userId);

    if (result.affectedRows === 0) {
      return res.status(403).send("Not authorized to delete this link");
    }

    res.redirect("/history");
  } catch (err) {
    console.log(err);
    res.send("Database error: " + err.message);
  }
};

// Redirect short URL
const redirectUrl = async (req, res) => {
  const code = req.params.code;

  if (code === "favicon.ico") return res.status(204).end();

  const userAgent = req.headers["user-agent"];
  const referrer = req.headers["referer"];

  let device = "desktop";
  if (userAgent && userAgent.includes("Mobile")) device = "mobile";

  let browser = "Other";
  if (userAgent) {
    if (userAgent.includes("Edg")) browser = "Edge";
    else if (userAgent.includes("OPR") || userAgent.includes("Opera"))
      browser = "Opera";
    else if (userAgent.includes("Firefox")) browser = "Firefox";
    else if (userAgent.includes("Chrome")) browser = "Chrome";
    else if (userAgent.includes("Safari")) browser = "Safari";
  }

  const ref = referrer || null;
  const cookieName = `clicked_${code}`;

  try {
    const result = await urlModel.findByShortCode(code);

    if (result.length === 0) return res.send("Short URL not found");

    const urlId = result[0].id;
    const longUrl = result[0].long_url;

    if (req.cookies[cookieName]) {
      return res.redirect(longUrl);
    }

    await clickModel.insertClick(urlId, device, browser, ref);
    await urlModel.incrementClicks(urlId);

    res.cookie(cookieName, "1", { maxAge: 5000 });
    res.redirect(longUrl);
  } catch (err) {
    console.log(err);
    res.send("Database error: " + err.message);
  }
};

// Analytics
const getAnalytics = async (req, res) => {
  const code = req.params.code;
  const userId = req.user.userId;

  try {
    const urlResult = await urlModel.findUrlForAnalytics(code, userId);

    if (urlResult.length === 0) {
      return res.status(403).send("Not authorized to view this analytics");
    }

    const urlId = urlResult[0].id;

    const totalClicks = await clickModel.getTotalClicks(urlId);
    const perDayResult = await clickModel.getClicksPerDay(urlId);
    const deviceResult = await clickModel.getClicksByDevice(urlId);
    const browserResult = await clickModel.getClicksByBrowser(urlId);
    const referrerResult = await clickModel.getClicksByReferrer(urlId);

    res.render("analytics", {
      totalClicks,
      perDayResult,
      deviceResult,
      browserResult,
      referrerResult,
    });
  } catch (err) {
    console.log(err);
    res.send("Database error: " + err.message);
  }
};

module.exports = {
  getHome,
  shortenUrl,
  getHistory,
  deleteUrl,
  redirectUrl,
  getAnalytics,
};
