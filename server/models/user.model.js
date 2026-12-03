import mongoose from "mongoose";
import crypto from "node:crypto";

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    required: "Name is required",
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    unique: true,
    match: [/.+@.+\..+/, "Please fill a valid email address"],
    required: "Email is required",
  },
  // "user" can only view; "admin" can create, update and delete.
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
  created: {
    type: Date,
    default: Date.now,
  },
  updated: {
    type: Date,
    default: Date.now,
  },
  hashed_password: {
    type: String,
    required: "Password is required",
    select: false,
  },
  salt: { type: String, select: false },
});

UserSchema.virtual("password")
  .set(function (password) {
    this._password = password;
    this.salt = this.makeSalt();
    this.hashed_password = this.encryptPassword(password);
  })
  .get(function () {
    return this._password;
  });

UserSchema.path("hashed_password").validate(function () {
  if (this._password && this._password.length < 6) {
    this.invalidate("password", "Password must be at least 6 characters.");
  }
  if (this.isNew && !this._password) {
    this.invalidate("password", "Password is required");
  }
}, null);

UserSchema.methods = {
  authenticate: function (plainText) {
    const candidate = Buffer.from(this.encryptPassword(plainText), "hex");
    const stored = Buffer.from(this.hashed_password || "", "hex");
    return (
      candidate.length === stored.length &&
      crypto.timingSafeEqual(candidate, stored)
    );
  },
  encryptPassword: function (password) {
    if (!password) return "";
    return crypto.scryptSync(password, this.salt, 64).toString("hex");
  },
  makeSalt: function () {
    return crypto.randomBytes(16).toString("hex");
  },
};

export default mongoose.model("User", UserSchema);
