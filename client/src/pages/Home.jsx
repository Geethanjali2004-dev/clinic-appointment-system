import Hero from "../components/Hero";
// import Doctors from "../components/Doctor";
import Statistics from "../components/Statistics";
import Testimonials from "../components/Testimonials";
import WhyChooseUs from "../components/WhyChooseUs";

function Home() {
  return (
    <>
      <Hero />
      {/* <Doctors /> */}
      <WhyChooseUs />
      <Statistics />
      <Testimonials />
    </>
  );
}

export default Home;