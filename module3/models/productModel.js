// models/productModel.js
// CRUD operations for products

import { pool } from "./db.js";

export async function getProducts() {
  const result = await pool.query("SELECT * FROM products ORDER BY id ASC");
  return result.rows;
}

export async function addProduct(name, price) {
  await pool.query("INSERT INTO products (name, price) VALUES ($1, $2)", [
    name,
    price,
  ]);
}

export async function updateProduct(id, name, price) {
  await pool.query("UPDATE products SET name=$1, price=$2 WHERE id=$3", [
    name,
    price,
    id,
  ]);
}

export async function deleteProduct(id) {
  await pool.query("DELETE FROM products WHERE id=$1", [id]);
}
