require("dotenv").config();
const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth");
const urlRoutes = require("./routes/urlRoutes");

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.json());

// Logger Middleware
const logger = (req, res, next) => {
  const time = new Date().toLocaleTimeString();
  console.log(`[${time}] ${req.method} ${req.url}`);
  next();
};
app.use(logger);

// Routes
app.use("/auth", authRoutes);
app.use("/", urlRoutes);

app.listen(process.env.PORT || 8080, "0.0.0.0", () => {
  console.log(`Server running on port ${process.env.PORT || 8080}`);
});
