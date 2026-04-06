const db = require("../db");

// Find user by email
const findByEmail = async (email) => {
  const [result] = await db.query("SELECT * FROM users WHERE email = ?", [
    email,
  ]);
  return result;
};

// Create new user
const createUser = async (email, hashedPassword) => {
  const [result] = await db.query(
    "INSERT INTO users(email, password) VALUES (?, ?)",
    [email, hashedPassword],
  );
  return result;
};

module.exports = { findByEmail, createUser };
