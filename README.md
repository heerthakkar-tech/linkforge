# LinkForge - URL Shortener

A full stack URL shortener web application built with Node.js, Express, MySQL and EJS. LinkForge allows users to shorten long URLs, track click analytics, generate QR codes and manage their links from a personal dashboard.

## Live Demo

https://linkforge-production.up.railway.app

---

## Features

- User authentication with signup and login
- Shorten long URLs with auto generated or custom short codes
- QR code generation for every shortened URL
- Click analytics with device, browser and referrer tracking
- Per day click statistics
- URL history dashboard for each user
- Delete URLs from dashboard
- Cookie based JWT authentication
- URL expiry date support

---

## Tech Stack

- Runtime — Node.js
- Framework — Express.js
- Database — MySQL with mysql2
- Template Engine — EJS
- Authentication — JWT and bcrypt
- Architecture — MVC
- Deployment — Railway

---

## Project Structure

linkforge/
├── controllers/
│ ├── authController.js
│ └── urlController.js
├── models/
│ ├── userModel.js
│ ├── urlModel.js
│ └── clickModel.js
├── routes/
│ ├── auth.js
│ └── urlRoutes.js
├── middleware/
│ ├── authMiddleware.js
│ └── validate.js
├── views/
│ ├── index.ejs
│ ├── login.ejs
│ ├── history.ejs
│ └── analytics.ejs
├── app.js
├── db.js
└── .env

---

## Database Tables

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at DATETIME DEFAULT NOW()
);

CREATE TABLE urls (
  id INT AUTO_INCREMENT PRIMARY KEY,
  short_code VARCHAR(20) UNIQUE,
  long_url TEXT NOT NULL,
  created_at DATETIME,
  clicks INT DEFAULT 0,
  user_id INT,
  expires_at DATETIME NULL
);

CREATE TABLE clicks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  url_id INT NOT NULL,
  device_type VARCHAR(20),
  browser VARCHAR(50),
  referrer TEXT,
  created_at DATETIME DEFAULT NOW()
);
```

---

## Environment Variables

Create a .env file in the root folder and add these:
DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
DB_PORT=your_database_port
JWT_SECRET=your_jwt_secret_key
PORT=8080

---

## Installation and Setup

1. Clone the repository
   git clone https://github.com/heerthakkar-tech/linkforge.git
   cd linkforge

2. Install dependencies
   npm install

3. Create a .env file and add your environment variables

4. Set up your MySQL database and run the CREATE TABLE queries above

5. Start the server
   node app.js

6. Open your browser and visit
   http://localhost:8080

---

## How It Works

1. User signs up or logs in
2. JWT token is generated and stored in a cookie
3. User pastes a long URL and clicks Shorten
4. A unique short code is generated and saved to the database
5. User shares the short URL
6. When someone visits the short URL, the app records the click with device and browser info and redirects to the original URL
7. User can view analytics for each URL from the history dashboard

---

## Author

Heer Thakkar
GitHub - https://github.com/heerthakkar-tech
