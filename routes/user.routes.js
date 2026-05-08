import { Router } from "express";

import {
  signUp,
  createOrUpdateUser,
  getUserByEmail,
  getUserById,
} from "../controllers/user.controller.js";

const router = Router();

// create user
router.post("/signup", signUp);

// create or update
router.put("/:id", createOrUpdateUser);

// get by email
router.get("/by-email", getUserByEmail);

// get by id
router.get("/:id", getUserById);

export default router;
