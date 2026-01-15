'use client'

import { useState, useEffect } from 'react'
import { FaFilePdf, FaDownload, FaEye, FaTimes } from 'react-icons/fa'

interface CVFile {
  id: string
  name: string
  size: number
  uploadDate: string
  type: string
}

export default function CV() {
  const [cvFile, setCvFile] = useState<CVFile | null>(null)
  const [showPreview, setShowPreview] = useState(false)

  useEffect(() => {
    loadCV()
  }, [])

  const loadCV = () => {
    const stored = localStorage.getItem('cvFile')
    if (stored) {
      setCvFile(JSON.parse(stored))
    }
  }

  const handleDownload = () => {
    if (!cvFile) return

    const fileData = localStorage.getItem('cvFileData')
    if (fileData) {
      const link = document.createElement('a')
      link.href = fileData
      link.download = cvFile.name
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  const handlePreview = () => {
    setShowPreview(true)
  }

  const closePreview = () => {
    setShowPreview(false)
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
  }

  const getCVData = () => {
    return localStorage.getItem('cvFileData') || ''
  }

  const isPDF = () => {
    return cvFile?.type?.includes('pdf') || cvFile?.name?.toLowerCase().endsWith('.pdf')
  }

  const isWord = () => {
    return cvFile?.type?.includes('word') || 
           cvFile?.type?.includes('document') ||
           cvFile?.name?.toLowerCase().endsWith('.docx') ||
           cvFile?.name?.toLowerCase().endsWith('.doc')
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">My CV</h1>
              <p className="text-lg text-gray-600">
                View and download my resume
              </p>
            </div>

            {/* CV Display Section */}
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              {cvFile ? (
                <div className="text-center">
                  <div className="mb-6">
                    <FaFilePdf className={`text-6xl ${isPDF() ? 'text-red-600' : 'text-blue-600'} mx-auto mb-4`} />
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{cvFile.name}</h2>
                    <p className="text-gray-600 mb-1">Size: {formatFileSize(cvFile.size)}</p>
                    <p className="text-gray-600">
                      Uploaded: {new Date(cvFile.uploadDate).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      onClick={handlePreview}
                      className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center"
                    >
                      <FaEye className="mr-2" />
                      View CV
                    </button>
                    <button
                      onClick={handleDownload}
                      className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center"
                    >
                      <FaDownload className="mr-2" />
                      Download CV
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 mb-6">
                    <FaFilePdf className="text-6xl text-gray-400 mx-auto mb-4" />
                    <p className="text-lg text-gray-600 mb-4">No CV uploaded yet</p>
                    <p className="text-sm text-gray-500">
                      CV can be uploaded through the admin panel.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Additional Info */}
            <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">About My Experience</h3>
              <p className="text-gray-700 leading-relaxed">
                My CV contains detailed information about my educational background, professional experience, 
                technical skills, and achievements in data analysis and economics. Feel free to view or download it 
                to learn more about my qualifications and how I can contribute to your organization.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && cvFile && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-xl font-bold text-gray-900">{cvFile.name}</h3>
              <button
                onClick={closePreview}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes size={24} />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4">
              {isPDF() ? (
                <iframe
                  src={getCVData()}
                  className="w-full h-full min-h-[600px]"
                  title={cvFile.name}
                />
              ) : isWord() ? (
                <div className="text-center py-12">
                  <p className="text-gray-600 mb-4">
                    Word document preview is not available in the browser.
                  </p>
                  <p className="text-gray-500 text-sm mb-4">
                    Please download the file to view it.
                  </p>
                  <button
                    onClick={handleDownload}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Download CV
                  </button>
                </div>
              ) : (
                <iframe
                  src={getCVData()}
                  className="w-full h-full min-h-[600px]"
                  title={cvFile.name}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
