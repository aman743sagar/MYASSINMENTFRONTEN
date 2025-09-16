import { useEffect, useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import TestimonialCard from "../component/TestimonialCard";

export default function Home() {
  const { getApprovedTestimonials } = useAuthContext();
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    getApprovedTestimonials().then(setTestimonials);
  }, [getApprovedTestimonials]);

  return (
    <div className="p-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold mb-4">Approved Testimonials</h2>
      {testimonials.length === 0 ? (
        <p>No testimonials yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t._id} testimonial={t} />
          ))}
        </div>
      )}
    </div>
  );
}
