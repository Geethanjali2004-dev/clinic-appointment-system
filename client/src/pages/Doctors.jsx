import { Link } from "react-router-dom";

const doctors = [
  {
    id: 1,
    name: "Dr. John Smith",
    specialization: "Cardiologist",
    experience: "10+ Years",
    fee: 500,
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600",
  },
  {
    id: 2,
    name: "Dr. Sarah Wilson",
    specialization: "Dermatologist",
    experience: "8+ Years",
    fee: 700,
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600",
  },
  {
    id: 3,
    name: "Dr. David Lee",
    specialization: "Neurologist",
    experience: "12+ Years",
    fee: 900,
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600",
  },
];

function Doctors() {
  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <h1 className="text-4xl font-bold text-center text-teal-600 mb-10">
        Our Doctors
      </h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-5">

        {doctors.map((doctor) => (
          <div
            key={doctor.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-full h-80 object-cover object-top"
            />

            <div className="p-5">
              <h2 className="text-2xl font-bold">
                {doctor.name}
              </h2>

              <p className="text-gray-600 mt-2">
                {doctor.specialization}
              </p>

              <p className="mt-3 font-medium">
                Experience: {doctor.experience}
              </p>

              <p className="mt-2 font-semibold text-teal-700">
                Fee: ₹{doctor.fee}
              </p>

              <Link to={`/doctor/${doctor.id}`}>
                <button className="w-full mt-5 bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-semibold transition">
                  View Profile
                </button>
              </Link>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Doctors;