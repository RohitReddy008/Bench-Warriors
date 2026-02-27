import { useParams, useNavigate } from 'react-router-dom'
import { Heart, Share2, MapPin, Star, Shield, Sparkles, MessageCircle } from 'lucide-react'
import { products } from '@/data/products'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const product = products.find(p => p.id === id)
  
  if (!product) {
    return (
      <div className="max-w-6xl mx-auto text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
        <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
        <button 
          onClick={() => navigate('/marketplace')}
          className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          Back to Marketplace
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="aspect-square bg-gray-200 rounded-2xl overflow-hidden">
            <img
              src={product.image.replace('w=400', 'w=600')}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{product.title}</h1>
            <div className="flex items-center space-x-2 text-gray-600">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span className="font-medium">{(product.seller.reputation / 20).toFixed(1)}</span>
              <span>({product.views} views)</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-4xl font-bold text-purple-600">₹{product.price}</div>
            <div className="flex items-center space-x-2">
              <button className="p-3 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100">
                <Heart className="w-5 h-5" />
              </button>
              <button className="p-3 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {product.hasAR && (
            <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-200">
              <div className="flex items-center space-x-2 mb-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <span className="font-semibold text-purple-900">AR Preview Available</span>
              </div>
              <p className="text-sm text-purple-700">
                View this product in your space using augmented reality before buying!
              </p>
              <button className="mt-3 w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold">
                Launch AR Preview
              </button>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-lg">Description</h3>
              <p className="text-gray-600">
                {product.description || 'No description available.'}
              </p>
              <span>Pickup: {product.location}</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-700">
              <Shield className="w-5 h-5 text-green-600" />
              <span>Campus-Verified Seller - {product.seller.name}</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-700">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span>{product.seller.reputation}% Reputation Score</span>
            </div>
          </div>

          <div className="flex space-x-4">
            <button className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
              Buy Now
            </button>
            <button className="flex-1 px-6 py-4 border-2 border-purple-600 text-purple-600 rounded-xl font-semibold hover:bg-purple-50 transition-all flex items-center justify-center space-x-2">
              <MessageCircle className="w-5 h-5" />
              <span>Contact Seller</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
