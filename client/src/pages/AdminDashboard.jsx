    import { useEffect, useState } from "react";
    import API from "../api/axios";

    function AdminDashboard() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch all appointments
    const fetchAppointments = async () => {
        try {
        const res = await API.get("/api/appointments");
        setAppointments(res.data.appointments);
        } catch (err) {
        console.error(err);
        alert("Failed to load appointments");
        } finally {
        setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    // Confirm Appointment
    const confirmAppointment = async (id) => {
        try {
        await API.put(`/api/appointments/${id}/status`, {
            status: "Confirmed",
        });

        alert("Appointment Confirmed Successfully");
        fetchAppointments();
        } catch (err) {
        console.error(err);
        alert("Unable to confirm appointment");
        }
    };

    // Delete Appointment
    const deleteAppointment = async (id) => {
        const ok = window.confirm(
        "Are you sure you want to delete this appointment?"
        );

        if (!ok) return;

        try {
        await API.delete(`/api/appointments/${id}`);
        alert("Appointment Deleted Successfully");
        fetchAppointments();
        } catch (err) {
        console.error(err);
        alert("Unable to delete appointment");
        }
    };

    if (loading) {
        return (
        <div className="text-center mt-10 text-xl font-semibold">
            Loading...
        </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-4xl font-bold text-center text-teal-600 mb-8">
            Admin Dashboard
        </h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-blue-500 text-white rounded-lg shadow-lg p-6">
            <h2 className="text-lg font-semibold">Total Appointments</h2>
            <p className="text-3xl font-bold">{appointments.length}</p>
            </div>

            <div className="bg-yellow-500 text-white rounded-lg shadow-lg p-6">
            <h2 className="text-lg font-semibold">Pending</h2>
            <p className="text-3xl font-bold">
                {appointments.filter((a) => a.status === "Pending").length}
            </p>
            </div>

            <div className="bg-green-500 text-white rounded-lg shadow-lg p-6">
            <h2 className="text-lg font-semibold">Confirmed</h2>
            <p className="text-3xl font-bold">
                {appointments.filter((a) => a.status === "Confirmed").length}
            </p>
            </div>
        </div>

        {/* Appointment Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
            <table className="w-full">
            <thead className="bg-teal-600 text-white">
                <tr>
                <th className="p-3">Patient</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Doctor</th>
                <th className="p-3">Date</th>
                <th className="p-3">Time</th>
                <th className="p-3">Reason</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
                </tr>
            </thead>

            <tbody>
                {appointments.map((appointment) => (
                <tr
                    key={appointment._id}
                    className="border-b hover:bg-gray-100 text-center"
                >
                    <td className="p-3">{appointment.patientName}</td>
                    <td className="p-3">{appointment.patientEmail}</td>
                    <td className="p-3">{appointment.patientPhone}</td>
                    <td className="p-3">{appointment.doctorName}</td>
                    <td className="p-3">{appointment.appointmentDate}</td>
                    <td className="p-3">{appointment.appointmentTime}</td>
                    <td className="p-3">{appointment.reason}</td>

                    <td className="p-3">
                    <span
                        className={`px-3 py-1 rounded-full text-white ${
                        appointment.status === "Confirmed"
                            ? "bg-green-500"
                            : "bg-yellow-500"
                        }`}
                    >
                        {appointment.status}
                    </span>
                    </td>

                    <td className="p-3">
                    {appointment.status === "Pending" ? (
                        <button
                        onClick={() =>
                            confirmAppointment(appointment._id)
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded mr-2"
                        >
                        Confirm
                        </button>
                    ) : (
                        <button
                        disabled
                        className="bg-gray-400 text-white px-4 py-2 rounded mr-2 cursor-not-allowed"
                        >
                        Confirmed
                        </button>
                    )}

                    <button
                        onClick={() => deleteAppointment(appointment._id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
                    >
                        Delete
                    </button>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>

            {appointments.length === 0 && (
            <div className="text-center py-8 text-gray-500">
                No Appointments Found
            </div>
            )}
        </div>
        </div>
    );
    }

    export default AdminDashboard;