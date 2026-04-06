const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const urlController = require("../controllers/urlController");

router.get("/", urlController.getHome);
router.get("/login", (req, res) => res.render("login"));
router.post("/shorten", authMiddleware, urlController.shortenUrl);
router.get("/history", authMiddleware, urlController.getHistory);
router.get("/delete/:code", authMiddleware, urlController.deleteUrl);
router.get("/analytics/:code", authMiddleware, urlController.getAnalytics);
router.get("/:code", urlController.redirectUrl);

module.exports = router;
