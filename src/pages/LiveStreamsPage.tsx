import { Video, Users, Eye, Plus, X, Radio, Clock, Calendar } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { motion } from 'framer-motion'
import axios from 'axios'

export default function LiveStreamsPage() {
  const navigate = useNavigate()
  const { user, isAuthenticated, token } = useAuthStore()
  const [streams, setStreams] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    scheduledFor: ''
  })
  const [error, setError] = useState('')
  
  useEffect(() => {
    fetchStreams()
  }, [])
  
  const fetchStreams = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/streams')
      setStreams(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching streams:', error)
      setLoading(false)
    }
  }
  
  const handleCreateStream = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    
    setError('')
    try {
      await axios.post(
        'http://localhost:5000/api/streams',
        formData,
        {
          headers: { 'Authorization': `Bearer ${token}` }
        }
      )
      
      setShowCreateModal(false)
      setFormData({ title: '', description: '', category: '', scheduledFor: '' })
      fetchStreams()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create stream')
    }
  }
  
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading live streams...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Live Crafting Streams</h1>
            <p className="text-gray-600 mt-2">Watch creators make their products in real-time</p>
          </div>
          {isAuthenticated && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all flex items-center space-x-2"
            >
              <Radio className="w-5 h-5" />
              <span>Go Live</span>
            </button>
          )}
        </div>
      </motion.div>

      {streams.length === 0 ? (
        <div className="text-center py-16">
          <Video className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Live Streams Right Now</h3>
          <p className="text-gray-600 mb-6">Be the first to go live and share your creative process!</p>
          {isAuthenticated && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-8 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all"
            >
              Start Streaming
            </button>
          )}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {streams.map((stream, index) => (
            <motion.div
              key={stream.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-purple-100 hover:shadow-2xl transition-all group cursor-pointer"
            >
              <div className="relative">
                <img 
                  src={stream.thumbnail || 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400'} 
                  alt={stream.title} 
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" 
                />
                {stream.status === 'live' && (
                  <div className="absolute top-3 left-3 px-3 py-1.5 bg-red-600 text-white rounded-full text-xs font-bold flex items-center space-x-1.5 shadow-lg">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <span>LIVE</span>
                  </div>
                )}
                {stream.status === 'scheduled' && (
                  <div className="absolute top-3 left-3 px-3 py-1.5 bg-blue-600 text-white rounded-full text-xs font-bold flex items-center space-x-1.5 shadow-lg">
                    <Clock className="w-3 h-3" />
                    <span>SCHEDULED</span>
                  </div>
                )}
                <div className="absolute bottom-3 right-3 px-3 py-1.5 bg-black/70 backdrop-blur-sm text-white rounded-full text-xs font-semibold flex items-center space-x-1.5">
                  <Eye className="w-3 h-3" />
                  <span>{stream.viewers || 0}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-900 group-hover:text-purple-600 transition-colors mb-2">
                  {stream.title}
                </h3>
                {stream.description && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{stream.description}</p>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Users className="w-4 h-4" />
                    <span className="text-sm font-medium">{stream.User?.name || 'Anonymous'}</span>
                  </div>
                  {stream.category && (
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-lg">
                      {stream.category}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 rounded-2xl p-8 text-white"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
              <Video className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-1">Start Your Own Stream</h2>
              <p className="opacity-90">Share your creative process with the NHCE community</p>
            </div>
          </div>
          {isAuthenticated && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-8 py-3 bg-white text-red-600 rounded-xl font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
            >
              Go Live Now
            </button>
          )}
        </div>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-2xl font-bold">{streams.filter(s => s.status === 'live').length}</p>
            <p className="text-sm opacity-90">Live Now</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-2xl font-bold">{streams.length}</p>
            <p className="text-sm opacity-90">Total Streams</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-2xl font-bold">Free</p>
            <p className="text-sm opacity-90">No Cost</p>
          </div>
        </div>
      </motion.div>

      {/* Create Stream Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Create Live Stream</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-all"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleCreateStream} className="space-y-4">
              {error && (
                <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-xl">
                  <p className="text-red-700 text-sm font-medium">{error}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Stream Title
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                  placeholder="e.g., Pottery Making Session"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Description
                </label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all resize-none"
                  placeholder="What will you be creating?"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Category
                </label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                >
                  <option value="">Select Category</option>
                  <option value="Crafts">🎨 Crafts</option>
                  <option value="Art">🖼️ Art</option>
                  <option value="Jewelry">💎 Jewelry</option>
                  <option value="Pottery">🏺 Pottery</option>
                  <option value="Digital">💻 Digital Art</option>
                  <option value="Other">✨ Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Schedule (Optional)
                </label>
                <input
                  type="datetime-local"
                  value={formData.scheduledFor}
                  onChange={(e) => setFormData({ ...formData, scheduledFor: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                />
                <p className="text-xs text-gray-500 mt-1">Leave empty to go live immediately</p>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all flex items-center justify-center space-x-2"
                >
                  <Radio className="w-5 h-5" />
                  <span>Create Stream</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  )
}
