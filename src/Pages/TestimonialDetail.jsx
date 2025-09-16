import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import StarIcon from '@mui/icons-material/Star';
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";

export default function TestimonialDetail() {
  const { id } = useParams();
  const { getTestimonialById } = useAuthContext();
  const [testimonial, setTestimonial] = useState(null);

  useEffect(() => {
    getTestimonialById(id).then(setTestimonial);
  }, [id, getTestimonialById]);

  if (!testimonial)
    return <p className="text-center mt-10 text-gray-500">Loading...</p>;

  return (
    <div className="p-6 sm:p-8 md:p-10 max-w-xl mx-auto bg-white rounded-2xl shadow-xl mt-10">
      {/* Profile */}
      <div className="flex flex-col items-center text-center">
        <img
          src={testimonial.profilePic || "/default-avatar.png"}
          alt={testimonial.fullName}
          className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover shadow-md border-2 border-gray-200"
        />
        <h2 className="text-2xl md:text-3xl font-bold mt-4 text-gray-800">
          {testimonial.fullName}
        </h2>
        <p className="text-gray-600 mt-1 text-sm md:text-base flex items-center justify-center gap-1">
  {testimonial.designation} 
  <AlternateEmailIcon fontSize="small" />
  {testimonial.company}
</p>
       <div className="flex mt-2">
          {/* Render filled stars based on rating */}
          {[...Array(5)].map((_, index) =>
            index < testimonial.rating ? (
              <StarIcon key={index} className="text-yellow-500" />
            ) : (
              <StarBorderIcon key={index} className="text-yellow-500" />
            )
          )}
        </div>
      </div>

      {/* Testimonial Content */}
      <div className="mt-6">
        <h3 className="text-xl md:text-2xl font-semibold text-gray-800">
          {testimonial.title}
        </h3>
        <p className="mt-3 text-gray-700 text-sm md:text-base leading-relaxed">
          {testimonial.feedback}
        </p>
      </div>

      {/* Media */}
      {testimonial.media && (
        <div className="mt-6 flex justify-center">
          <img
            src={testimonial.media}
            alt="media"
            className="max-w-full h-auto rounded-lg shadow-md object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
    </div>
  );
}
