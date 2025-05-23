import React from 'react';
import Lottie from 'lottie-react';
import animationData from '../../homeanimation.json'; // adjust path if needed

const HomeAnimation = () => {
  return (
    <div className="w-full max-w-md mx-auto">
      <Lottie animationData={animationData} loop={true} />
    </div>
  );
};

export default HomeAnimation;
