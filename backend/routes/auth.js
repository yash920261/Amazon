import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import express from "express";
import { getUserByEmail, insertUser } from "../controllers/userController.js";


const router = express.Router();

router.post("/signup", async (req, res) => {
  const { name, email, pass } = req.body;

  let existingUser = await getUserByEmail(email);

  if (existingUser) {
    return res.status(409).json({
      message: "Email already registered",
    });
  }

  const hashedPass = await bcrypt.hash(pass, 10);

  const newUser = {
    id: crypto.randomUUID(),
    name,
    email,
    pass: hashedPass,
  };

  await insertUser(newUser);

  res.status(201).json({
    message: "Account created successfully",
  });
});

router.post("/login", async (req, res) => {
  const { email, pass } = req.body;
  const user = await getUserByEmail(email);

  const isPassCorrect = await bcrypt.compare(pass, user.pass);

  if (!user || !isPassCorrect) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  const token = jwt.sign(
    {
      userId : user._id,
      email : user.email
    },
    process.env.JWT_SECRET,
    {
      expiresIn: '7d'
    }
  );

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


export default router;
