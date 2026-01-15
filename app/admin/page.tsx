'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  FaChartBar,
  FaExternalLinkAlt,
  FaFileAlt,
  FaFileExcel,
  FaFilePdf,
  FaFileWord,
  FaLock,
  FaPlus,
  FaSignOutAlt,
  FaTable,
  FaTrash,
  FaPython,
  FaDatabase,
} from 'react-icons/fa'

interface FileItem {
  id: string
  name: string
  type: string
  size: number
  uploadDate: string
  category: 'project' | 'cv'
}

const ADMIN_PASSWORD = 'admin123' // Change this to a secure password

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  category: string
  date: string
  readTime: string
}

interface Dashboard {
  id: string
  title: string
  description: string
  type: 'tableau' | 'powerbi' | 'excel' | 'custom'
  link?: string
  metrics: string[]
  uploadDate: string
}

export default function Admin() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [projectFiles, setProjectFiles] = useState<FileItem[]>([])
  const [cvFile, setCvFile] = useState<FileItem | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadCategory, setUploadCategory] = useState<'project' | 'cv'>('project')

  // Blog state
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [blogForm, setBlogForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'Case Study',
    readTime: '5 min',
  })

  // Dashboard state
  const [dashboards, setDashboards] = useState<Dashboard[]>([])
  const [dashboardForm, setDashboardForm] = useState({
    title: '',
    description: '',
    type: 'tableau' as Dashboard['type'],
    link: '',
    metrics: '', // comma-separated
  })

  useEffect(() => {
    // Check if already authenticated
    const authStatus = sessionStorage.getItem('adminAuth')
    if (authStatus === 'true') {
      setIsAuthenticated(true)
      loadFiles()
      loadBlogPosts()
      loadDashboards()
    }
  }, [])

  const loadFiles = () => {
    // Load project files
    const storedProjects = localStorage.getItem('projectFiles')
    if (storedProjects) {
      const files = JSON.parse(storedProjects).map((f: any) => ({ ...f, category: 'project' as const }))
      setProjectFiles(files)
    }

    // Load CV file
    const storedCV = localStorage.getItem('cvFile')
    if (storedCV) {
      const cv = { ...JSON.parse(storedCV), category: 'cv' as const }
      setCvFile(cv)
    }
  }

  const loadBlogPosts = () => {
    const stored = localStorage.getItem('blogPosts')
    if (stored) {
      setBlogPosts(JSON.parse(stored))
    } else {
      setBlogPosts([])
    }
  }

  const loadDashboards = () => {
    const stored = localStorage.getItem('dashboards')
    if (stored) {
      setDashboards(JSON.parse(stored))
    } else {
      setDashboards([])
    }
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      sessionStorage.setItem('adminAuth', 'true')
      setAuthError('')
      loadFiles()
      loadBlogPosts()
      loadDashboards()
    } else {
      setAuthError('Incorrect password. Please try again.')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem('adminAuth')
    setPassword('')
  }

  const persistBlogPosts = (nextPosts: BlogPost[]) => {
    setBlogPosts(nextPosts)
    localStorage.setItem('blogPosts', JSON.stringify(nextPosts))
  }

  const persistDashboards = (nextDashboards: Dashboard[]) => {
    setDashboards(nextDashboards)
    localStorage.setItem('dashboards', JSON.stringify(nextDashboards))
  }

  const handleCreateBlogPost = (e: React.FormEvent) => {
    e.preventDefault()
    const now = new Date().toISOString()

    const newPost: BlogPost = {
      id: Date.now().toString(),
      title: blogForm.title.trim(),
      excerpt: blogForm.excerpt.trim(),
      content: blogForm.content.trim(),
      category: blogForm.category.trim() || 'Case Study',
      date: now,
      readTime: blogForm.readTime.trim() || '5 min',
    }

    if (!newPost.title || !newPost.excerpt || !newPost.content) {
      alert('Please fill Title, Excerpt, and Content.')
      return
    }

    persistBlogPosts([newPost, ...blogPosts])
    setBlogForm({ title: '', excerpt: '', content: '', category: 'Case Study', readTime: '5 min' })
  }

  const handleDeleteBlogPost = (postId: string) => {
    const post = blogPosts.find((p) => p.id === postId)
    if (!post) return
    if (!confirm(`Delete blog post "${post.title}"?`)) return
    persistBlogPosts(blogPosts.filter((p) => p.id !== postId))
  }

  const parsedDashboardMetrics = useMemo(() => {
    return dashboardForm.metrics
      .split(',')
      .map((m) => m.trim())
      .filter(Boolean)
  }, [dashboardForm.metrics])

  const handleCreateDashboard = (e: React.FormEvent) => {
    e.preventDefault()
    const now = new Date().toISOString()

    const newDashboard: Dashboard = {
      id: Date.now().toString(),
      title: dashboardForm.title.trim(),
      description: dashboardForm.description.trim(),
      type: dashboardForm.type,
      link: dashboardForm.link.trim() || undefined,
      metrics: parsedDashboardMetrics,
      uploadDate: now,
    }

    if (!newDashboard.title || !newDashboard.description) {
      alert('Please fill Dashboard Title and Description.')
      return
    }

    persistDashboards([newDashboard, ...dashboards])
    setDashboardForm({ title: '', description: '', type: 'tableau', link: '', metrics: '' })
  }

  const handleDeleteDashboard = (dashboardId: string) => {
    const item = dashboards.find((d) => d.id === dashboardId)
    if (!item) return
    if (!confirm(`Delete dashboard "${item.title}"?`)) return
    persistDashboards(dashboards.filter((d) => d.id !== dashboardId))
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files
    if (!selectedFiles || selectedFiles.length === 0) return

    setIsUploading(true)

    try {
      if (uploadCategory === 'cv') {
        const file = selectedFiles[0]
        const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword']
        if (!allowedTypes.includes(file.type)) {
          alert('Please upload a PDF or Word document')
          setIsUploading(false)
          return
        }

        const reader = new FileReader()
        const fileData = await new Promise<string>((resolve, reject) => {
          reader.onload = () => resolve(reader.result as string)
          reader.onerror = reject
          reader.readAsDataURL(file)
        })

        const cvData: FileItem = {
          id: Date.now().toString(),
          name: file.name,
          type: file.type,
          size: file.size,
          uploadDate: new Date().toISOString(),
          category: 'cv',
        }

        localStorage.setItem('cvFile', JSON.stringify(cvData))
        localStorage.setItem('cvFileData', fileData)
        setCvFile(cvData)
      } else {
        // Project files
        const newFiles: FileItem[] = []
        
        for (let i = 0; i < selectedFiles.length; i++) {
          const file = selectedFiles[i]
          const ext = file.name.split('.').pop()?.toLowerCase()
          const typeMap: Record<string, string> = {
            'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'xls': 'application/vnd.ms-excel',
            'py': 'text/x-python',
            'sql': 'text/x-sql',
            'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'doc': 'application/msword',
            'twbx': 'application/vnd.tableau',
            'twb': 'application/vnd.tableau',
          }
          const fileType = typeMap[ext || ''] || file.type

          const reader = new FileReader()
          const fileData = await new Promise<string>((resolve, reject) => {
            reader.onload = () => resolve(reader.result as string)
            reader.onerror = reject
            reader.readAsDataURL(file)
          })

          const projectFile: FileItem = {
            id: Date.now().toString() + i,
            name: file.name,
            type: fileType,
            size: file.size,
            uploadDate: new Date().toISOString(),
            category: 'project',
          }

          const storedFiles = localStorage.getItem('projectFilesData') || '{}'
          const filesData = JSON.parse(storedFiles)
          filesData[projectFile.id] = fileData
          localStorage.setItem('projectFilesData', JSON.stringify(filesData))

          newFiles.push(projectFile)
        }

        const updatedFiles = [...projectFiles, ...newFiles]
        setProjectFiles(updatedFiles)
        localStorage.setItem('projectFiles', JSON.stringify(updatedFiles))
      }
    } catch (error) {
      console.error('Upload error:', error)
      alert('Error uploading files. Please try again.')
    } finally {
      setIsUploading(false)
      e.target.value = ''
    }
  }

  const handleDelete = (file: FileItem) => {
    if (!confirm(`Are you sure you want to delete "${file.name}"?`)) return

    if (file.category === 'cv') {
      localStorage.removeItem('cvFile')
      localStorage.removeItem('cvFileData')
      setCvFile(null)
    } else {
      const updatedFiles = projectFiles.filter(f => f.id !== file.id)
      setProjectFiles(updatedFiles)
      localStorage.setItem('projectFiles', JSON.stringify(updatedFiles))
      
      // Remove file data
      const storedFiles = localStorage.getItem('projectFilesData') || '{}'
      const filesData = JSON.parse(storedFiles)
      delete filesData[file.id]
      localStorage.setItem('projectFilesData', JSON.stringify(filesData))
    }
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
  }

  const getFileIcon = (type: string) => {
    if (type.includes('pdf')) return <FaFilePdf className="text-3xl text-red-600" />
    if (type.includes('excel') || type.includes('spreadsheet')) return <FaFileExcel className="text-3xl text-green-600" />
    if (type.includes('python')) return <FaPython className="text-3xl text-yellow-500" />
    if (type.includes('sql')) return <FaDatabase className="text-3xl text-blue-600" />
    if (type.includes('word') || type.includes('document')) return <FaFileWord className="text-3xl text-blue-500" />
    if (type.includes('tableau')) return <FaTable className="text-3xl text-orange-500" />
    return <FaFileExcel className="text-3xl text-gray-400" />
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 max-w-md w-full mx-4">
          <div className="text-center mb-8">
            <div className="bg-blue-100 p-4 rounded-full inline-block mb-4">
              <FaLock className="text-blue-600 text-3xl" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Login</h1>
            <p className="text-gray-600">Enter password to access admin panel</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter admin password"
              />
            </div>

            {authError && (
              <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">Admin Panel</h1>
              <p className="text-gray-600">Manage your portfolio files</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold flex items-center"
            >
              <FaSignOutAlt className="mr-2" />
              Logout
            </button>
          </div>

          {/* Upload Section */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Upload Files</h2>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value as 'project' | 'cv')}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="project">Project Files</option>
                <option value="cv">CV/Resume</option>
              </select>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <input
                type="file"
                id="adminFileUpload"
                multiple={uploadCategory === 'project'}
                accept={uploadCategory === 'cv' ? '.pdf,.doc,.docx' : '.xlsx,.xls,.py,.sql,.docx,.doc,.twbx,.twb'}
                onChange={handleFileUpload}
                className="hidden"
                disabled={isUploading}
              />
              <label
                htmlFor="adminFileUpload"
                className="cursor-pointer flex flex-col items-center"
              >
                <div className="text-4xl text-gray-400 mb-4">📁</div>
                <p className="text-lg font-semibold text-gray-700 mb-2">
                  {isUploading ? 'Uploading...' : `Click to upload ${uploadCategory === 'cv' ? 'CV' : 'project files'}`}
                </p>
                <p className="text-sm text-gray-500">
                  {uploadCategory === 'cv' 
                    ? 'PDF, DOC, or DOCX files' 
                    : 'Excel, Python, SQL, Word, or Tableau files'}
                </p>
              </label>
            </div>
          </div>

          {/* Blog Manager */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <FaFileAlt className="text-2xl text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Blog Posts</h2>
              </div>
              <span className="text-sm text-gray-600">Total: {blogPosts.length}</span>
            </div>

            <form onSubmit={handleCreateBlogPost} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  value={blogForm.title}
                  onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g. Sales Performance Analysis Case Study"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt</label>
                <input
                  value={blogForm.excerpt}
                  onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Short summary shown on the blog page"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <input
                  value={blogForm.category}
                  onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Case Study"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Read time</label>
                <input
                  value={blogForm.readTime}
                  onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="5 min"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                <textarea
                  value={blogForm.content}
                  onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Write the full blog post / case study here..."
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold inline-flex items-center"
                >
                  <FaPlus className="mr-2" />
                  Publish Blog Post
                </button>
              </div>
            </form>

            {blogPosts.length === 0 ? (
              <p className="text-gray-500 text-center py-6">No blog posts yet.</p>
            ) : (
              <div className="space-y-3">
                {blogPosts.map((post) => (
                  <div
                    key={post.id}
                    className="flex items-start justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">{post.title}</h3>
                      <p className="text-sm text-gray-600">
                        {post.category} • {new Date(post.date).toLocaleDateString()} • {post.readTime}
                      </p>
                      <p className="text-sm text-gray-700 mt-1 line-clamp-2">{post.excerpt}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteBlogPost(post.id)}
                      className="text-red-600 hover:text-red-800 p-2 ml-4 flex-shrink-0"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Dashboards Manager */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <FaChartBar className="text-2xl text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Dashboards</h2>
              </div>
              <span className="text-sm text-gray-600">Total: {dashboards.length}</span>
            </div>

            <form onSubmit={handleCreateDashboard} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Dashboard Title</label>
                <input
                  value={dashboardForm.title}
                  onChange={(e) => setDashboardForm({ ...dashboardForm, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g. Sales KPI Dashboard"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input
                  value={dashboardForm.description}
                  onChange={(e) => setDashboardForm({ ...dashboardForm, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="What this dashboard shows (KPIs, filters, insights)"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  value={dashboardForm.type}
                  onChange={(e) => setDashboardForm({ ...dashboardForm, type: e.target.value as Dashboard['type'] })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="tableau">Tableau</option>
                  <option value="powerbi">Power BI</option>
                  <option value="excel">Excel</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Link (optional)</label>
                <input
                  value={dashboardForm.link}
                  onChange={(e) => setDashboardForm({ ...dashboardForm, link: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Public Tableau / Power BI / Drive link"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Key metrics (comma separated)</label>
                <input
                  value={dashboardForm.metrics}
                  onChange={(e) => setDashboardForm({ ...dashboardForm, metrics: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Revenue, Profit, Conversion Rate"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold inline-flex items-center"
                >
                  <FaPlus className="mr-2" />
                  Add Dashboard
                </button>
              </div>
            </form>

            {dashboards.length === 0 ? (
              <p className="text-gray-500 text-center py-6">No dashboards yet.</p>
            ) : (
              <div className="space-y-3">
                {dashboards.map((d) => (
                  <div
                    key={d.id}
                    className="flex items-start justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900 truncate">{d.title}</h3>
                        {d.link && (
                          <a
                            href={d.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800"
                            title="Open dashboard link"
                          >
                            <FaExternalLinkAlt />
                          </a>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">
                        {d.type.toUpperCase()} • {new Date(d.uploadDate).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-700 mt-1">{d.description}</p>
                      {d.metrics?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {d.metrics.map((m, idx) => (
                            <span
                              key={idx}
                              className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => handleDeleteDashboard(d.id)}
                      className="text-red-600 hover:text-red-800 p-2 ml-4 flex-shrink-0"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* CV Section */}
          {cvFile && (
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">CV File</h2>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  {getFileIcon(cvFile.type)}
                  <div className="ml-4">
                    <h3 className="font-semibold text-gray-900">{cvFile.name}</h3>
                    <p className="text-sm text-gray-600">
                      {formatFileSize(cvFile.size)} • Uploaded {new Date(cvFile.uploadDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(cvFile)}
                  className="text-red-600 hover:text-red-800 p-2"
                  title="Delete"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          )}

          {/* Project Files Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Project Files ({projectFiles.length})
            </h2>
            
            {projectFiles.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No project files uploaded yet.</p>
            ) : (
              <div className="space-y-3">
                {projectFiles.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center flex-1 min-w-0">
                      {getFileIcon(file.type)}
                      <div className="ml-4 flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 truncate">{file.name}</h3>
                        <p className="text-sm text-gray-600">
                          {formatFileSize(file.size)} • Uploaded {new Date(file.uploadDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(file)}
                      className="text-red-600 hover:text-red-800 p-2 ml-4 flex-shrink-0"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

