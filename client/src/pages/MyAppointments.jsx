import React from "react";

function MyAppointments() {
  const appointments = [
    {
      id: 1,
      doctor: "Dr. Kumar",
      specialization: "Cardiologist",
      date: "10-08-2026",
      time: "10:00 AM",
      status: "Pending",
    },
    {
      id: 2,
      doctor: "Dr. Priya",
      specialization: "Dermatologist",
      date: "15-08-2026",
      time: "02:30 PM",
      status: "Confirmed",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center text-teal-600 mb-10">
        📅 My Appointments
      </h1>

      <div className="space-y-6">
        {appointments.map((appointment) => (
          <div
            key={appointment.id}
            className="bg-white shadow-lg rounded-xl p-6"
          >
            <h2 className="text-2xl font-bold text-teal-600">
              {appointment.doctor}
            </h2>

            <p className="mt-2">
              <strong>Specialization:</strong> {appointment.specialization}
            </p>

            <p>
              <strong>Date:</strong> {appointment.date}
            </p>

            <p>
              <strong>Time:</strong> {appointment.time}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span
                className={`font-bold ${
                  appointment.status === "Confirmed"
                    ? "text-green-600"
                    : "text-yellow-600"
                }`}
              >
                {appointment.status}
              </span>
            </p>

            <button className="mt-4 bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600">
              Cancel Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyAppointments;