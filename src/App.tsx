import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useAuthStore } from './store/authStore'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import MarketplacePage from './pages/MarketplacePage'
import ProductPage from './pages/ProductPage'
import ProfilePage from './pages/ProfilePage'
import CreateProductPage from './pages/CreateProductPage'
import LiveStreamsPage from './pages/LiveStreamsPage'
import CampusMapPage from './pages/CampusMapPage'
import SkillExchangePage from './pages/SkillExchangePage'
import DashboardPage from './pages/DashboardPage'

const queryClient = new QueryClient()

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore()
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="marketplace" element={<MarketplacePage />} />
            <Route path="product/:id" element={<ProductPage />} />
            <Route path="profile/:id" element={<ProfilePage />} />
            <Route path="live-streams" element={<LiveStreamsPage />} />
            <Route path="campus-map" element={<CampusMapPage />} />
            <Route path="skill-exchange" element={<SkillExchangePage />} />
            <Route
              path="create-product"
              element={
                <ProtectedRoute>
                  <CreateProductPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </Router>
    </QueryClientProvider>
  )
}

export default App
