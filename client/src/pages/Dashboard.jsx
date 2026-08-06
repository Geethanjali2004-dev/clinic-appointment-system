import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-teal-600 text-center mb-10">
        Welcome to Patient Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {/* My Profile */}
        <div
          onClick={() => navigate("/profile")}
          className="bg-white p-8 rounded-xl shadow-lg cursor-pointer hover:shadow-2xl hover:scale-105 transition duration-300"
        >
          <h2 className="text-3xl font-bold mb-3">👤 My Profile</h2>
          <p className="text-gray-600">
            View and update your profile details.
          </p>
        </div>

        {/* My Appointments */}
        <div
          onClick={() => navigate("/my-appointments")}
          className="bg-white p-8 rounded-xl shadow-lg cursor-pointer hover:shadow-2xl hover:scale-105 transition duration-300"
        >
          <h2 className="text-3xl font-bold mb-3">📅 My Appointments</h2>
          <p className="text-gray-600">
            View your booked appointments.
          </p>
        </div>

        {/* Logout */}
        <div
          onClick={handleLogout}
          className="bg-white p-8 rounded-xl shadow-lg cursor-pointer hover:shadow-2xl hover:scale-105 transition duration-300"
        >
          <h2 className="text-3xl font-bold mb-3">🚪 Logout</h2>
          <p className="text-gray-600">
            Logout from your account.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;