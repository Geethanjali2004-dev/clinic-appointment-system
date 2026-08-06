import { useEffect, useState } from "react";
import axios from "axios";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/appointments");
      setAppointments(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center text-teal-600 mb-8">
        📅 My Appointments
      </h1>

      {loading ? (
        <h2 className="text-center text-xl">Loading...</h2>
      ) : appointments.length === 0 ? (
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <h2 className="text-2xl font-semibold">No Appointments Found</h2>
          <p className="text-gray-500 mt-2">
            Book an appointment to see it here.
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {appointments.map((item) => (
            <div
              key={item._id}
              className="bg-white shadow-lg rounded-xl p-6 border-l-8 border-teal-500"
            >
              <h2 className="text-2xl font-bold text-teal-700 mb-3">
                👨‍⚕️ {item.doctorName}
              </h2>

              <p className="mb-2">
                <strong>Patient :</strong> {item.patientName}
              </p>

              <p className="mb-2">
                <strong>Email :</strong> {item.patientEmail}
              </p>

              <p className="mb-2">
                <strong>Phone :</strong> {item.patientPhone}
              </p>

              <p className="mb-2">
                <strong>Date :</strong> {item.appointmentDate}
              </p>

              <p className="mb-2">
                <strong>Time :</strong> {item.appointmentTime}
              </p>

              <p className="mb-2">
                <strong>Reason :</strong> {item.reason}
              </p>

              <p className="mb-4">
                <strong>Status :</strong>
                <span
                  className={`ml-2 px-3 py-1 rounded-full text-white ${
                    item.status === "Pending"
                      ? "bg-yellow-500"
                      : item.status === "Confirmed"
                      ? "bg-green-600"
                      : "bg-red-600"
                  }`}
                >
                  {item.status}
                </span>
              </p>

              <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg">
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