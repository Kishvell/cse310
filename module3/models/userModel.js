// models/userModel.js
// Functions for managing users

import bcrypt from "bcrypt";
import { pool } from "./db.js";

export async function registerUser(username, password) {
  const hashed = await bcrypt.hash(password, 10);
  const result = await pool.query(
    "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id",
    [username, hashed]
  );
  return result.rows[0];
}

export async function findUserByUsername(username) {
  const result = await pool.query("SELECT * FROM users WHERE username = $1", [
    username,
  ]);
  return result.rows[0];
}
