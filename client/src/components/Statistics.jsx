function Statistics() {
  const stats = [
    {
      id: 1,
      number: "50+",
      title: "Expert Doctors",
    },
    {
      id: 2,
      number: "5000+",
      title: "Happy Patients",
    },
    {
      id: 3,
      number: "15+",
      title: "Departments",
    },
    {
      id: 4,
      number: "24/7",
      title: "Emergency Service",
    },
  ];

  return (
    <section className="bg-teal-600 py-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 px-8">

        {stats.map((item) => (
          <div
            key={item.id}
            className="text-center text-white"
          >
            <h1 className="text-5xl font-bold">
              {item.number}
            </h1>

            <p className="mt-3 text-xl">
              {item.title}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Statistics;