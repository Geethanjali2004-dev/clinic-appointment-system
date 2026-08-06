import express from "express";

import {
  bookAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointmentStatus,
  cancelAppointment,
  getMyAppointments
} from "../controllers/appointmentController.js";

import { protect } from "../middleware/authMiddleware.js";


const router = express.Router();


// Book Appointment
router.post("/", protect, bookAppointment);


// Get All Appointments
router.get("/", protect, getAppointments);


// Get My Appointments
router.get("/my", protect, getMyAppointments);


// Get Single Appointment
router.get("/:id", protect, getAppointmentById);


// Update Status
router.put("/:id/status", protect, updateAppointmentStatus);


// Cancel Appointment
router.delete("/:id", protect, cancelAppointment);


export default router;