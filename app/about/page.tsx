import { FaGraduationCap, FaChartBar, FaLightbulb, FaUserFriends, FaBullseye } from 'react-icons/fa'

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Me</h1>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          {/* Professional Introduction - Business Focused */}
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 mb-8">
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                I am <strong>Tech kamau</strong>, a data analyst with a strong foundation in SQL, Python, and data visualization. 
                I specialize in cleaning messy data, uncovering insights, and translating findings into clear recommendations 
                for stakeholders. I value accuracy, storytelling, and impact-driven analysis.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                With expertise in statistical analysis, data visualization, and economic modeling, I transform 
                raw data into actionable insights that help organizations make informed decisions. My background 
                in economics provides me with a unique perspective on market trends, consumer behavior, and 
                financial analysis.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                I am constantly learning and staying updated with the latest tools and techniques in data science, 
                ensuring that my analyses are both accurate and relevant in today's fast-paced business environment.
              </p>
            </div>
          </div>

          {/* Experience Level & Industries */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <FaBullseye className="text-3xl text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Experience Level</h2>
              </div>
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-gray-800">Data Analyst</h3>
                  <p className="text-gray-600">Specializing in business intelligence and data-driven decision making</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Economic Graduate</h3>
                  <p className="text-gray-600">Strong foundation in economic analysis and market research</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <FaUserFriends className="text-3xl text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Industries of Interest</h2>
              </div>
              <div className="space-y-2">
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                  <span className="text-gray-700">E-commerce & Retail Analytics</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                  <span className="text-gray-700">Financial Services</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                  <span className="text-gray-700">Business Intelligence</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                  <span className="text-gray-700">Market Research</span>
                </div>
              </div>
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <FaGraduationCap className="text-3xl text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Education</h2>
              </div>
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-gray-800">Economics Degree</h3>
                  <p className="text-gray-600">Graduate with specialization in Economic Analysis</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Data Analytics</h3>
                  <p className="text-gray-600">Certified in Data Analysis and Visualization</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <FaChartBar className="text-3xl text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Core Technical Skills</h2>
              </div>
              <div className="space-y-2">
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                  <span className="text-gray-700">SQL, Python, Excel</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                  <span className="text-gray-700">Tableau, Power BI</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                  <span className="text-gray-700">Statistical Analysis</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                  <span className="text-gray-700">Data Cleaning & Transformation</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                  <span className="text-gray-700">Business Intelligence</span>
                </div>
              </div>
            </div>
          </div>

          {/* Analytical Approach */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <div className="flex items-center mb-4">
              <FaLightbulb className="text-3xl text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">My Analytical Approach</h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              I believe in a holistic approach to data analysis that combines technical expertise with 
              business acumen. Every project starts with understanding the business context, followed by 
              rigorous data collection and analysis, and culminates in clear, actionable recommendations.
            </p>
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Problem Understanding</h4>
                <p className="text-sm text-gray-700">Start with business context and stakeholder needs</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Rigorous Analysis</h4>
                <p className="text-sm text-gray-700">Clean data, apply statistical methods, validate findings</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Clear Communication</h4>
                <p className="text-sm text-gray-700">Translate insights into actionable recommendations</p>
              </div>
            </div>
          </div>

          {/* Soft Skills Tied to Results */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Soft Skills</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Communication</h4>
                <p className="text-gray-600 text-sm">Present complex data insights in clear, understandable formats for all stakeholders</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Attention to Detail</h4>
                <p className="text-gray-600 text-sm">Ensure accuracy and reliability in all analyses and reports</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Problem Solving</h4>
                <p className="text-gray-600 text-sm">Identify root causes and develop data-driven solutions</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Collaboration</h4>
                <p className="text-gray-600 text-sm">Work effectively with cross-functional teams to achieve business goals</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
