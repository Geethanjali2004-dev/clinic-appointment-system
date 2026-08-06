function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Rahul",
      review: "Excellent service! The doctors were very caring and professional.",
    },
    {
      id: 2,
      name: "Priya",
      review: "Booking an appointment was simple and quick. Highly recommended!",
    },
    {
      id: 3,
      name: "Karthik",
      review: "Very clean hospital and friendly staff. Great experience!",
    },
  ];

  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-4xl font-bold text-center text-teal-600 mb-10">
          Patient Testimonials
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition duration-300"
            >
              <div className="text-yellow-500 text-xl mb-3">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-600 italic">
                "{item.review}"
              </p>

              <h3 className="mt-5 text-xl font-bold text-teal-600">
                {item.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;