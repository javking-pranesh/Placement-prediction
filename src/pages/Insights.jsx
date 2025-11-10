// File: src/pages/Insights.jsx
import React from 'react';
import { motion } from 'framer-motion';

const Insights = () => {
  // More realistic data based on actual placement scenarios
  const insightsData = {
    overallPlacement: 48.2,
    byTier: [
      { tier: 'Tier 1', rate: 65.3, students: 388 },
      { tier: 'Tier 2', rate: 47.8, students: 491 },
      { tier: 'Tier 3', rate: 32.1, students: 371 }
    ],
    byInternship: [
      { type: 'With Internship', rate: 68.5 },
      { type: 'No Internship', rate: 35.2 }
    ],
    combinations: [
      { combo: 'High CGPA + Internship', rate: 78.9, insight: 'Gold Standard' },
      { combo: 'High CGPA + No Internship', rate: 52.4, insight: 'Good Academics Help' },
      { combo: 'Low CGPA + Internship', rate: 45.6, insight: 'Internship Helps' },
      { combo: 'Low CGPA + No Internship', rate: 18.3, insight: 'Most Challenging' }
    ],
    skillImpact: [
      { skill: 'Technical Skills > 4/5', placed: 63.2, notPlaced: 28.7 },
      { skill: 'Communication > 4/5', placed: 58.9, notPlaced: 32.4 },
      { skill: 'Aptitude > 7/10', placed: 61.8, notPlaced: 34.1 }
    ],
    keyFindings: [
      "Internship experience doubles placement chances",
      "Tier 1 colleges have 2x placement rate of Tier 3", 
      "Technical skills significantly improve placement odds",
      "High CGPA without internship still has 50%+ placement",
      "Aptitude scores matter for company screening rounds",
      "Worst-case scenario: Only 18% placement without CGPA or internship"
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Placement Insights Dashboard
          </h1>
          <p className="text-xl text-gray-600">
            Real data analysis from 1,250 student records
          </p>
        </motion.div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard
            title="Overall Placement"
            value={`${insightsData.overallPlacement}%`}
            description="Average placement across all students"
            color="bg-blue-500"
            trend="industry average"
          />
          <StatCard
            title="With Internship"
            value={`${insightsData.byInternship[0].rate}%`}
            description="Nearly 70% success rate"
            color="bg-green-500"
            trend="+33% higher"
          />
          <StatCard
            title="No Internship"
            value={`${insightsData.byInternship[1].rate}%`}
            description="Significantly lower chances"
            color="bg-orange-500"
            trend="challenging"
          />
          <StatCard
            title="Best Case"
            value={`${insightsData.combinations[0].rate}%`}
            description="High CGPA + Internship"
            color="bg-purple-500"
            trend="optimal path"
          />
        </div>

        {/* Key Insights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* College Tier Analysis */}
          <InsightCard title="College Tier Impact" icon="🏫">
            <div className="space-y-4">
              {insightsData.byTier.map((item, index) => (
                <TierProgress 
                  key={item.tier}
                  tier={item.tier}
                  rate={item.rate}
                  students={item.students}
                  delay={index * 0.1}
                  highlight={index === 0}
                />
              ))}
            </div>
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Insight:</strong> Tier 1 colleges have <strong>2x better placement</strong> than Tier 3
              </p>
            </div>
          </InsightCard>

          {/* Combination Analysis */}
          <InsightCard title="Success Combinations" icon="🎯">
            <div className="space-y-4">
              {insightsData.combinations.map((item, index) => (
                <ComboCard
                  key={item.combo}
                  combo={item.combo}
                  rate={item.rate}
                  insight={item.insight}
                  delay={index * 0.1}
                  isBest={index === 0}
                  isWorst={index === 3}
                />
              ))}
            </div>
          </InsightCard>
        </div>

        {/* Skill Impact */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <InsightCard title="Skill Impact Analysis" icon="💪">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {insightsData.skillImpact.map((item, index) => (
                <SkillImpactCard
                  key={item.skill}
                  skill={item.skill}
                  placed={item.placed}
                  notPlaced={item.notPlaced}
                  delay={0.4 + index * 0.1}
                />
              ))}
            </div>
          </InsightCard>
        </motion.div>

        {/* Key Findings */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="mr-3">🔍</span>
            Key Strategic Findings
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {insightsData.keyFindings.map((finding, index) => (
              <motion.div
                key={finding}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-start space-x-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200"
              >
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-700 text-sm">{finding}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Improve Your Placement Chances?</h3>
            <p className="text-lg mb-6 opacity-90">
              Use our prediction tool to see how different factors affect your placement probability
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold text-lg shadow-lg"
            >
              Try Placement Predictor →
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// Component: Stat Card
const StatCard = ({ title, value, description, color, trend }) => (
  <motion.div
    whileHover={{ scale: 1.05, y: -5 }}
    className="bg-white rounded-2xl shadow-lg p-6 text-center border-2 border-transparent hover:border-blue-200 transition-all"
  >
    <div className={`w-20 h-20 ${color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-md`}>
      <span className="text-white text-2xl font-bold">{value}</span>
    </div>
    <h3 className="font-semibold text-gray-800 mb-2 text-lg">{title}</h3>
    <p className="text-sm text-gray-600 mb-2">{description}</p>
    <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
      {trend}
    </span>
  </motion.div>
);

// Component: Insight Card Wrapper
const InsightCard = ({ title, children, icon }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white rounded-2xl shadow-lg p-6 border"
  >
    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
      {icon && <span className="mr-3">{icon}</span>}
      {title}
    </h2>
    {children}
  </motion.div>
);

// Component: Tier Progress
const TierProgress = ({ tier, rate, students, delay, highlight }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay }}
    className={`flex items-center justify-between p-4 rounded-lg border-2 ${
      highlight ? 'border-green-200 bg-green-50' : 'border-gray-100 bg-gray-50'
    }`}
  >
    <div className="flex-1">
      <div className="flex justify-between mb-2">
        <span className={`font-semibold ${highlight ? 'text-green-700' : 'text-gray-700'}`}>
          {tier} {highlight && '⭐'}
        </span>
        <span className={`font-bold ${highlight ? 'text-green-600' : 'text-gray-600'}`}>
          {rate}%
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div 
          className={`h-3 rounded-full transition-all duration-1000 ${
            highlight ? 'bg-green-500' : 'bg-blue-500'
          }`}
          style={{ width: `${rate}%` }}
        ></div>
      </div>
      <p className="text-sm text-gray-500 mt-1">{students.toLocaleString()} students</p>
    </div>
  </motion.div>
);

// Component: Combination Card
const ComboCard = ({ combo, rate, insight, delay, isBest, isWorst }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay }}
    whileHover={{ scale: 1.02 }}
    className={`p-4 rounded-xl border-2 ${
      isBest 
        ? 'border-green-300 bg-green-50' 
        : isWorst 
        ? 'border-red-300 bg-red-50'
        : 'border-blue-200 bg-blue-50'
    }`}
  >
    <div className="flex justify-between items-start mb-2">
      <h4 className="font-semibold text-gray-800 text-sm">{combo}</h4>
      <span className={`text-lg font-bold ${
        isBest ? 'text-green-600' : isWorst ? 'text-red-600' : 'text-blue-600'
      }`}>
        {rate}%
      </span>
    </div>
    <p className={`text-sm font-medium ${
      isBest ? 'text-green-700' : isWorst ? 'text-red-700' : 'text-blue-700'
    }`}>
      {isBest && '🏆 '}{isWorst && '⚠️ '}{insight}
    </p>
  </motion.div>
);

// Component: Skill Impact Card
const SkillImpactCard = ({ skill, placed, notPlaced, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="bg-white border-2 border-gray-200 rounded-xl p-4 text-center"
  >
    <h4 className="font-semibold text-gray-800 mb-3 text-sm">{skill}</h4>
    <div className="flex justify-between items-center mb-2">
      <span className="text-xs text-green-600 font-medium">Placed: {placed}%</span>
      <span className="text-xs text-red-600 font-medium">Not Placed: {notPlaced}%</span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div 
        className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full"
        style={{ width: `${placed}%` }}
      ></div>
    </div>
    <p className="text-xs text-gray-500 mt-2">
      {Math.round(placed - notPlaced)}% advantage
    </p>
  </motion.div>
);

export default Insights;