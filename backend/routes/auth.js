import express from "express";
import { getUserByEmail, insertUser } from "../controllers/userController.js";
import {
  deleteSessionByToken,
  insertSession,
} from "../controllers/sessionController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", async (req, res) => {
  const { name, email, pass } = req.body;

  let existingUser = await getUserByEmail(email);

  if (existingUser) {
    return res.status(409).json({
      message: "Email already registered",
    });
  }

  const newUser = {
    id: crypto.randomUUID(),
    name,
    email,
    pass,
  };

  await insertUser(newUser);

  res.status(201).json({
    message: "Account created successfully",
  });
});

router.post("/login", async (req, res) => {
  const { email, pass } = req.body;
  const user = await getUserByEmail(email);

  if (!user || user.pass !== pass) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  const token = crypto.randomUUID();

  await insertSession({
    token,
    userId: user._id,
  });

  res.json({
    message: "Login successful",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
});

router.post("/logout", auth, async (req, res) => {
  const token = req.token;
  await deleteSessionByToken(token);
  res.json({
    message: "Logged out successfully",
  });
});

export default router;
