import { useState, useEffect } from 'react'
import { Upload, Sparkles, MapPin, Image as ImageIcon, Tag, IndianRupee, MapPinned, CheckCircle2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import axios from 'axios'
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api'
import { motion } from 'framer-motion'

export default function CreateProductPage() {
  const navigate = useNavigate()
  const { user, isAuthenticated, token } = useAuthStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')
  const [showMap, setShowMap] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<{lat: number, lng: number} | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    location: '',
    hasAR: false
  })
  
  // NHCE Campus locations (Outer Ring Road, Near Marathahalli, Bangalore - 560087)
  // Exact coordinates from official campus map
  const campusLocations = [
    { name: 'Main Entrance & Front Office', lat: 12.933317, lng: 77.69178 },
    { name: 'Chhatrapati Shivaji Block (Main Block)', lat: 12.933877, lng: 77.692682 },
    { name: 'Lt Col Niranjan Block (Engineering Departments)', lat: 12.934572, lng: 77.693296 },
    { name: 'CS Block (CSE & ISE)', lat: 12.9345, lng: 77.6933 },
    { name: 'Library & Information Centre', lat: 12.9338, lng: 77.6928 },
    { name: 'Hostel Blocks (Residential Area)', lat: 12.9340, lng: 77.6940 },
    { name: 'College Road Parking', lat: 12.933571, lng: 77.691126 }
  ]
  
  const mapCenter = { lat: 12.933877, lng: 77.692682 }
  const mapContainerStyle = { width: '100%', height: '400px' }
  
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
    }
  }, [isAuthenticated, navigate])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setError('Image size must be less than 10MB')
        return
      }
      
      // Check file type
      if (!file.type.startsWith('image/')) {
        setError('Please upload an image file')
        return
      }
      
      setImageFile(file)
      
      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
      setError('')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Validate form
      if (!formData.title || !formData.description || !formData.price || !formData.category || !formData.location) {
        setError('Please fill in all required fields')
        setLoading(false)
        return
      }

      // Create product via API
      const response = await axios.post(
        'http://localhost:5000/api/products',
        {
          title: formData.title,
          description: formData.description,
          price: parseFloat(formData.price),
          category: formData.category,
          location: formData.location,
          hasAR: formData.hasAR,
          imageUrl: imagePreview || 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400',
          status: 'available'
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      // Success - redirect to marketplace
      navigate('/marketplace')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create product. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl mb-4 shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Create New Product
          </h1>
          <p className="text-gray-600 text-lg">Showcase your creativity to the NHCE community</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 border border-purple-100 backdrop-blur-sm"
      >

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 bg-red-50 border-l-4 border-red-500 rounded-xl shadow-sm"
            >
              <p className="text-red-700 font-medium">{error}</p>
            </motion.div>
          )}
          <div className="space-y-3">
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-800">
              <ImageIcon className="w-5 h-5 text-purple-600" />
              <span>Product Images</span>
            </label>
            <input
              type="file"
              id="image-upload"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
            <label
              htmlFor="image-upload"
              className="block border-2 border-dashed border-purple-200 rounded-2xl p-12 text-center hover:border-purple-500 hover:bg-purple-50 transition-all duration-300 cursor-pointer group"
            >
              {imagePreview ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4"
                >
                  <div className="relative inline-block">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="max-h-64 mx-auto rounded-2xl object-cover shadow-lg ring-4 ring-purple-100"
                    />
                    <div className="absolute top-2 right-2 bg-green-500 text-white p-2 rounded-full shadow-lg">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 font-medium">✨ Click to change image</p>
                </motion.div>
              ) : (
                <>
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Upload className="w-10 h-10 text-purple-600" />
                  </div>
                  <p className="text-gray-700 font-semibold text-lg mb-2">Upload Product Image</p>
                  <p className="text-sm text-gray-500">PNG, JPG up to 10MB • Drag & drop or click to browse</p>
                </>
              )}
            </label>
          </div>

          <div className="space-y-3">
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-800">
              <Tag className="w-5 h-5 text-purple-600" />
              <span>Product Title</span>
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-gray-900 font-medium placeholder-gray-400"
              placeholder="e.g., Hand-painted Canvas Art, Custom Jewelry..."
            />
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-800">Product Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={5}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-gray-900 placeholder-gray-400 resize-none"
              placeholder="Tell buyers what makes your product special... materials used, dimensions, unique features, etc."
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="flex items-center space-x-2 text-sm font-semibold text-gray-800">
                <IndianRupee className="w-5 h-5 text-green-600" />
                <span>Price</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-lg">₹</span>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full pl-10 pr-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-gray-900 font-semibold placeholder-gray-400"
                  placeholder="1500"
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-800">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-gray-900 font-medium appearance-none bg-white cursor-pointer"
              >
                <option value="">Select Category</option>
                <option value="crafts">🎨 Handmade Crafts</option>
                <option value="art">🖼️ Digital Art</option>
                <option value="paintings">🎭 Paintings</option>
                <option value="jewelry">💎 Jewelry</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-800">
              <MapPinned className="w-5 h-5 text-red-600" />
              <span>Pickup Location</span>
            </label>
            <div className="space-y-3">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="flex-1 px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-gray-900 font-medium placeholder-gray-400"
                  placeholder="Select from map or enter manually"
                  readOnly={showMap}
                />
                <button
                  type="button"
                  onClick={() => setShowMap(!showMap)}
                  className="px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:shadow-xl transition-all duration-300 flex items-center space-x-2 font-semibold transform hover:scale-105"
                >
                  <MapPin className="w-5 h-5" />
                  <span>{showMap ? 'Hide Map' : 'Select on Map'}</span>
                </button>
              </div>
              
              {showMap && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-2 border-purple-200 rounded-2xl overflow-hidden shadow-xl"
                >
                  <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''}>
                    <GoogleMap
                      mapContainerStyle={mapContainerStyle}
                      center={selectedLocation || mapCenter}
                      zoom={17}
                    >
                      {campusLocations.map((loc, index) => (
                        <Marker
                          key={index}
                          position={{ lat: loc.lat, lng: loc.lng }}
                          title={loc.name}
                          onClick={() => {
                            setSelectedLocation({ lat: loc.lat, lng: loc.lng })
                            setFormData({ ...formData, location: loc.name })
                          }}
                          icon={{
                            url: selectedLocation?.lat === loc.lat && selectedLocation?.lng === loc.lng
                              ? 'http://maps.google.com/mapfiles/ms/icons/green-dot.png'
                              : 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
                          }}
                        />
                      ))}
                    </GoogleMap>
                  </LoadScript>
                  <div className="p-6 bg-gradient-to-br from-purple-50 to-blue-50">
                    <p className="text-sm font-bold text-gray-800 mb-3 flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-purple-600" />
                      Quick Select Campus Location:
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {campusLocations.map((loc, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => {
                            setSelectedLocation({ lat: loc.lat, lng: loc.lng })
                            setFormData({ ...formData, location: loc.name })
                          }}
                          className={`px-4 py-3 text-sm rounded-xl transition-all duration-200 font-medium ${
                            formData.location === loc.name
                              ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg transform scale-105'
                              : 'bg-white border-2 border-gray-200 text-gray-700 hover:bg-purple-50 hover:border-purple-300 hover:shadow-md'
                          }`}
                        >
                          {loc.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-6 bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 rounded-2xl border-2 border-purple-200 shadow-lg"
          >
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-purple-600 rounded-xl">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-purple-900 text-lg">AR Preview Feature</span>
            </div>
            <p className="text-sm text-purple-800 mb-4 leading-relaxed">
              ✨ Enable augmented reality to let buyers visualize your product in their space before purchasing
            </p>
            <label className="flex items-center space-x-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={formData.hasAR}
                onChange={(e) => setFormData({ ...formData, hasAR: e.target.checked })}
                className="w-5 h-5 text-purple-600 rounded-lg border-2 border-purple-300 focus:ring-2 focus:ring-purple-500" 
              />
              <span className="text-sm font-semibold text-gray-800 group-hover:text-purple-600 transition-colors">Enable AR for this product</span>
            </label>
          </motion.div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            className="w-full px-8 py-5 bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 text-white rounded-2xl font-bold text-lg hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center justify-center space-x-2">
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  <span>Creating Your Product...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  <span>List Product on Marketplace</span>
                </>
              )}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.button>
        </form>
      </motion.div>
    </div>
  )
}
