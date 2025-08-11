import express from "express";
import { 
  createApplicant, 
  getApplicants, 
  getApplicantById, 
  updateApplicant, 
  deleteApplicant 
} from "../controllers/applicants.controller.js";
import { isAdmin } from "../middlewares/is-admin.js";
import { verifyToken as auth } from "../middlewares/auth.js";

const router = express.Router();

// Create a new applicant - Public route
router.post("/", createApplicant);

// Get all applicants - Protected route (admin only)
router.get("/", auth, isAdmin, getApplicants);

// Get a single applicant - Protected route (admin only)
router.get("/:id", auth, isAdmin, getApplicantById);

// Update an applicant - Protected route (admin only)
router.put("/:id", auth, isAdmin, updateApplicant);

// Delete an applicant - Protected route (admin only)
router.delete("/:id", auth, isAdmin, deleteApplicant);

export default router;