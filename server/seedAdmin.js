require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function main() {
  const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;
  if (!MONGO_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) {
    throw new Error("Set MONGO_URI, ADMIN_EMAIL and ADMIN_PASSWORD (8+ characters) in .env");
  }
  const email = ADMIN_EMAIL.trim().toLowerCase();
  await mongoose.connect(MONGO_URI);
  console.log("Connected to database:", mongoose.connection.name);

  // Update the existing administrator by role, even when its email has changed.
  // Refuse to overwrite another user's email or silently create a second admin.
  const admins = await User.find({ role: "admin" });
  if (admins.length > 1) {
    throw new Error("More than one admin exists. Resolve duplicates in MongoDB Compass before resetting.");
  }
  const conflictingUser = await User.findOne({ email });
  if (conflictingUser && (!admins.length || String(conflictingUser._id) !== String(admins[0]._id))) {
    throw new Error("ADMIN_EMAIL already belongs to another account; choose another email.");
  }
  const hash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  if (admins.length === 1) {
    await User.updateOne({ _id: admins[0]._id }, {
      $set: { name: ADMIN_NAME || "Portfolio Admin", email, password: hash, role: "admin" }
    });
    console.log("Existing admin updated (same MongoDB _id).");
  } else {
    await User.create({ name: ADMIN_NAME || "Portfolio Admin", email, password: hash, role: "admin" });
    console.log("Admin account created.");
  }
  const user = await User.findOne({ email });
  const valid = Boolean(user && await bcrypt.compare(ADMIN_PASSWORD, user.password));
  if (!valid) throw new Error("Password verification failed after update.");
  console.log("Admin email:", email);
  console.log("Role:", user.role);
  console.log("Password verification: PASS");
}
main().catch(e => { console.error("Admin setup failed:", e.message); process.exitCode = 1; })
  .finally(async () => { await mongoose.disconnect(); });
