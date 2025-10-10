// controllers/authController.js
import bcrypt from "bcrypt";
import { registerUser, findUserByUsername } from "../models/userModel.js";

export const showRegister = (req, res) => res.render("register");

export const showLogin = (req, res) => res.render("login");

export const register = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    req.flash("error", "All fields are required.");
    return res.redirect("/register");
  }
  try {
    await registerUser(username, password);
    req.flash("success", "Account created. Please log in.");
    res.redirect("/login");
  } catch {
    req.flash("error", "Username already exists.");
    res.redirect("/register");
  }
};

export const login = async (req, res) => {
  const { username, password } = req.body;
  const user = await findUserByUsername(username);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    req.flash("error", "Invalid credentials.");
    return res.redirect("/login");
  }
  req.session.user = user;
  res.redirect("/products");
};

export const logout = (req, res) => {
  req.session.destroy(() => res.redirect("/"));
};
