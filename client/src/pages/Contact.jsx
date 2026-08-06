import { useState } from "react";
import API from "../api/axios";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/api/contact/send", formData);

      alert(res.data.message);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      alert(error.response?.data?.message || "Message Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-4xl font-bold text-center text-teal-600 mb-10">
          Contact Us
        </h1>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Clinic Information */}
          <div className="bg-white shadow-lg rounded-xl p-8">

            <h2 className="text-2xl font-bold mb-6">
              Clinic Information
            </h2>

            <div className="space-y-5">

              <div>
                <h3 className="font-semibold text-lg">📍 Address</h3>
                <p className="text-gray-600">
                  123 Medical Street,
                  <br />
                  Salem, Tamil Nadu - 636001
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">📞 Phone</h3>
                <p className="text-gray-600">
                  +91 9876543210
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">📧 Email</h3>
                <p className="text-gray-600">
                  clinic@gmail.com
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">
                  🕒 Working Hours
                </h3>

                <p className="text-gray-600">
                  Monday - Saturday
                  <br />
                  9:00 AM - 8:00 PM
                </p>
              </div>

            </div>

          </div>

          {/* Contact Form */}

          <div className="bg-white shadow-lg rounded-xl p-8">

            <h2 className="text-2xl font-bold mb-6">
              Send a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded-lg"
              />

              <textarea
                rows="5"
                name="message"
                placeholder="Enter your message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded-lg"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Contact;