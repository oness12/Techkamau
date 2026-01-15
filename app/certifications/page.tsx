import { FaCertificate, FaGraduationCap, FaAward } from 'react-icons/fa'

export default function Certifications() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Certifications & Learning</h1>
            <p className="text-lg text-gray-600">
              Professional certifications and continuous learning
            </p>
          </div>

          {/* Certifications */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
            <div className="flex items-center mb-6">
              <FaCertificate className="text-3xl text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Professional Certifications</h2>
            </div>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-600 pl-4 py-2">
                <h3 className="font-semibold text-gray-900">Data Analytics Certification</h3>
                <p className="text-gray-600">Certified in Data Analysis and Visualization</p>
              </div>
              {/* Add more certifications here as needed */}
            </div>
          </div>

          {/* Education */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
            <div className="flex items-center mb-6">
              <FaGraduationCap className="text-3xl text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Education</h2>
            </div>
            <div className="space-y-4">
              <div className="border-l-4 border-green-600 pl-4 py-2">
                <h3 className="font-semibold text-gray-900">Economics Degree</h3>
                <p className="text-gray-600">Graduate with specialization in Economic Analysis</p>
              </div>
            </div>
          </div>

          {/* Continuous Learning */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
            <div className="flex items-center mb-6">
              <FaAward className="text-3xl text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Continuous Learning</h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              I am committed to staying updated with the latest tools, techniques, and best practices in data analysis. 
              This includes:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Regular practice with real-world datasets</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Following industry trends and best practices</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Participating in data analysis communities</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Building projects to apply new skills</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

