import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { Mail, Lock, User, GraduationCap, Hash, Building, QrCode } from 'lucide-react'
import { authAPI } from '@/services/api'

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    usn: '',
    department: '',
    year: ''
  })
  const [showQRScanner, setShowQRScanner] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      const response = await authAPI.register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        usn: formData.usn,
        department: formData.department,
        year: parseInt(formData.year)
      })
      
      localStorage.setItem('token', response.token)
      
      const user = {
        id: response._id,
        name: response.name,
        email: response.email,
        studentId: response.usn,
        department: response.department,
        year: response.year,
        verified: response.verified,
        reputation: response.reputation,
        badges: response.badges
      }
      
      login(user, response.token)
      navigate('/marketplace')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12">
      <div className="max-w-2xl w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-purple-100">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <img 
              src="/nhce-logo.svg" 
              alt="NHCE" 
              className="h-16 w-auto object-contain"
            />
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Join CampusCraft Hub
          </h2>
          <p className="mt-2 text-gray-600">
            Create your account and start selling
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Student Name"
                />
              </div>
            </div>

            <div>
              <label htmlFor="usn" className="block text-sm font-medium text-gray-700 mb-2">
                USN (University Seat Number)
              </label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="usn"
                  name="usn"
                  type="text"
                  required
                  value={formData.usn}
                  onChange={handleChange}
                  pattern="1[Nn][Hh][0-9]{2}[A-Za-z]{2,4}[0-9]{2,3}"
                  title="USN must be in format 1NHXXXXXXX (e.g., 1NH21CS001)"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent uppercase"
                  placeholder="1NHXXXXXX"
                  maxLength={11}
                />
              </div>
              <p className="mt-1 text-xs text-gray-500">Format: 1NH + Year + Dept + Roll No (e.g., 1NH21CS001)</p>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Campus Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  pattern="1[Nn][Hh][0-9]{2}[A-Za-z]{2,4}[0-9]{2,3}@newhorizonindia\.edu"
                  title="Email must be in format: your_USN@newhorizonindia.edu (e.g., 1NH21CS001@newhorizonindia.edu)"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="1NHXXXXXX@newhorizonindia.edu"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div>
              <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-2">
                Department
              </label>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  id="department"
                  name="department"
                  required
                  value={formData.department}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none"
                >
                  <option value="">Select Department</option>
                  <option value="AIML">Artificial Intelligence and Machine Learning</option>
                  <option value="AS">Applied Sciences</option>
                  <option value="CSE">Computer Science & Engineering</option>
                  <option value="CDS">Computer Science and Engineering (Data Science)</option>
                  <option value="CE">Computer Engineering</option>
                  <option value="EC">Electronics & Communication</option>
                  <option value="EE">Electrical & Electronics</option>
                  <option value="ISE">Information Science & Engineering</option>
                  <option value="ME">Mechanical Engineering</option>
                  <option value="MBA">Master of Business Administration</option>
                  <option value="MCA">Master of Computer Applications</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-2">
                Year
              </label>
              <div className="relative">
                <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  id="year"
                  name="year"
                  required
                  value={formData.year}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="">Select Year</option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                </select>
              </div>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600 text-center">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or verify with</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowQRScanner(!showQRScanner)}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 border-2 border-purple-600 text-purple-600 rounded-lg font-semibold hover:bg-purple-50 transition-all"
          >
            <QrCode className="w-5 h-5" />
            <span>Scan Campus ID QR Code</span>
          </button>

          {showQRScanner && (
            <div className="p-6 bg-purple-50 rounded-lg border border-purple-200">
              <p className="text-sm text-purple-700 text-center mb-2 font-medium">
                Campus QR Verification
              </p>
              <p className="text-xs text-purple-600 text-center">
                Scan the QR code on your campus ID card to auto-fill your details and verify your student status instantly.
              </p>
            </div>
          )}
        </form>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-purple-600 hover:text-purple-500">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
