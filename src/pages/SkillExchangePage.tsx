import { ArrowLeftRight, Code, Palette, Camera, Music, Plus, X, User, MessageCircle, Sparkles } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { motion } from 'framer-motion'
import axios from 'axios'

export default function SkillExchangePage() {
  const navigate = useNavigate()
  const { user, isAuthenticated, token } = useAuthStore()
  const [exchanges, setExchanges] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [formData, setFormData] = useState({
    offerSkill: '',
    wantSkill: '',
    description: ''
  })
  const [error, setError] = useState('')
  
  useEffect(() => {
    fetchExchanges()
  }, [])
  
  const fetchExchanges = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/skill-exchanges')
      setExchanges(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching exchanges:', error)
      setLoading(false)
    }
  }
  
  const handleCreateExchange = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    
    setError('')
    try {
      await axios.post(
        'http://localhost:5000/api/skill-exchanges',
        formData,
        {
          headers: { 'Authorization': `Bearer ${token}` }
        }
      )
      
      setShowCreateModal(false)
      setFormData({ offerSkill: '', wantSkill: '', description: '' })
      fetchExchanges()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create exchange')
    }
  }
  
  const skillIcons: Record<string, any> = {
    'Web Development': Code,
    'Graphic Design': Palette,
    'Photography': Camera,
    'Music': Music,
    'default': Code
  }
  
  const getIcon = (skill: string) => {
    return skillIcons[skill] || skillIcons.default
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading skill exchanges...</p>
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
            <h1 className="text-4xl font-bold text-gray-900">Skill Exchange</h1>
            <p className="text-gray-600 mt-2">Trade your skills for products or other skills</p>
          </div>
          {isAuthenticated && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Post Skill</span>
            </button>
          )}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white"
      >
        <div className="flex items-center space-x-4 mb-4">
          <ArrowLeftRight className="w-12 h-12" />
          <div>
            <h2 className="text-2xl font-bold">Barter System</h2>
            <p className="opacity-90">Exchange skills instead of money - No payment required!</p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-2xl font-bold">{exchanges.length}</p>
            <p className="text-sm opacity-90">Active Exchanges</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-2xl font-bold">100%</p>
            <p className="text-sm opacity-90">Free to Use</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-2xl font-bold">NHCE</p>
            <p className="text-sm opacity-90">Campus Only</p>
          </div>
        </div>
      </motion.div>

      {exchanges.length === 0 ? (
        <div className="text-center py-16">
          <ArrowLeftRight className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Skill Exchanges Yet</h3>
          <p className="text-gray-600 mb-6">Be the first to post a skill exchange!</p>
          {isAuthenticated && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all"
            >
              Post Your Skill
            </button>
          )}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exchanges.map((exchange, index) => {
            const OfferIcon = getIcon(exchange.offerSkill)
            const WantIcon = getIcon(exchange.wantSkill)
            return (
              <motion.div
                key={exchange.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6 border border-purple-100 hover:shadow-2xl transition-all"
              >
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 bg-purple-100 rounded-xl">
                    <OfferIcon className="w-6 h-6 text-purple-600" />
                  </div>
                  <ArrowLeftRight className="w-6 h-6 text-gray-400 mx-4" />
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <WantIcon className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <div className="text-center mb-4">
                  <p className="text-xs text-gray-500 mb-1">Offering</p>
                  <p className="font-bold text-gray-900 text-lg mb-3">{exchange.offerSkill}</p>
                  <p className="text-xs text-gray-500 mb-1">Looking for</p>
                  <p className="font-bold text-gray-900 text-lg mb-3">{exchange.wantSkill}</p>
                  {exchange.description && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{exchange.description}</p>
                  )}
                  <div className="flex items-center justify-center space-x-2 text-purple-600">
                    <User className="w-4 h-4" />
                    <p className="text-sm font-medium">{exchange.User?.name || 'Anonymous'}</p>
                  </div>
                </div>
                <button className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center space-x-2">
                  <MessageCircle className="w-5 h-5" />
                  <span>Propose Exchange</span>
                </button>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Create Exchange Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Post Skill Exchange</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-all"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleCreateExchange} className="space-y-4">
              {error && (
                <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-xl">
                  <p className="text-red-700 text-sm font-medium">{error}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Skill You're Offering
                </label>
                <input
                  type="text"
                  required
                  value={formData.offerSkill}
                  onChange={(e) => setFormData({ ...formData, offerSkill: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
                  placeholder="e.g., Web Development, Photography"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Skill You're Looking For
                </label>
                <input
                  type="text"
                  required
                  value={formData.wantSkill}
                  onChange={(e) => setFormData({ ...formData, wantSkill: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
                  placeholder="e.g., Graphic Design, Video Editing"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Description (Optional)
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all resize-none"
                  placeholder="Describe your skill level, availability, etc."
                />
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
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all"
                >
                  Post Exchange
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  )
}
