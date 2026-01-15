'use client'

import { useState, useEffect } from 'react'
import { FaFileExcel, FaPython, FaDatabase, FaFileWord, FaTable, FaDownload, FaEye, FaTimes, FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

interface ProjectFile {
  id: string
  name: string
  type: string
  size: number
  uploadDate: string
}

interface Project {
  id: string
  title: string
  problem: string
  dataset: string
  tools: string[]
  process: string
  insights: string[]
  impact: string
  githubLink?: string
  dashboardLink?: string
  files: string[] // File IDs
  uploadDate: string
}

const ALLOWED_TYPES = {
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': { icon: FaFileExcel, label: 'Excel', color: 'text-green-600' },
  'application/vnd.ms-excel': { icon: FaFileExcel, label: 'Excel', color: 'text-green-600' },
  'text/x-python': { icon: FaPython, label: 'Python', color: 'text-yellow-500' },
  'text/x-sql': { icon: FaDatabase, label: 'SQL', color: 'text-blue-600' },
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': { icon: FaFileWord, label: 'Word', color: 'text-blue-500' },
  'application/msword': { icon: FaFileWord, label: 'Word', color: 'text-blue-500' },
  'application/vnd.tableau': { icon: FaTable, label: 'Tableau', color: 'text-orange-500' },
}

export default function Projects() {
  const [files, setFiles] = useState<ProjectFile[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [previewFile, setPreviewFile] = useState<{ file: ProjectFile; data: string } | null>(null)
  const [expandedProject, setExpandedProject] = useState<string | null>(null)

  useEffect(() => {
    loadFiles()
    loadProjects()
  }, [])

  const loadFiles = () => {
    const stored = localStorage.getItem('projectFiles')
    if (stored) {
      setFiles(JSON.parse(stored))
    }
  }

  const loadProjects = () => {
    const stored = localStorage.getItem('projects')
    if (stored) {
      setProjects(JSON.parse(stored))
    }
  }

  const handleDownload = (file: ProjectFile) => {
    const storedFiles = localStorage.getItem('projectFilesData') || '{}'
    const filesData = JSON.parse(storedFiles)
    const fileData = filesData[file.id]

    if (fileData) {
      const link = document.createElement('a')
      link.href = fileData
      link.download = file.name
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  const handlePreview = (file: ProjectFile) => {
    const storedFiles = localStorage.getItem('projectFilesData') || '{}'
    const filesData = JSON.parse(storedFiles)
    const fileData = filesData[file.id]

    if (fileData) {
      setPreviewFile({ file, data: fileData })
    }
  }

  const closePreview = () => {
    setPreviewFile(null)
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
  }

  const getFileIcon = (type: string) => {
    const fileType = ALLOWED_TYPES[type as keyof typeof ALLOWED_TYPES]
    if (!fileType) return null
    const Icon = fileType.icon
    return <Icon className={`text-3xl ${fileType.color}`} />
  }

  const getProjectFiles = (project: Project) => {
    return files.filter(f => project.files.includes(f.id))
  }

  const renderPreview = () => {
    if (!previewFile) return null

    const { file, data } = previewFile
    const isTextFile = file.type.includes('python') || file.type.includes('sql') || file.type.includes('text')
    const isPDF = file.type.includes('pdf')
    const isImage = file.type.includes('image')
    const isExcel = file.type.includes('excel') || file.type.includes('spreadsheet')
    const isWord = file.type.includes('word') || file.type.includes('document')

    let textContent = ''
    if (isTextFile && data) {
      try {
        const base64Data = data.includes(',') ? data.split(',')[1] : data
        textContent = atob(base64Data)
      } catch (e) {
        textContent = 'Unable to decode file content'
      }
    }

    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] flex flex-col">
          <div className="flex justify-between items-center p-4 border-b">
            <h3 className="text-xl font-bold text-gray-900">{file.name}</h3>
            <button
              onClick={closePreview}
              className="text-gray-500 hover:text-gray-700"
            >
              <FaTimes size={24} />
            </button>
          </div>
          <div className="flex-1 overflow-auto p-4">
            {isTextFile ? (
              <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                <code className="text-gray-800">{textContent || 'No content available'}</code>
              </pre>
            ) : isPDF ? (
              <iframe
                src={data}
                className="w-full h-full min-h-[600px]"
                title={file.name}
              />
            ) : isImage ? (
              <img src={data} alt={file.name} className="max-w-full h-auto mx-auto" />
            ) : isExcel || isWord ? (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">
                  Preview not available for {isExcel ? 'Excel' : 'Word'} files in the browser.
                </p>
                <p className="text-gray-500 text-sm mb-4">
                  Please download the file to view it.
                </p>
                <button
                  onClick={() => handleDownload(file)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  Download File
                </button>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">Preview not available for this file type.</p>
                <button
                  onClick={() => handleDownload(file)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  Download to view
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">My Projects</h1>
              <p className="text-lg text-gray-600 mb-8">
                Data analysis projects showcasing problem-solving, technical skills, and business impact
              </p>
            </div>

            {/* Project Types Info */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Types</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Mandatory Projects</h3>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li>• Business performance analysis</li>
                    <li>• Data cleaning & transformation</li>
                    <li>• Dashboard project</li>
                    <li>• Exploratory data analysis (EDA)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Bonus Projects</h3>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li>• Customer churn analysis</li>
                    <li>• Financial analysis</li>
                    <li>• Marketing campaign analysis</li>
                    <li>• Public dataset analysis</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Projects List */}
            {projects.length === 0 && files.length === 0 ? (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <p className="text-gray-500 text-lg mb-2">No projects uploaded yet.</p>
                <p className="text-gray-400 text-sm">Projects can be added through the admin panel.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Detailed Projects */}
                {projects.map((project) => {
                  const projectFiles = getProjectFiles(project)
                  const isExpanded = expandedProject === project.id
                  
                  return (
                    <div
                      key={project.id}
                      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h2 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h2>
                          <div className="flex flex-wrap gap-2 mb-3">
                            {project.tools.map((tool, idx) => (
                              <span
                                key={idx}
                                className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-2 ml-4">
                          {project.githubLink && (
                            <a
                              href={project.githubLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-gray-700 hover:text-gray-900"
                              title="GitHub"
                            >
                              <FaGithub size={20} />
                            </a>
                          )}
                          {project.dashboardLink && (
                            <a
                              href={project.dashboardLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-800"
                              title="Dashboard"
                            >
                              <FaExternalLinkAlt size={20} />
                            </a>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => setExpandedProject(isExpanded ? null : project.id)}
                        className="text-blue-600 hover:text-blue-800 font-semibold mb-4"
                      >
                        {isExpanded ? 'Show Less' : 'View Details'}
                      </button>

                      {isExpanded && (
                        <div className="space-y-4 mt-4 pt-4 border-t">
                          <div>
                            <h3 className="font-semibold text-gray-900 mb-2">Business Problem</h3>
                            <p className="text-gray-700">{project.problem}</p>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 mb-2">Dataset</h3>
                            <p className="text-gray-700">{project.dataset}</p>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 mb-2">Process</h3>
                            <p className="text-gray-700">{project.process}</p>
                          </div>
                          {project.insights && project.insights.length > 0 && (
                            <div>
                              <h3 className="font-semibold text-gray-900 mb-2">Key Insights</h3>
                              <ul className="list-disc list-inside space-y-1 text-gray-700">
                                {project.insights.map((insight, idx) => (
                                  <li key={idx}>{insight}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          <div>
                            <h3 className="font-semibold text-gray-900 mb-2">Impact / Recommendation</h3>
                            <p className="text-gray-700">{project.impact}</p>
                          </div>
                          {projectFiles.length > 0 && (
                            <div>
                              <h3 className="font-semibold text-gray-900 mb-2">Project Files</h3>
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                {projectFiles.map((file) => {
                                  const fileType = ALLOWED_TYPES[file.type as keyof typeof ALLOWED_TYPES]
                                  return (
                                    <div
                                      key={file.id}
                                      className="bg-gray-50 p-3 rounded-lg flex items-center justify-between"
                                    >
                                      <div className="flex items-center flex-1 min-w-0">
                                        {getFileIcon(file.type) || <FaFileExcel className="text-2xl text-gray-400" />}
                                        <span className="ml-2 text-sm text-gray-700 truncate" title={file.name}>
                                          {file.name}
                                        </span>
                                      </div>
                                      <div className="flex gap-2 ml-2">
                                        <button
                                          onClick={() => handlePreview(file)}
                                          className="text-green-600 hover:text-green-800"
                                          title="Preview"
                                        >
                                          <FaEye size={16} />
                                        </button>
                                        <button
                                          onClick={() => handleDownload(file)}
                                          className="text-blue-600 hover:text-blue-800"
                                          title="Download"
                                        >
                                          <FaDownload size={16} />
                                        </button>
                                      </div>
                                    </div>
                                  )
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}

                {/* Files without Projects */}
                {projects.length === 0 && files.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {files.map((file) => {
                      const fileType = ALLOWED_TYPES[file.type as keyof typeof ALLOWED_TYPES]
                      return (
                        <div
                          key={file.id}
                          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                        >
                          <div className="flex items-center justify-between mb-4">
                            {getFileIcon(file.type) || <FaFileExcel className="text-3xl text-gray-400" />}
                            <div className="flex gap-2">
                              <button
                                onClick={() => handlePreview(file)}
                                className="text-green-600 hover:text-green-800"
                                title="Preview"
                              >
                                <FaEye />
                              </button>
                              <button
                                onClick={() => handleDownload(file)}
                                className="text-blue-600 hover:text-blue-800"
                                title="Download"
                              >
                                <FaDownload />
                              </button>
                            </div>
                          </div>
                          <h3 className="font-semibold text-gray-900 mb-2 truncate" title={file.name}>
                            {file.name}
                          </h3>
                          <div className="text-sm text-gray-600 space-y-1">
                            <p>Type: {fileType?.label || 'Unknown'}</p>
                            <p>Size: {formatFileSize(file.size)}</p>
                            <p>Uploaded: {new Date(file.uploadDate).toLocaleDateString()}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      {renderPreview()}
    </>
  )
}
