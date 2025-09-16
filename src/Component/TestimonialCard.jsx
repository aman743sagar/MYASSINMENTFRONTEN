import { Link } from "react-router-dom";
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import StarIcon from '@mui/icons-material/Star';
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail"
export default function TestimonialCard({ testimonial }) {
  console.log(testimonial);
  return (
    <Link to={`/testimonial/${testimonial._id}`} className="block">
      <div className="w-full bg-gradient-to-r from-indigo-50 to-white p-4 sm:p-5 rounded-xl shadow-md hover:shadow-2xl hover:scale-[1.02] transition-transform duration-300 ease-in-out">
        {/* Profile Section */}
        <div className="flex items-center space-x-3 sm:space-x-4 mb-3 sm:mb-4">
          <img
            src={testimonial.profilePic }
            alt={testimonial.fullName}
            className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-indigo-500 shadow-sm"
          />
          <div>
            <h3 className="font-bold text-base sm:text-lg md:text-xl text-gray-800">
              {testimonial.fullName}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 italic">
              {testimonial.designation} 
  <AlternateEmailIcon fontSize="small" />
  {testimonial.company}
            </p>
          </div>
        </div>

        {/* Rating */}
        <p className="text-yellow-500 font-medium text-sm sm:text-base">
          <StarIcon/> {testimonial.rating}/5
        </p>

        {/* Title */}
        <h4 className="font-semibold text-indigo-700 mt-1 sm:mt-2 text-sm sm:text-base md:text-lg">
          {testimonial.title}
        </h4>

        {/* Feedback */}
        <p className="text-gray-700 mt-2 text-sm sm:text-base">
          {testimonial.feedback.length > 80 ? (
            <>
              {testimonial.feedback.slice(0, 80)}...
              <span className="text-blue-600 font-medium ml-1">
                Read more <ArrowRightAltIcon/>
              </span>
            </>
          ) : (
            testimonial.feedback
          )}
        </p>
      </div>
    </Link>
  );
}
