import Appointment from "../models/Appointment.js";


// Book Appointment
export const bookAppointment = async (req, res) => {
  try {

    const {
      doctor,
      appointmentDate,
      appointmentTime,
      reason
    } = req.body;


    // Prevent Double Booking
    const existingAppointment = await Appointment.findOne({
      doctor,
      appointmentDate,
      appointmentTime,
      status: {
        $ne: "Cancelled"
      }
    });


    if (existingAppointment) {
      return res.status(400).json({
        success: false,
        message: "Doctor is already booked for this time slot"
      });
    }


    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor,
      appointmentDate,
      appointmentTime,
      reason
    });


    res.status(201).json({
      success: true,
      message: "Appointment Booked Successfully",
      appointment
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};



// Get All Appointments
export const getAppointments = async (req, res) => {
  try {

    const appointments = await Appointment.find()
      .populate("patient", "name email phone")
      .populate("doctor", "name specialization");


    res.status(200).json({
      success: true,
      appointments
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};



// Get Single Appointment
export const getAppointmentById = async (req, res) => {
  try {

    const appointment = await Appointment.findById(req.params.id)
      .populate("patient", "name email phone")
      .populate("doctor", "name specialization");


    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment Not Found"
      });
    }


    res.status(200).json({
      success: true,
      appointment
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};



// Update Appointment Status
export const updateAppointmentStatus = async (req, res) => {
  try {

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status
      },
      {
        new: true
      }
    );


    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment Not Found"
      });
    }


    res.status(200).json({
      success: true,
      message: "Appointment Status Updated Successfully",
      appointment
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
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
        message: "Appointment Not Found"
      });
    }


    res.status(200).json({
      success: true,
      message: "Appointment Cancelled Successfully"
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};



// Get My Appointments
export const getMyAppointments = async (req, res) => {
  try {

    const appointments = await Appointment.find({
      patient: req.user._id
    })
      .populate("doctor", "name specialization experience consultationFee")
      .sort({
        createdAt: -1
      });


    res.status(200).json({
      success: true,
      appointments
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};