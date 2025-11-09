import React from 'react';

const Insights = () => {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Placement Insights
          </h1>
          <p className="text-lg text-gray-600">
            Key insights and recommendations for students
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Insights & Recommendations
          </h2>
          <p className="text-gray-600 mb-6">
            Insights content will be implemented in the next goal
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
            <p className="text-green-700">
              📊 Insights section under construction 📊
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;