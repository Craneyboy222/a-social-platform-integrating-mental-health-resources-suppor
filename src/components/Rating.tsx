import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

interface RatingProps {
  totalStars?: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ totalStars = 5, onRate }) => {
  const [rating, setRating] = useState(0);

  const handleClick = (value: number) => {
    setRating(value);
    onRate(value);
  };

  return (
    <div className="flex" aria-label="Rating">
      {Array.from({ length: totalStars }, (_, index) => index + 1).map((star) => (
        <FaStar
          key={star}
          size={24}
          color={star <= rating ? 'gold' : 'grey'}
          onClick={() => handleClick(star)}
          className="cursor-pointer"
          aria-label={`Rate ${star} out of ${totalStars}`}
        />
      ))}
    </div>
  );
};

export default Rating;