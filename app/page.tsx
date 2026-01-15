import Link from 'next/link'
import { FaChartLine, FaDatabase, FaFileExcel, FaPython, FaTable, FaDownload, FaArrowRight } from 'react-icons/fa'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section - Professional First Impression */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Data Analyst | Turning Data into Actionable Insights
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-4 font-semibold">
            Tech kamau
          </p>
          <p className="text-lg md:text-xl text-gray-600 mb-6">
            I analyze complex datasets to uncover trends, optimize decisions, and drive measurable business outcomes.
          </p>
          
          {/* Primary Tools */}
          <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm md:text-base">
            <span className="bg-white px-4 py-2 rounded-full shadow-md font-medium text-gray-700">SQL</span>
            <span className="bg-white px-4 py-2 rounded-full shadow-md font-medium text-gray-700">Python</span>
            <span className="bg-white px-4 py-2 rounded-full shadow-md font-medium text-gray-700">Excel</span>
            <span className="bg-white px-4 py-2 rounded-full shadow-md font-medium text-gray-700">Tableau</span>
            <span className="bg-white px-4 py-2 rounded-full shadow-md font-medium text-gray-700">Power BI</span>
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/projects" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold flex items-center justify-center"
            >
              View Projects
              <FaArrowRight className="ml-2" />
            </Link>
            <Link 
              href="/cv" 
              className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors text-lg font-semibold flex items-center justify-center"
            >
              <FaDownload className="mr-2" />
              Download Resume
            </Link>
            <Link 
              href="/contact" 
              className="bg-gray-800 text-white px-8 py-3 rounded-lg hover:bg-gray-900 transition-colors text-lg font-semibold"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="container mx-auto px-4 py-16 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">What I Do</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            I specialize in cleaning messy data, uncovering insights, and translating findings into clear recommendations 
            for stakeholders. I value accuracy, storytelling, and impact-driven analysis.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="p-6">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="font-semibold text-gray-900 mb-2">Data Analysis</h3>
              <p className="text-gray-600 text-sm">Transform raw data into actionable business insights</p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-4">📈</div>
              <h3 className="font-semibold text-gray-900 mb-2">Visualization</h3>
              <p className="text-gray-600 text-sm">Create clear, impactful dashboards and reports</p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="font-semibold text-gray-900 mb-2">Business Intelligence</h3>
              <p className="text-gray-600 text-sm">Drive data-driven decision making</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Technical Skills Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Core Technical Skills</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Data Analysis & Programming */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Data Analysis & Programming</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center">
                <FaDatabase className="mr-2 text-blue-600" />
                SQL, PostgreSQL, MySQL
              </li>
              <li className="flex items-center">
                <FaPython className="mr-2 text-yellow-500" />
                Python (Pandas, NumPy)
              </li>
            </ul>
          </div>

          {/* Data Visualization */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Data Visualization</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center">
                <FaTable className="mr-2 text-orange-500" />
                Tableau, Power BI
              </li>
              <li className="flex items-center">
                <FaChartLine className="mr-2 text-blue-600" />
                Matplotlib, Seaborn
              </li>
            </ul>
          </div>

          {/* Spreadsheets */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Spreadsheets</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center">
                <FaFileExcel className="mr-2 text-green-600" />
                Excel, Google Sheets
              </li>
              <li className="text-sm text-gray-600">Pivot tables, VLOOKUP, XLOOKUP</li>
            </ul>
          </div>

          {/* Statistics & Analysis */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Statistics & Analysis</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Descriptive statistics</li>
              <li>• A/B testing basics</li>
              <li>• Trend analysis</li>
            </ul>
          </div>

          {/* Tools & Platforms */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Tools & Platforms</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Git, GitHub</li>
              <li>• Jupyter Notebook</li>
              <li>• VS Code</li>
            </ul>
          </div>

          {/* Industries */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Industries</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• E-commerce & Retail</li>
              <li>• Finance & Economics</li>
              <li>• Business Analytics</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="container mx-auto px-4 py-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Explore My Work</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link 
              href="/projects"
              className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center border-2 border-transparent hover:border-blue-200"
            >
              <FaChartLine className="text-4xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Projects</h3>
              <p className="text-gray-600">View my data analysis projects</p>
            </Link>
            <Link 
              href="/dashboards"
              className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center border-2 border-transparent hover:border-blue-200"
            >
              <FaTable className="text-4xl text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Dashboards</h3>
              <p className="text-gray-600">Interactive visualizations</p>
            </Link>
            <Link 
              href="/cv"
              className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center border-2 border-transparent hover:border-blue-200"
            >
              <FaFileExcel className="text-4xl text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Resume</h3>
              <p className="text-gray-600">Download my CV</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
