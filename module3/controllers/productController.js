// controllers/productController.js
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../models/productModel.js";

export const listProducts = async (req, res) => {
  if (!req.session.user) return res.redirect("/login");
  const products = await getProducts();
  res.render("products", { products });
};

export const createProduct = async (req, res) => {
  const { name, price } = req.body;
  if (!name || !price) {
    req.flash("error", "All fields required.");
    return res.redirect("/products");
  }
  await addProduct(name, price);
  req.flash("success", "Product added!");
  res.redirect("/products");
};

export const editProduct = async (req, res) => {
  await updateProduct(req.params.id, req.body.name, req.body.price);
  req.flash("success", "Product updated!");
  res.redirect("/products");
};

export const removeProduct = async (req, res) => {
  await deleteProduct(req.params.id);
  req.flash("success", "Product deleted!");
  res.redirect("/products");
};
