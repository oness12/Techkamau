'use client'

import { useState, useEffect } from 'react'
import { FaFileAlt, FaCalendar, FaTag } from 'react-icons/fa'
import Link from 'next/link'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  category: string
  date: string
  readTime: string
}

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([])

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = () => {
    const stored = localStorage.getItem('blogPosts')
    if (stored) {
      setPosts(JSON.parse(stored))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Blog & Case Studies</h1>
            <p className="text-lg text-gray-600 mb-8">
              Insights, problem-solving approaches, and data analysis case studies
            </p>
          </div>

          {/* Info Section */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Blog About Data Analysis?</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Writing about data analysis projects demonstrates:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span><strong>Clear thinking:</strong> How you approach and solve problems</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span><strong>Communication skills:</strong> Explaining complex concepts clearly</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span><strong>Business understanding:</strong> Connecting data to business outcomes</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span><strong>Technical expertise:</strong> Demonstrating your analytical skills</span>
              </li>
            </ul>
          </div>

          {/* Blog Posts */}
          {posts.length === 0 ? (
            <div className="bg-white rounded-lg shadow-lg p-12 text-center">
              <FaFileAlt className="text-6xl text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg mb-2">No blog posts yet.</p>
              <p className="text-gray-400 text-sm">Blog posts can be added through the admin panel.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">{post.title}</h2>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                        <span className="flex items-center">
                          <FaCalendar className="mr-2" />
                          {new Date(post.date).toLocaleDateString()}
                        </span>
                        <span className="flex items-center">
                          <FaTag className="mr-2" />
                          {post.category}
                        </span>
                        {post.readTime && (
                          <span>{post.readTime} read</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-4">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.id}`}
                    className="text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    Read more →
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

