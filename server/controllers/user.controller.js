import User from "../models/user.model.js";
import extend from "lodash/extend.js";
import errorHandler from "../helpers/dbErrorHandler.js";

const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  created: user.created,
  updated: user.updated,
});

// POST /api/users  (Sign up). New accounts are always "user"; the role
// field from the request body is ignored so nobody can sign up as admin.
const create = async (req, res) => {
  try {
    const user = new User({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
      role: "user",
    });
    await user.save();
    return res
      .status(201)
      .json({ ...publicUser(user), message: "Successfully signed up!" });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

const list = async (req, res) => {
  try {
    const users = await User.find().select("name email role updated created");
    return res.json(users);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

const userByID = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found." });
    req.profile = user;
    next();
  } catch {
    return res.status(400).json({ error: "Could not retrieve user." });
  }
};

const read = (req, res) => res.json(publicUser(req.profile));

const update = async (req, res) => {
  try {
    const user = req.profile;
    const updates = Object.fromEntries(
      Object.entries({ name: req.body.name, email: req.body.email }).filter(
        ([, value]) => value !== undefined,
      ),
    );
    if (req.body.password) updates.password = req.body.password;
    // Only an admin may change roles.
    if (req.body.role && req.auth?.role === "admin") updates.role = req.body.role;
    extend(user, updates);
    user.updated = Date.now();
    await user.save();
    return res.json(publicUser(user));
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

const remove = async (req, res) => {
  try {
    await req.profile.deleteOne();
    return res.json({ message: "User deleted successfully." });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// Deletes every non-admin account (keeps the hardcoded admin).
const removeAll = async (req, res) => {
  try {
    const result = await User.deleteMany({ role: { $ne: "admin" } });
    return res.json({ deletedCount: result.deletedCount });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

export default { create, userByID, read, list, remove, removeAll, update };
