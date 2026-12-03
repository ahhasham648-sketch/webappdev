import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { expressjwt } from "express-jwt";
import config from "./../../config/config.js";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: config.env === "production",
};

// POST /auth/signin
const signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }
    const user = await User.findOne({ email: email.toLowerCase().trim() }).select(
      "+hashed_password +salt",
    );
    if (!user) return res.status(401).json({ error: "User not found." });
    if (!user.authenticate(password)) {
      return res.status(401).json({ error: "Email and password don't match." });
    }
    const token = jwt.sign({ _id: user._id, role: user.role }, config.jwtSecret, {
      algorithm: "HS256",
      expiresIn: "1h",
    });
    res.cookie("t", token, { ...cookieOptions, maxAge: 60 * 60 * 1000 });
    return res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch {
    return res.status(401).json({ error: "Could not sign in." });
  }
};

// GET /auth/signout
const signout = (req, res) => {
  res.clearCookie("t", cookieOptions);
  return res.status(200).json({ message: "Signed out." });
};

// Protects a route: requires a valid JWT in the Authorization header
// ("Bearer <token>") or in the "t" cookie. Decoded payload goes to req.auth.
const requireSignin = expressjwt({
  secret: config.jwtSecret,
  algorithms: ["HS256"],
  requestProperty: "auth",
  getToken: (req) => {
    const header = req.headers.authorization;
    if (header && header.startsWith("Bearer ")) return header.slice(7);
    return req.cookies?.t;
  },
});

// The signed-in user may only change their own account (admins may change any).
const hasAuthorization = (req, res, next) => {
  const authorized =
    req.profile &&
    req.auth &&
    (req.profile._id.toString() === req.auth._id || req.auth.role === "admin");
  if (!authorized) {
    return res.status(403).json({ error: "User is not authorized." });
  }
  next();
};

// Only admins may create, update or delete portfolio data.
// The role is read from the database so a demoted user loses access at once.
const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.auth?._id).select("role");
    if (!user || user.role !== "admin") {
      return res.status(403).json({ error: "Admin access required." });
    }
    next();
  } catch {
    return res.status(403).json({ error: "Admin access required." });
  }
};

export default { signin, signout, requireSignin, hasAuthorization, isAdmin };
