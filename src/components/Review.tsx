import React from 'react';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';

interface ReviewProps {
  rating: number; // Rating out of 5
  maxRating?: number;
}

const Review: React.FC<ReviewProps> = ({ rating, maxRating = 5 }) => {
  const fullStars = Array.from({ length: rating }, (_, i) => <AiFillStar key={`full-${i}`} className="text-yellow-500" />);
  const emptyStars = Array.from({ length: maxRating - rating }, (_, i) => <AiOutlineStar key={`empty-${i}`} className="text-gray-300" />);

  return (
    <div className="flex">
      {fullStars}
      {emptyStars}
    </div>
  );
};

export default Review;