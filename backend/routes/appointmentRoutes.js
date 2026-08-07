import express from "express";

import {
  bookAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointmentStatus,
  cancelAppointment,
  getMyAppointments,
} from "../controllers/appointmentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, bookAppointment);
router.get("/", protect, getAppointments);
router.get("/my", protect, getMyAppointments);
router.get("/:id", protect, getAppointmentById);
router.put("/:id/status", protect, updateAppointmentStatus);
router.delete("/:id", protect, cancelAppointment);

export default router;