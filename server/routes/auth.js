
const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth");

// Register a regular user
router.post("/signup", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (
      !name ||
      !email ||
      !password ||
      password.length < 8
    ) {
      return res.status(400).json({
        message: "Name, email and password (8+ characters) required"
      });
    }

    const normalized = email.trim().toLowerCase();

    const existingUser = await User.exists({
      email: normalized
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    const user = await User.create({
      name,
      email: normalized,
      password: await bcrypt.hash(password, 12),
      role: "user"
    });

    res.status(201).json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    });
  } catch (error) {
    next(error);
  }
});

// Sign in
router.post("/signin", async (req, res, next) => {
  try {
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();

    const password = req.body.password || "";

    const user = await User.findOne({ email });

    if (
      !user ||
      !(await bcrypt.compare(password, user.password))
    ) {
      return res.status(401).json({
        message: "Invalid credentials"
      });
    }

    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
});

// Sign out
router.get("/signout", (req, res) => {
  res.json({
    message: "Sign out by clearing the client JWT."
  });
});

router.post("/signout", (req, res) => {
  res.json({
    message: "Sign out by clearing the client JWT."
  });
});

// Get current user
router.get("/me", auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id)
      .select("-password");

    if (!user) {
      return res.status(401).json({
        message: "Account not found"
      });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});

module.exports = router;

