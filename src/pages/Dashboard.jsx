import React from 'react';

const Dashboard = () => {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Placement Analytics Dashboard
          </h1>
          <p className="text-lg text-gray-600">
            Interactive visualization of key factors affecting student placements
          </p>
        </div>

        {/* Power BI Dashboard Placeholder */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Placement Analysis Dashboard
          </h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center border-2 border-dashed border-gray-300">
            <div className="text-gray-500 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <p className="text-gray-600 mb-4">
              Power BI Dashboard will be embedded here
            </p>
            <p className="text-sm text-gray-500">
              This section will display interactive charts showing placement trends, 
              key attribute importance, and statistical analysis of the dataset.
            </p>
          </div>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Placement Rate', value: '75%', color: 'bg-green-500' },
            { label: 'Avg CGPA', value: '8.2', color: 'bg-blue-500' },
            { label: 'Internship Impact', value: '+40%', color: 'bg-purple-500' },
            { label: 'Aptitude Score', value: '7.1/10', color: 'bg-orange-500' }
          ].map((metric, index) => (
            <div
              key={metric.label}
              className="bg-white rounded-xl shadow-lg p-6 text-center"
            >
              <div className={`w-12 h-12 ${metric.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                <span className="text-white font-bold text-lg">{metric.value}</span>
              </div>
              <h3 className="text-gray-600 font-medium">{metric.label}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;