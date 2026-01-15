'use client'

import { useState, useEffect } from 'react'
import { FaTable, FaChartBar, FaEye, FaDownload, FaExternalLinkAlt } from 'react-icons/fa'

interface Dashboard {
  id: string
  title: string
  description: string
  type: 'tableau' | 'powerbi' | 'excel' | 'custom'
  imageUrl?: string
  link?: string
  metrics: string[]
  uploadDate: string
}

export default function Dashboards() {
  const [dashboards, setDashboards] = useState<Dashboard[]>([])

  useEffect(() => {
    loadDashboards()
  }, [])

  const loadDashboards = () => {
    const stored = localStorage.getItem('dashboards')
    if (stored) {
      setDashboards(JSON.parse(stored))
    }
  }

  const getDashboardIcon = (type: string) => {
    switch (type) {
      case 'tableau':
        return <FaTable className="text-3xl text-orange-500" />
      case 'powerbi':
        return <FaChartBar className="text-3xl text-yellow-500" />
      case 'excel':
        return <FaChartBar className="text-3xl text-green-600" />
      default:
        return <FaChartBar className="text-3xl text-blue-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Dashboards & Visualizations</h1>
            <p className="text-lg text-gray-600 mb-8">
              Interactive dashboards showcasing KPIs, trends, and business insights
            </p>
          </div>

          {/* Info Section */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">What Makes a Good Dashboard?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Key Features</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <span>Clear KPIs and metrics</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <span>Interactive filters</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <span>Trends over time</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <span>Business-focused insights</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Tools Used</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Tableau</li>
                  <li>• Power BI</li>
                  <li>• Excel Dashboards</li>
                  <li>• Custom Visualizations</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Dashboards Grid */}
          {dashboards.length === 0 ? (
            <div className="bg-white rounded-lg shadow-lg p-12 text-center">
              <FaChartBar className="text-6xl text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg mb-2">No dashboards uploaded yet.</p>
              <p className="text-gray-400 text-sm">Dashboards can be added through the admin panel.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {dashboards.map((dashboard) => (
                <div
                  key={dashboard.id}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-between mb-4">
                    {getDashboardIcon(dashboard.type)}
                    {dashboard.link && (
                      <a
                        href={dashboard.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800"
                        title="View Dashboard"
                      >
                        <FaExternalLinkAlt />
                      </a>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{dashboard.title}</h3>
                  <p className="text-gray-600 mb-4">{dashboard.description}</p>
                  
                  {dashboard.metrics && dashboard.metrics.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-800 mb-2">Key Metrics:</h4>
                      <div className="flex flex-wrap gap-2">
                        {dashboard.metrics.map((metric, idx) => (
                          <span
                            key={idx}
                            className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="text-sm text-gray-500">
                    Created: {new Date(dashboard.uploadDate).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

