import React from 'react';

function Hero({ title }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-10 text-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">{title}</h1>
      <p className="text-gray-600 mb-6">Building modern UIs with React and Tailwind CSS.</p>
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full transition duration-300">
        Get Started
      </button>
    </div>
  );
}

export default Hero;
