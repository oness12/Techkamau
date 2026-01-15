import { FaDatabase, FaPython, FaFileExcel, FaTable, FaChartLine, FaCode, FaFlask } from 'react-icons/fa'

export default function Skills() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Technical Skills</h1>
            <p className="text-lg text-gray-600">
              Comprehensive breakdown of my technical expertise
            </p>
          </div>

          {/* Data Analysis & Programming */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
            <div className="flex items-center mb-6">
              <FaCode className="text-3xl text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Data Analysis & Programming</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center mb-3">
                  <FaDatabase className="text-2xl text-blue-600 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-800">SQL</h3>
                </div>
                <ul className="space-y-1 text-gray-700 ml-8">
                  <li>• PostgreSQL, MySQL</li>
                  <li>• Complex queries & joins</li>
                  <li>• Data aggregation & window functions</li>
                  <li>• Database optimization</li>
                </ul>
              </div>
              <div>
                <div className="flex items-center mb-3">
                  <FaPython className="text-2xl text-yellow-500 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-800">Python</h3>
                </div>
                <ul className="space-y-1 text-gray-700 ml-8">
                  <li>• Pandas, NumPy</li>
                  <li>• Data manipulation & cleaning</li>
                  <li>• Statistical analysis</li>
                  <li>• Automation scripts</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Data Visualization */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
            <div className="flex items-center mb-6">
              <FaChartLine className="text-3xl text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Data Visualization</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center mb-3">
                  <FaTable className="text-2xl text-orange-500 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-800">Business Intelligence Tools</h3>
                </div>
                <ul className="space-y-1 text-gray-700 ml-8">
                  <li>• Tableau</li>
                  <li>• Power BI</li>
                  <li>• Interactive dashboards</li>
                  <li>• KPI tracking</li>
                </ul>
              </div>
              <div>
                <div className="flex items-center mb-3">
                  <FaFlask className="text-2xl text-blue-600 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-800">Python Visualization</h3>
                </div>
                <ul className="space-y-1 text-gray-700 ml-8">
                  <li>• Matplotlib</li>
                  <li>• Seaborn</li>
                  <li>• Plotly</li>
                  <li>• Custom visualizations</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Spreadsheets */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
            <div className="flex items-center mb-6">
              <FaFileExcel className="text-3xl text-green-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Spreadsheets</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Excel & Google Sheets</h3>
                <ul className="space-y-1 text-gray-700">
                  <li>• Advanced formulas (VLOOKUP, XLOOKUP, INDEX/MATCH)</li>
                  <li>• Pivot tables & charts</li>
                  <li>• Data validation & conditional formatting</li>
                  <li>• Macros & automation</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Analysis Features</h3>
                <ul className="space-y-1 text-gray-700">
                  <li>• What-If Analysis</li>
                  <li>• Solver & Goal Seek</li>
                  <li>• Data tables</li>
                  <li>• Power Query</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Statistics & Analysis */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Statistics & Analysis</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Descriptive Statistics</h3>
                <ul className="space-y-1 text-gray-700 text-sm">
                  <li>• Mean, median, mode</li>
                  <li>• Standard deviation</li>
                  <li>• Percentiles & quartiles</li>
                  <li>• Distribution analysis</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Inferential Statistics</h3>
                <ul className="space-y-1 text-gray-700 text-sm">
                  <li>• Hypothesis testing</li>
                  <li>• A/B testing</li>
                  <li>• Confidence intervals</li>
                  <li>• Correlation analysis</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Trend Analysis</h3>
                <ul className="space-y-1 text-gray-700 text-sm">
                  <li>• Time series analysis</li>
                  <li>• Forecasting</li>
                  <li>• Seasonal patterns</li>
                  <li>• Growth trends</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Tools & Platforms */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Tools & Platforms</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Version Control</h3>
                <ul className="space-y-1 text-gray-700">
                  <li>• Git</li>
                  <li>• GitHub</li>
                  <li>• Repository management</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Development Environment</h3>
                <ul className="space-y-1 text-gray-700">
                  <li>• Jupyter Notebook</li>
                  <li>• VS Code</li>
                  <li>• Python IDEs</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Cloud & APIs</h3>
                <ul className="space-y-1 text-gray-700">
                  <li>• Cloud storage</li>
                  <li>• API integration</li>
                  <li>• Data pipelines</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

