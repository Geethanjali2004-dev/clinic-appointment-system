function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: "👨‍⚕️",
      title: "Expert Doctors",
      description: "Our experienced doctors provide the best medical care.",
    },
    {
      id: 2,
      icon: "📅",
      title: "Easy Appointment",
      description: "Book your appointment online anytime, anywhere.",
    },
    {
      id: 3,
      icon: "🏥",
      title: "Modern Clinic",
      description: "Well-equipped clinic with advanced medical facilities.",
    },
    {
      id: 4,
      icon: "⏰",
      title: "24/7 Support",
      description: "Our support team is always available to help patients.",
    },
  ];

  return (
    <section className="py-16 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-10">
        Why Choose Our Clinic?
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 px-8">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition"
          >
            <div className="text-5xl mb-4">{feature.icon}</div>

            <h3 className="text-xl font-bold mb-3">
              {feature.title}
            </h3>

            <p className="text-gray-600">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;