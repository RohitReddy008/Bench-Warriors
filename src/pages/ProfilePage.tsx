import { useParams, useNavigate } from 'react-router-dom'
import { MapPin, Star, Award, Package, Users, Edit2, X } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useEffect, useState } from 'react'

export default function ProfilePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAuthenticated, updateUser } = useAuthStore()
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    name: '',
    department: '',
    year: 1
  })
  
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
    }
  }, [isAuthenticated, navigate])
  
  useEffect(() => {
    if (user) {
      setEditForm({
        name: user.name,
        department: user.department,
        year: user.year
      })
    }
  }, [user])
  
  const handleEditClick = () => {
    setIsEditing(true)
  }
  
  const handleCancelEdit = () => {
    setIsEditing(false)
    if (user) {
      setEditForm({
        name: user.name,
        department: user.department,
        year: user.year
      })
    }
  }
  
  const handleSaveEdit = () => {
    updateUser(editForm)
    setIsEditing(false)
  }
  
  if (!user) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <p className="text-gray-600">Loading profile...</p>
      </div>
    )
  }
  
  const departmentNames: Record<string, string> = {
    AIML: 'Artificial Intelligence and Machine Learning',
    AS: 'Applied Sciences',
    CSE: 'Computer Science & Engineering',
    CDS: 'Computer Science and Engineering (Data Science)',
    CE: 'Computer Engineering',
    EC: 'Electronics & Communication',
    EE: 'Electrical & Electronics',
    IS: 'Information Science',
    ISE: 'Information Science & Engineering',
    ME: 'Mechanical Engineering',
    MBA: 'Master of Business Administration',
    MCA: 'Master of Computer Applications'
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-purple-100">
        <div className="flex items-start space-x-6">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full"></div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
              <button
                onClick={handleEditClick}
                className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all"
              >
                <Edit2 className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
            </div>
            <p className="text-gray-600 mt-1">{departmentNames[user.department] || user.department} • {user.year}{user.year === 1 ? 'st' : user.year === 2 ? 'nd' : user.year === 3 ? 'rd' : 'th'} Year • NHCE</p>
            <p className="text-gray-500 text-sm mt-1">{user.studentId} • {user.email}</p>
            <div className="flex items-center space-x-4 mt-4">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span className="font-bold text-gray-900">{user.reputation}%</span>
                <span className="text-gray-600">Reputation</span>
              </div>
              <div className="flex items-center space-x-2">
                <Package className="w-5 h-5 text-purple-600" />
                <span className="font-bold text-gray-900">0</span>
                <span className="text-gray-600">Products</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-blue-600" />
                <span className="font-bold text-gray-900">0</span>
                <span className="text-gray-600">Sales</span>
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-4">
              <Award className="w-5 h-5 text-purple-600" />
              <span className="text-sm font-medium text-gray-700">Badges:</span>
              <div className="flex space-x-2">
                {user.verified && (
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">Verified Student</span>
                )}
                {user.badges && user.badges.length > 0 ? (
                  user.badges.map((badge, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">{badge}</span>
                  ))
                ) : (
                  <span className="text-gray-500 text-sm">No badges yet</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8 border border-purple-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Products</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-100 rounded-xl aspect-square"></div>
          ))}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Edit Profile</h2>
              <button
                onClick={handleCancelEdit}
                className="p-2 hover:bg-gray-100 rounded-lg transition-all"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department
                </label>
                <select
                  value={editForm.department}
                  onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="AIML">Artificial Intelligence and Machine Learning</option>
                  <option value="AS">Applied Sciences</option>
                  <option value="CSE">Computer Science & Engineering</option>
                  <option value="CDS">Computer Science and Engineering (Data Science)</option>
                  <option value="CE">Computer Engineering</option>
                  <option value="EC">Electronics & Communication</option>
                  <option value="EE">Electrical & Electronics</option>
                  <option value="IS">Information Science</option>
                  <option value="ISE">Information Science & Engineering</option>
                  <option value="ME">Mechanical Engineering</option>
                  <option value="MBA">Master of Business Administration</option>
                  <option value="MCA">Master of Computer Applications</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Year
                </label>
                <select
                  value={editForm.year}
                  onChange={(e) => setEditForm({ ...editForm, year: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value={1}>1st Year</option>
                  <option value={2}>2nd Year</option>
                  <option value={3}>3rd Year</option>
                  <option value={4}>4th Year</option>
                </select>
              </div>

              <div className="pt-4 flex space-x-3">
                <button
                  onClick={handleCancelEdit}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
