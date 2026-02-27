import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Heart, Star, MapPin, Eye, Sparkles, Grid3x3, List, TrendingUp, SlidersHorizontal, X, ShoppingBag } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { products } from '@/data/products'

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('trending')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(false)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000])
  const [minRating, setMinRating] = useState(0)

  const categories = [
    'All',
    'Handmade Crafts',
    'Digital Art',
    'Paintings',
    'Jewelry',
    'Clothing',
    'Pottery',
    'Photography',
    'Custom Designs'
  ]

  const allProducts = products

  // Filter products based on search query and category
  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.seller.name.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesCategory = selectedCategory === 'all' || 
                           product.category.toLowerCase() === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  // Sort products based on selected sort option
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'popular':
        return b.likes - a.likes
      case 'newest':
        return parseInt(b.id) - parseInt(a.id)
      case 'trending':
      default:
        return (b.views + b.likes) - (a.views + a.likes)
    }
  })

  return (
    <div className="space-y-8 relative">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-40 right-20 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-40 left-20 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <motion.div 
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-5xl font-black bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Marketplace</h1>
          </div>
          <p className="text-gray-600 text-lg font-medium ml-14">Discover {sortedProducts.length} unique creations from NHCE student artists</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center bg-white rounded-xl border-2 border-gray-200 p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'grid'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Grid3x3 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'list'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-5 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 font-semibold text-gray-700 bg-white transition-all"
          >
            <option value="trending">🔥 Trending</option>
            <option value="newest">✨ Newest</option>
            <option value="price-low">💰 Price: Low to High</option>
            <option value="price-high">💎 Price: High to Low</option>
            <option value="popular">⭐ Most Popular</option>
          </select>
        </div>
      </motion.div>

      <motion.div 
        className="flex flex-col md:flex-row gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="flex-1 relative group">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-600 transition-colors" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for crafts, art, products..."
            className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all font-medium placeholder-gray-400 bg-white"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-all"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </div>
        <motion.button 
          onClick={() => setShowFilters(!showFilters)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`flex items-center space-x-2 px-6 py-4 rounded-2xl font-semibold transition-all ${
            showFilters
              ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
              : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-purple-300'
          }`}
        >
          <SlidersHorizontal className="w-5 h-5" />
          <span>Filters</span>
        </motion.button>
      </motion.div>

      {/* Advanced Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white/80 backdrop-blur-md rounded-2xl border-2 border-purple-200 p-6 shadow-xl"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-3">Price Range</label>
                <div className="flex items-center space-x-4">
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Min"
                  />
                  <span className="text-gray-500 font-bold">-</span>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Max"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-3">Minimum Rating</label>
                <div className="flex items-center space-x-2">
                  {[0, 70, 80, 90, 95].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setMinRating(rating)}
                      className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                        minRating === rating
                          ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {rating === 0 ? 'All' : `${rating}%+`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {categories.map((category, index) => (
          <motion.button
            key={category}
            onClick={() => setSelectedCategory(category.toLowerCase())}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className={`px-6 py-3 rounded-2xl whitespace-nowrap font-bold transition-all shadow-md ${
              selectedCategory === category.toLowerCase()
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg scale-105'
                : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-purple-300 hover:shadow-lg'
            }`}
          >
            {category}
          </motion.button>
        ))}
      </motion.div>

      <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
        {sortedProducts.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
            <button 
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('all')
              }}
              className="mt-4 text-purple-600 hover:text-purple-700 font-medium"
            >
              Clear filters
            </button>
          </div>
        ) : (
          sortedProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -8 }}
            layout
          >
            <Link to={`/product/${product.id}`}>
              <div className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all group border-2 border-purple-100 hover:border-purple-300 ${
                viewMode === 'list' ? 'flex' : ''
              }`}>
                <div className={`relative ${viewMode === 'list' ? 'w-64' : ''}`}>
                  <img
                    src={product.image}
                    alt={product.title}
                    className={`${viewMode === 'list' ? 'w-64 h-48' : 'w-full h-64'} object-cover group-hover:scale-110 transition-transform duration-500`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  {product.hasAR && (
                    <motion.div 
                      className="absolute top-3 right-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-lg"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>AR Preview</span>
                    </motion.div>
                  )}
                  <motion.button 
                    className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm p-2.5 rounded-xl hover:bg-white transition-all shadow-lg"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Heart className="w-5 h-5 text-gray-700 hover:text-red-500 transition-colors" />
                  </motion.button>
                </div>

                <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-black text-gray-900 group-hover:text-purple-600 transition-colors">
                      {product.title}
                    </h3>
                    <div className="flex flex-col items-end">
                      <span className="text-2xl font-black bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                        ₹{product.price}
                      </span>
                      <span className="text-xs text-gray-500 font-semibold">Best Price</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 mb-4">
                    <div className="flex items-center space-x-1 bg-yellow-50 px-2 py-1 rounded-lg">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-bold text-gray-800">
                        {product.seller.reputation}%
                      </span>
                    </div>
                    <span className="text-gray-400">•</span>
                    <span className="text-sm font-semibold text-gray-700">{product.seller.name}</span>
                    {product.seller.verified && (
                      <div className="w-5 h-5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                        <span className="text-white text-xs font-bold">✓</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1.5 bg-red-50 px-3 py-1.5 rounded-lg">
                        <Heart className="w-4 h-4 text-red-500" />
                        <span className="font-bold">{product.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1.5 bg-blue-50 px-3 py-1.5 rounded-lg">
                        <Eye className="w-4 h-4 text-blue-500" />
                        <span className="font-bold">{product.views}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 bg-purple-50 px-3 py-1.5 rounded-lg text-purple-600">
                      <MapPin className="w-4 h-4" />
                      <span className="text-xs font-bold">On Campus</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4 text-purple-600" />
                        <span className="font-semibold">{product.location}</span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-bold text-sm hover:shadow-lg transition-all"
                      >
                        View Details
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))
        )}
      </div>

      {sortedProducts.length > 0 && (
        <motion.div 
          className="flex justify-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl font-bold text-lg hover:shadow-2xl transition-all flex items-center space-x-2"
          >
            <TrendingUp className="w-5 h-5" />
            <span>Load More Products</span>
          </motion.button>
        </motion.div>
      )}
    </div>
  )
}
