import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            About the Project
          </h1>
          <p className="text-lg text-gray-600">
            Learn about our mission, technology stack, and the data behind the predictions
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Project Information
          </h2>
          <p className="text-gray-600 mb-6">
            About content will be implemented in the next goal
          </p>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
            <p className="text-purple-700">
              ℹ️ About section under construction ℹ️
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;