import Appointment from "../models/Appointment.js";

// Book Appointment
export const bookAppointment = async (req, res) => {
  try {
    const {
      patientName,
      patientEmail,
      patientPhone,
      doctorName,
      doctor,
      appointmentDate,
      appointmentTime,
      reason,
    } = req.body;

    const finalDoctorName = doctorName || doctor || "Dr. John Smith";
    const finalPatientName = patientName || (req.user ? req.user.name : "Patient");
    const finalPatientEmail = patientEmail || (req.user ? req.user.email : "");
    const finalPatientPhone = patientPhone || (req.user ? req.user.phone : "");

    if (!finalPatientName || !finalPatientEmail || !finalPatientPhone || !appointmentDate || !appointmentTime) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields (Name, Email, Phone, Date, Time).",
      });
    }

    const appointment = await Appointment.create({
      patientName: finalPatientName,
      patientEmail: finalPatientEmail,
      patientPhone: finalPatientPhone,
      doctorName: finalDoctorName,
      appointmentDate,
      appointmentTime,
      reason: reason || "General Consultation",
      status: "Pending",
    });

    res.status(201).json({
      success: true,
      message: "Appointment Booked Successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Appointments
export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      appointments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Appointment
export const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment Not Found",
      });
    }

    res.status(200).json({
      success: true,
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Appointment Status
export const updateAppointmentStatus = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Appointment Status Updated Successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Cancel Appointment
export const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Appointment Cancelled Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get My Appointments
export const getMyAppointments = async (req, res) => {
  try {
    let filter = {};
    if (req.user) {
      filter = {
        $or: [
          { patientEmail: req.user.email },
          { patientName: req.user.name },
        ],
      };
    }

    const appointments = await Appointment.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      appointments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};