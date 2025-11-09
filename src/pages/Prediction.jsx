import React from 'react';

const Prediction = () => {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Placement Prediction
          </h1>
          <p className="text-lg text-gray-600">
            Fill in your details to get your placement probability prediction
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Prediction Form
          </h2>
          <p className="text-gray-600 mb-6">
            Form will be implemented in the next goal
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <p className="text-blue-700">
              🚧 Prediction form under construction 🚧
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prediction;