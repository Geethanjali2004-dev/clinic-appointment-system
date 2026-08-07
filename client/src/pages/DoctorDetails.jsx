import { useNavigate, useParams } from "react-router-dom";

const doctors = [
  {
    id: 1,
    name: "Dr. John Smith",
    specialization: "Cardiologist",
    qualification: "MBBS, MD (Cardiology)",
    experience: "10+ Years",
    fee: 500,
    available: "Mon - Sat | 9:00 AM - 2:00 PM",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600",
    about:
      "Dr. John Smith is an experienced Cardiologist with over 10 years of experience in diagnosing and treating heart-related diseases.",
  },
  {
    id: 2,
    name: "Dr. Sarah Wilson",
    specialization: "Dermatologist",
    qualification: "MBBS, MD (Dermatology)",
    experience: "8+ Years",
    fee: 700,
    available: "Mon - Fri | 10:00 AM - 4:00 PM",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600",
    about:
      "Dr. Sarah Wilson specializes in skin care, hair care, and cosmetic dermatology treatments.",
  },
  {
    id: 3,
    name: "Dr. David Lee",
    specialization: "Neurologist",
    qualification: "MBBS, DM (Neurology)",
    experience: "12+ Years",
    fee: 900,
    available: "Tue - Sat | 11:00 AM - 5:00 PM",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600",
    about:
      "Dr. David Lee is a Neurologist specializing in brain, spine, and nervous system disorders.",
  },
];

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const doctor = doctors.find((doc) => doc.id === Number(id));

  if (!doctor) {
    return (
      <h1 className="text-center text-3xl mt-10">
        Doctor Not Found
      </h1>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-10">
      <div className="bg-white shadow-lg rounded-xl p-8 flex flex-col md:flex-row gap-8">

        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-full md:w-80 rounded-xl"
        />

        <div className="flex-1">

          <h1 className="text-4xl font-bold text-teal-700">
            {doctor.name}
          </h1>

          <p className="text-xl text-gray-600 mt-2">
            {doctor.specialization}
          </p>

          <hr className="my-5" />

          <p className="mb-3">
            <strong>Qualification:</strong> {doctor.qualification}
          </p>

          <p className="mb-3">
            <strong>Experience:</strong> {doctor.experience}
          </p>

          <p className="mb-3">
            <strong>Consultation Fee:</strong> ₹{doctor.fee}
          </p>

          <p className="mb-3">
            <strong>Available:</strong> {doctor.available}
          </p>

          <p className="mt-5 text-gray-700 leading-7">
            {doctor.about}
          </p>

          <button
            onClick={() => navigate("/appointment", { state: { doctorName: doctor.name } })}
            className="mt-8 bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg"
          >
            Book Appointment
          </button>

        </div>
      </div>
    </div>
  );
};

export default DoctorDetails;