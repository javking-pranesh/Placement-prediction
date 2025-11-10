// File: src/pages/Dashboard.jsx
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  // NEW INSIGHTS that complement the Insights page
  const dashboardData = useMemo(() => ({
    // Performance benchmarks
    performanceBenchmarks: [
      { benchmark: 'CGPA > 8.0', placementRate: 72.3, students: 285, color: 'bg-green-500' },
      { benchmark: 'Aptitude > 8/10', placementRate: 68.7, students: 192, color: 'bg-blue-500' },
      { benchmark: 'Tech Skills > 4/5', placementRate: 63.2, students: 348, color: 'bg-purple-500' },
      { benchmark: 'Projects > 3', placementRate: 59.8, students: 423, color: 'bg-orange-500' }
    ],

    // Risk analysis - students needing attention
    atRiskAnalysis: [
      { category: 'Low CGPA (<7.0)', students: 287, placementRate: 18.4, risk: 'High' },
      { category: 'No Internship', students: 747, placementRate: 34.5, risk: 'Medium' },
      { category: 'Low Skills (<3/5)', students: 198, placementRate: 22.1, risk: 'High' },
      { category: 'Tier 3 College', students: 371, placementRate: 30.7, risk: 'Medium' }
    ],

    // Company placement patterns
    companyPlacements: [
      { companyType: 'Tech Giants', hires: 185, avgPackage: '12.5L', preference: 'High CGPA + Skills' },
      { companyType: 'Product Startups', hires: 142, avgPackage: '9.8L', preference: 'Projects + Internships' },
      { companyType: 'Service Companies', hires: 198, avgPackage: '6.5L', preference: 'Communication Skills' },
      { companyType: 'Core Engineering', hires: 77, avgPackage: '8.2L', preference: 'Technical Depth' }
    ],

    // Skill gap analysis
    skillGaps: [
      { skill: 'Data Structures', placedAvg: 4.3, notPlacedAvg: 2.8, gap: 1.5 },
      { skill: 'System Design', placedAvg: 3.9, notPlacedAvg: 2.4, gap: 1.5 },
      { skill: 'Problem Solving', placedAvg: 4.1, notPlacedAvg: 2.9, gap: 1.2 },
      { skill: 'Communication', placedAvg: 4.2, notPlacedAvg: 3.3, gap: 0.9 }
    ],

    // Package distribution
    packageDistribution: [
      { range: '5-7 LPA', students: 187, percentage: 31.1 },
      { range: '7-9 LPA', students: 158, percentage: 26.2 },
      { range: '9-12 LPA', students: 142, percentage: 23.6 },
      { range: '12+ LPA', students: 115, percentage: 19.1 }
    ],

    // Improvement opportunities
    improvementAreas: [
      { area: 'Internship Programs', impact: 'High', effort: 'Medium', studentsAffected: 747 },
      { area: 'Technical Training', impact: 'High', effort: 'High', studentsAffected: 456 },
      { area: 'Aptitude Preparation', impact: 'Medium', effort: 'Low', studentsAffected: 623 },
      { area: 'Communication Skills', impact: 'Medium', effort: 'Medium', studentsAffected: 389 }
    ]
  }), []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🎯 Advanced Placement Analytics
          </h1>
          <p className="text-xl text-gray-600">
            Deep insights for strategic improvements
          </p>
        </motion.div>

        {/* Key Performance Benchmarks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {dashboardData.performanceBenchmarks.map((benchmark, index) => (
            <BenchmarkCard
              key={benchmark.benchmark}
              benchmark={benchmark}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Main Analytics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Risk Analysis */}
          <DashboardCard title="⚠️ At-Risk Student Analysis" icon="🎯">
            <div className="space-y-4">
              {dashboardData.atRiskAnalysis.map((risk, index) => (
                <RiskAnalysis
                  key={risk.category}
                  risk={risk}
                  delay={index * 0.1}
                />
              ))}
            </div>
            <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
              <p className="text-sm text-red-700">
                <strong>Action Needed:</strong> {dashboardData.atRiskAnalysis[0].students} students need immediate attention
              </p>
            </div>
          </DashboardCard>

          {/* Company Placement Patterns */}
          <DashboardCard title="🏢 Company Hiring Patterns" icon="💼">
            <div className="space-y-4">
              {dashboardData.companyPlacements.map((company, index) => (
                <CompanyPattern
                  key={company.companyType}
                  company={company}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </DashboardCard>
        </div>

        {/* Skill Gap Analysis */}
        <DashboardCard title="📊 Critical Skill Gaps" icon="🔍" className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dashboardData.skillGaps.map((skill, index) => (
              <SkillGapCard
                key={skill.skill}
                skill={skill}
                delay={index * 0.1}
              />
            ))}
          </div>
        </DashboardCard>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Package Distribution */}
          <DashboardCard title="💰 Package Distribution Analysis" icon="📈">
            <div className="space-y-4">
              {dashboardData.packageDistribution.map((pkg, index) => (
                <PackageDistribution
                  key={pkg.range}
                  pkg={pkg}
                  delay={index * 0.1}
                />
              ))}
            </div>
            <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-700">
                <strong>Opportunity:</strong> 19.1% students secured 12+ LPA packages
              </p>
            </div>
          </DashboardCard>

          {/* Improvement Opportunities */}
          <DashboardCard title="🚀 Strategic Improvement Areas" icon="⭐">
            <div className="space-y-4">
              {dashboardData.improvementAreas.map((area, index) => (
                <ImprovementArea
                  key={area.area}
                  area={area}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </DashboardCard>
        </div>

        {/* Summary Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-8 text-white text-center"
        >
          <h3 className="text-2xl font-bold mb-4">🎯 Strategic Recommendations</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="p-4 bg-blue-500/20 rounded-lg">
              <div className="text-lg font-bold mb-2">Focus on Internships</div>
              <p>747 students without internships have only 34.5% placement rate</p>
            </div>
            <div className="p-4 bg-purple-500/20 rounded-lg">
              <div className="text-lg font-bold mb-2">Bridge Skill Gaps</div>
              <p>1.5 point gap in technical skills between placed and not placed</p>
            </div>
            <div className="p-4 bg-green-500/20 rounded-lg">
              <div className="text-lg font-bold mb-2">Target High Packages</div>
              <p>115 students secured 12+ LPA - identify success patterns</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// Component: Benchmark Card
const BenchmarkCard = ({ benchmark, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ scale: 1.05, y: -5 }}
    className="bg-white rounded-2xl shadow-lg p-6 text-center border-2 border-transparent hover:border-blue-200"
  >
    <div className={`w-16 h-16 ${benchmark.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
      <span className="text-white text-xl font-bold">{benchmark.placementRate}%</span>
    </div>
    <h3 className="font-semibold text-gray-800 mb-2 text-lg">{benchmark.benchmark}</h3>
    <p className="text-2xl font-bold text-gray-800 mb-2">{benchmark.students}</p>
    <p className="text-sm text-gray-500">students</p>
  </motion.div>
);

// Component: Dashboard Card Wrapper
const DashboardCard = ({ title, children, icon, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}
  >
    <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
      {icon && <span className="mr-3 text-2xl">{icon}</span>}
      {title}
    </h2>
    {children}
  </motion.div>
);

// Component: Risk Analysis
const RiskAnalysis = ({ risk, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay }}
    className={`flex items-center justify-between p-4 rounded-lg border-2 ${
      risk.risk === 'High' 
        ? 'border-red-300 bg-red-50' 
        : 'border-orange-300 bg-orange-50'
    }`}
  >
    <div className="flex-1">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-semibold text-gray-800">{risk.category}</h4>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
          risk.risk === 'High' ? 'bg-red-500 text-white' : 'bg-orange-500 text-white'
        }`}>
          {risk.risk} Risk
        </span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">{risk.students} students</span>
        <span className="text-red-600 font-semibold">{risk.placementRate}% placement</span>
      </div>
    </div>
  </motion.div>
);

// Component: Company Pattern
const CompanyPattern = ({ company, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay }}
    className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-2 border-blue-200"
  >
    <div className="flex-1">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-semibold text-gray-800">{company.companyType}</h4>
        <span className="text-lg font-bold text-blue-600">{company.hires}</span>
      </div>
      <div className="flex justify-between items-center text-sm">
        <span className="text-gray-600">Avg: {company.avgPackage}</span>
        <span className="text-purple-600 font-medium text-xs bg-purple-100 px-2 py-1 rounded">
          {company.preference}
        </span>
      </div>
    </div>
  </motion.div>
);

// Component: Skill Gap Card
const SkillGapCard = ({ skill, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="bg-white border-2 border-gray-200 rounded-xl p-4 text-center"
  >
    <h4 className="font-semibold text-gray-800 mb-3 text-sm">{skill.skill}</h4>
    
    {/* Skill comparison bars */}
    <div className="space-y-2 mb-3">
      <div className="flex justify-between text-xs">
        <span className="text-green-600">Placed: {skill.placedAvg}/5</span>
        <span className="text-red-600">Not: {skill.notPlacedAvg}/5</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-green-500 h-2 rounded-full"
          style={{ width: `${(skill.placedAvg / 5) * 100}%` }}
        ></div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-red-500 h-2 rounded-full"
          style={{ width: `${(skill.notPlacedAvg / 5) * 100}%` }}
        ></div>
      </div>
    </div>
    
    <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-2">
      <p className="text-xs font-bold text-yellow-800">
        Gap: {skill.gap} points
      </p>
    </div>
  </motion.div>
);

// Component: Package Distribution
const PackageDistribution = ({ pkg, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay }}
    className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200"
  >
    <div className="flex-1">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-semibold text-gray-800">{pkg.range}</h4>
        <span className="text-lg font-bold text-green-600">{pkg.percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div 
          className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all duration-1000"
          style={{ width: `${pkg.percentage}%` }}
        ></div>
      </div>
      <p className="text-sm text-gray-600 mt-2">{pkg.students} students</p>
    </div>
  </motion.div>
);

// Component: Improvement Area
const ImprovementArea = ({ area, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay }}
    className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-2 border-purple-200"
  >
    <div className="flex-1">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-semibold text-gray-800">{area.area}</h4>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
          area.impact === 'High' ? 'bg-red-500 text-white' : 'bg-orange-500 text-white'
        }`}>
          {area.impact} Impact
        </span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">{area.studentsAffected} students</span>
        <span className="text-purple-600 font-medium">
          {area.effort} Effort
        </span>
      </div>
    </div>
  </motion.div>
);

export default Dashboard;