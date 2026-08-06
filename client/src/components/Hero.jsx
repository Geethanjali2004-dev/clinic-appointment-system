// import {link} from "react-router-dom";

function Hero() {
  return (
    <section className="bg-gray-100 min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 px-8 items-center">

        <div>
          <h1 className="text-5xl font-bold text-gray-800 leading-tight">
            Book Your Doctor Appointment Online
          </h1>

          <p className="text-gray-600 mt-6 text-lg">
            Find experienced doctors, schedule appointments, and manage your
            health with ease.
          </p>

          <button className="mt-8 bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700">
            Book Appointment
          </button>
        </div>

        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600"
            alt="Doctor"
            className="rounded-xl shadow-lg"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;