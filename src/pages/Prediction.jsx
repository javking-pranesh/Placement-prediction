import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Prediction = () => {
  const [formData, setFormData] = useState({
    name: '',
    cgpa: '',
    placementExamMarks: '',
    collegeTier: '',
    internshipExperience: '',
    aptitudeScore: '',
    communicationSkill: '',
    technicalSkill: '',
    projectsDone: ''
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      // Mock prediction logic
      const score = (
        (parseFloat(formData.cgpa) || 0) * 0.2 +
        (parseFloat(formData.placementExamMarks) || 0) * 0.15 +
        (4 - (parseInt(formData.collegeTier) || 3)) * 0.1 +
        (formData.internshipExperience === 'yes' ? 1 : 0) * 0.15 +
        (parseFloat(formData.aptitudeScore) || 0) * 0.15 +
        (parseInt(formData.communicationSkill) || 0) * 0.1 +
        (parseInt(formData.technicalSkill) || 0) * 0.1 +
        (parseInt(formData.projectsDone) || 0) * 0.05
      );
      
      const placed = score > 6.0;
      const confidence = Math.min(score / 10, 0.95);
      
      let feedback = [];
      if (!formData.cgpa || formData.cgpa < 7.5) feedback.push("Improve your CGPA to at least 8.0");
      if (!formData.placementExamMarks || formData.placementExamMarks < 70) feedback.push("Focus on placement exam preparation");
      if (formData.internshipExperience !== 'yes') feedback.push("Gain internship experience");
      if (!formData.aptitudeScore || formData.aptitudeScore < 7) feedback.push("Work on aptitude skills");
      if (!formData.communicationSkill || formData.communicationSkill < 3) feedback.push("Enhance communication skills");
      if (!formData.technicalSkill || formData.technicalSkill < 3) feedback.push("Develop technical skills");
      
      if (feedback.length === 0) {
        feedback = ["Maintain your current performance levels"];
      }

      setPrediction({
        placed,
        confidence: confidence.toFixed(2),
        feedback: feedback.join(". ") + "."
      });
      setLoading(false);
    }, 1500);
  };

  const isFormValid = () => {
    return (
      formData.name &&
      formData.cgpa &&
      formData.placementExamMarks &&
      formData.collegeTier &&
      formData.internshipExperience &&
      formData.aptitudeScore &&
      formData.communicationSkill &&
      formData.technicalSkill &&
      formData.projectsDone !== ''
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen py-8 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Placement Prediction
          </h1>
          <p className="text-lg text-gray-600">
            Fill in your details to get your placement probability prediction
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Prediction Form */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Student Information
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {/* CGPA */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CGPA (0-10) *
                  </label>
                  <input
                    type="number"
                    name="cgpa"
                    min="0"
                    max="10"
                    step="0.1"
                    value={formData.cgpa}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="8.5"
                    required
                  />
                </div>

                {/* Placement Exam Marks */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Placement Exam Marks *
                  </label>
                  <input
                    type="number"
                    name="placementExamMarks"
                    min="0"
                    max="100"
                    value={formData.placementExamMarks}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="85"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {/* College Tier */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    College Tier *
                  </label>
                  <select
                    name="collegeTier"
                    value={formData.collegeTier}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    required
                  >
                    <option value="">Select Tier</option>
                    <option value="1">Tier 1 (IITs, NITs, Top Private)</option>
                    <option value="2">Tier 2 (State Universities)</option>
                    <option value="3">Tier 3 (Other Colleges)</option>
                  </select>
                </div>

                {/* Internship Experience */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Internship Experience *
                  </label>
                  <select
                    name="internshipExperience"
                    value={formData.internshipExperience}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    required
                  >
                    <option value="">Select Option</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>
              </div>

              {/* Aptitude Score */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Aptitude Score (0-10) *
                </label>
                <input
                  type="number"
                  name="aptitudeScore"
                  min="0"
                  max="10"
                  value={formData.aptitudeScore}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="8"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Rate your aptitude test performance</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {/* Communication Skill */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Communication Skill (1-5) *
                  </label>
                  <input
                    type="number"
                    name="communicationSkill"
                    min="1"
                    max="5"
                    value={formData.communicationSkill}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="4"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">1=Poor, 5=Excellent</p>
                </div>

                {/* Technical Skill */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Technical Skill (1-5) *
                  </label>
                  <input
                    type="number"
                    name="technicalSkill"
                    min="1"
                    max="5"
                    value={formData.technicalSkill}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="4"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">1=Poor, 5=Excellent</p>
                </div>
              </div>

              {/* Projects Done */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Projects Done (0-5) *
                </label>
                <input
                  type="number"
                  name="projectsDone"
                  min="0"
                  max="5"
                  value={formData.projectsDone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="3"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Number of completed projects</p>
              </div>

              <button
                type="submit"
                disabled={!isFormValid() || loading}
                className={`w-full py-3 px-4 rounded-lg font-semibold shadow-lg transition-all duration-200 transform hover:scale-105 ${
                  !isFormValid() || loading
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Predicting...
                  </div>
                ) : (
                  'Get Placement Prediction'
                )}
              </button>
            </form>
          </motion.div>

          {/* Prediction Result */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Prediction Result
            </h2>
            
            {prediction ? (
              <div className={`p-6 rounded-lg ${
                prediction.placed 
                  ? 'bg-green-50 border border-green-200' 
                  : 'bg-yellow-50 border border-yellow-200'
              }`}>
                <div className="text-center">
                  <div className={`text-6xl mb-4 ${
                    prediction.placed ? 'text-green-500' : 'text-yellow-500'
                  }`}>
                    {prediction.placed ? '🎉' : '⚠️'}
                  </div>
                  <h3 className={`text-2xl font-bold mb-2 ${
                    prediction.placed ? 'text-green-700' : 'text-yellow-700'
                  }`}>
                    {prediction.placed 
                      ? 'Congratulations! You are likely to be placed.' 
                      : 'Work on your skills to improve employability.'}
                  </h3>
                  <div className="bg-white rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-600">Confidence Score:</span>
                      <span className="font-semibold text-blue-600">
                        {(prediction.confidence * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          prediction.placed ? 'bg-green-500' : 'bg-yellow-500'
                        }`}
                        style={{ width: `${prediction.confidence * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-left">
                    <h4 className="font-semibold text-gray-800 mb-2">Recommendations:</h4>
                    <p className="text-gray-600">{prediction.feedback}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <div className="text-6xl mb-4">🔮</div>
                <p className="text-lg mb-2">Fill out the form to get your prediction</p>
                <p className="text-sm">We'll analyze your profile and provide personalized recommendations</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Prediction;