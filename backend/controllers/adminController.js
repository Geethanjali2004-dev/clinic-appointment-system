import User from "../models/User.js";
import Doctor from "../models/Doctor.js";
import Appointment from "../models/Appointment.js";


// Admin Dashboard Stats
export const getDashboardStats = async (req, res) => {
  try {

    const totalPatients = await User.countDocuments({
      role: "patient"
    });


    const totalDoctors = await Doctor.countDocuments();


    const totalAppointments = await Appointment.countDocuments();


    const today = new Date();

    today.setHours(0,0,0,0);


    const todayAppointments = await Appointment.countDocuments({
      appointmentDate: {
        $gte: today
      }
    });


    res.status(200).json({

      success: true,

      dashboard: {
        totalPatients,
        totalDoctors,
        totalAppointments,
        todayAppointments
      }

    });


  } catch(error) {

    res.status(500).json({
      success:false,
      message:error.message
    });

  }
};