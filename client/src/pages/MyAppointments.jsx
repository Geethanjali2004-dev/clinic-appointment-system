import React, { useEffect, useState } from "react";
import API from "../api/axios";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/api/appointments/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAppointments(res.data.appointments);
    } catch (error) {
      console.log(error);
      alert("Failed to load appointments");
    }
  };

  const cancelAppointment = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(`/api/appointments/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Appointment Cancelled Successfully");

      fetchAppointments();
    } catch (error) {
      console.log(error);
      alert("Unable to cancel appointment");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center text-teal-600 mb-10">
        📅 My Appointments
      </h1>

      {appointments.length === 0 ? (
        <h2 className="text-center text-gray-500 text-xl">
          No Appointments Found
        </h2>
      ) : (
        <div className="space-y-6">
          {appointments.map((appointment) => (
            <div
              key={appointment._id}
              className="bg-white shadow-lg rounded-xl p-6"
            >
              <h2 className="text-2xl font-bold text-teal-600">
                {appointment.doctorName}
              </h2>

              <p className="mt-2">
                <strong>Patient:</strong> {appointment.patientName}
              </p>

              <p>
                <strong>Email:</strong> {appointment.patientEmail}
              </p>

              <p>
                <strong>Phone:</strong> {appointment.patientPhone}
              </p>

              <p>
                <strong>Date:</strong> {appointment.appointmentDate}
              </p>

              <p>
                <strong>Time:</strong> {appointment.appointmentTime}
              </p>

              <p>
                <strong>Reason:</strong> {appointment.reason}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={`font-bold ${
                    appointment.status === "Confirmed"
                      ? "text-green-600"
                      : appointment.status === "Cancelled"
                      ? "text-red-600"
                      : "text-yellow-600"
                  }`}
                >
                  {appointment.status}
                </span>
              </p>

              <button
                onClick={() => cancelAppointment(appointment._id)}
                className="mt-4 bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600"
              >
                Cancel Appointment
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyAppointments;