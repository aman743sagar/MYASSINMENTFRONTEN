import { useState } from "react";
import { useAuthContext } from "../context/AuthContext";

export default function SubmitTestimonial() {
  const { submitTestimonial } = useAuthContext();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    designation: "",
    company: "",
    profilePic: null,
    rating: 0,
    title: "",
    feedback: "",
    media: null,
    consent: false,
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else if (type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitTestimonial(formData);
      setMessage("✅ Submitted! Waiting for admin approval.");
      setFormData({
        fullName: "",
        email: "",
        designation: "",
        company: "",
        profilePic: null,
        rating: 0,
        title: "",
        feedback: "",
        media: null,
        consent: false,
      });
    } catch {
      setMessage(" Error submitting testimonial.");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded-2xl shadow-xl mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Submit Testimonial</h2>

      {message && (
        <p className="text-center text-green-600 font-medium mb-4">{message}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full border p-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
            required
          />
        </div>

        {/* Designation & Company */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            name="designation"
            placeholder="Designation"
            value={formData.designation}
            onChange={handleChange}
            className="w-full border p-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
          />
          <input
            name="company"
            placeholder="Company"
            value={formData.company}
            onChange={handleChange}
            className="w-full border p-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
          />
        </div>

        {/* Profile & Rating */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
          <input
            type="file"
            name="profilePic"
            onChange={handleChange}
            className="w-full text-gray-700"
          />
          <input
            type="number"
            name="rating"
            min="1"
            max="5"
            value={formData.rating}
            onChange={handleChange}
            placeholder="Rating (1-5)"
            className="w-full border p-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
            required
          />
        </div>

        {/* Title */}
        <input
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
          required
        />

        {/* Feedback */}
        <textarea
          name="feedback"
          placeholder="Feedback"
          value={formData.feedback}
          onChange={handleChange}
          rows={4}
          className="w-full border p-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
          required
        />

        {/* Media Upload */}
        <input
          type="file"
          name="media"
          onChange={handleChange}
          className="w-full text-gray-700"
        />

        {/* Consent */}
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="consent"
            checked={formData.consent}
            onChange={handleChange}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            required
          />
          <span className="text-gray-700 text-sm">I consent to publish this testimonial.</span>
        </label>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-500 hover:to-blue-500 text-white py-2 rounded-xl shadow-md font-semibold transition-all"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
