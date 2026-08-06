import Doctor from "../models/Doctor.js";


// Add Doctor
export const addDoctor = async (req, res) => {
  try {

    const doctor = await Doctor.create(req.body);

    res.status(201).json({
      success: true,
      message: "Doctor Added Successfully",
      doctor
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};



// Get All Doctors + Search Filter
export const getDoctors = async (req, res) => {
  try {

    const { specialization, name } = req.query;

    let filter = {};


    if (specialization) {
      filter.specialization = {
        $regex: specialization,
        $options: "i"
      };
    }


    if (name) {
      filter.name = {
        $regex: name,
        $options: "i"
      };
    }


    const doctors = await Doctor.find(filter);


    res.status(200).json({
      success: true,
      count: doctors.length,
      doctors
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};



// Get Single Doctor
export const getDoctorById = async (req, res) => {
  try {

    const doctor = await Doctor.findById(req.params.id);


    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor Not Found"
      });
    }


    res.status(200).json({
      success: true,
      doctor
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};



// Update Doctor
export const updateDoctor = async (req, res) => {
  try {

    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true
      }
    );


    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor Not Found"
      });
    }


    res.status(200).json({
      success: true,
      message: "Doctor Updated Successfully",
      doctor
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};



// Delete Doctor
export const deleteDoctor = async (req, res) => {
  try {

    const doctor = await Doctor.findByIdAndDelete(req.params.id);


    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor Not Found"
      });
    }


    res.status(200).json({
      success: true,
      message: "Doctor Deleted Successfully"
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};