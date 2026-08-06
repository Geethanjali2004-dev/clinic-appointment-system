import React from "react";

function Profile() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center text-teal-600 mb-8">
        👤 My Profile
      </h1>

      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-8">

        <div className="mb-5">
          <label className="font-semibold">Full Name</label>
          <input
            type="text"
            value="Geethanjali"
            readOnly
            className="w-full border p-3 rounded-lg mt-2"
          />
        </div>

        <div className="mb-5">
          <label className="font-semibold">Email</label>
          <input
            type="email"
            value="geetha@gmail.com"
            readOnly
            className="w-full border p-3 rounded-lg mt-2"
          />
        </div>

        <div className="mb-5">
          <label className="font-semibold">Phone</label>
          <input
            type="text"
            value="9876543210"
            readOnly
            className="w-full border p-3 rounded-lg mt-2"
          />
        </div>

        <button className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700">
          Edit Profile
        </button>

      </div>
    </div>
  );
}

export default Profile;