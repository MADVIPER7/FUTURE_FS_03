import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialCard = ({ testimonial, onDelete, isAdminView = false }) => {
  const ratingStars = Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      size={16}
      className={i < testimonial.rating ? 'fill-gymRed text-gymRed' : 'text-gymGray-600'}
    />
  ));

  return (
    <div className="bg-gymGray-800 border border-gymGray-700/50 rounded-xl p-6 relative shadow-xl flex flex-col h-full hover:border-gymRed/20 transition-all duration-300">
      {/* Quote Icon overlay */}
      <Quote className="absolute top-4 right-6 text-gymGray-700 h-10 w-10 opacity-30 pointer-events-none" />

      {/* Ratings */}
      <div className="flex gap-1 mb-4">
        {ratingStars}
      </div>

      {/* Review Text */}
      <p className="text-gray-300 text-sm italic leading-relaxed mb-6 flex-grow">
        "{testimonial.review}"
      </p>

      {/* Reviewer Meta */}
      <div className="flex items-center gap-3 mt-auto">
        <div className="h-10 w-10 rounded-full bg-gymRed/15 text-gymRed flex items-center justify-center font-bold border border-gymRed/20 uppercase">
          {testimonial.name.substring(0, 2)}
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold tracking-wide uppercase">
            {testimonial.name}
          </h4>
          <span className="text-xs text-gymRed font-medium">Verified Client</span>
        </div>
      </div>

      {isAdminView && (
        <button
          onClick={() => onDelete(testimonial.id)}
          className="mt-4 w-full bg-gymRed/10 hover:bg-gymRed text-gymRed hover:text-white py-1.5 rounded text-xs font-semibold transition-colors border border-gymRed/20"
        >
          Remove Review
        </button>
      )}
    </div>
  );
};

export default TestimonialCard;
