import { Package, IndianRupee, TrendingUp, Users, ShoppingBag } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import axios from 'axios'

export default function DashboardPage() {
  const navigate = useNavigate()
  const { user, isAuthenticated, token } = useAuthStore()
  const [products, setProducts] = useState<any[]>([])
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
    } else {
      fetchDashboardData()
    }
  }, [isAuthenticated, navigate])
  
  const fetchDashboardData = async () => {
    try {
      // Fetch user's products
      const productsRes = await axios.get('http://localhost:5000/api/products', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      
      // Filter products created by current user
      const myProducts = productsRes.data.filter((p: any) => p.sellerId === user?.id)
      setProducts(myProducts)
      
      // Fetch user's orders
      const ordersRes = await axios.get('http://localhost:5000/api/orders', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      setOrders(ordersRes.data)
      
      setLoading(false)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      setLoading(false)
    }
  }
  
  const totalSales = orders
    .filter((o: any) => o.sellerId === user?.id && o.status === 'completed')
    .reduce((sum: number, o: any) => sum + parseFloat(o.amount || 0), 0)
  
  const activeOrders = orders.filter((o: any) => 
    o.sellerId === user?.id && ['pending', 'confirmed'].includes(o.status)
  ).length
  
  const stats = [
    { label: 'Total Products', value: products.length.toString(), icon: Package, color: 'purple' },
    { label: 'Total Sales', value: `₹${totalSales.toLocaleString()}`, icon: IndianRupee, color: 'green' },
    { label: 'Active Orders', value: activeOrders.toString(), icon: TrendingUp, color: 'blue' },
    { label: 'Reputation', value: `${user?.reputation || 0}%`, icon: Users, color: 'pink' }
  ]
  
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900">Welcome, {user?.name}!</h1>
        <p className="text-gray-600 mt-2">Manage your products and sales</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 border border-purple-100">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                stat.color === 'purple' ? 'bg-purple-100' :
                stat.color === 'green' ? 'bg-green-100' :
                stat.color === 'blue' ? 'bg-blue-100' : 'bg-pink-100'
              }`}>
                <Icon className={`w-6 h-6 ${
                  stat.color === 'purple' ? 'text-purple-600' :
                  stat.color === 'green' ? 'text-green-600' :
                  stat.color === 'blue' ? 'text-blue-600' : 'text-pink-600'
                }`} />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          )
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-purple-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Products</h2>
          {products.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingBag className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">You haven't listed any products yet</p>
              <button
                onClick={() => navigate('/create')}
                className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all"
              >
                Create Your First Product
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {products.slice(0, 3).map((product) => (
                <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="w-16 h-16 bg-gray-200 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-semibold text-gray-900">{product.title}</p>
                      <p className="text-sm text-gray-600">₹{product.price}</p>
                    </div>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    product.status === 'available' ? 'bg-green-100 text-green-700' :
                    product.status === 'sold' ? 'bg-gray-100 text-gray-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {product.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-purple-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Orders</h2>
          {orders.filter((o: any) => o.sellerId === user?.id).length === 0 ? (
            <div className="text-center py-8">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No orders yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders
                .filter((o: any) => o.sellerId === user?.id)
                .slice(0, 3)
                .map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900">Order #{order.id}</p>
                      <p className="text-sm text-gray-600">₹{order.amount}</p>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      order.status === 'completed' ? 'bg-green-100 text-green-700' :
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      order.status === 'confirmed' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
