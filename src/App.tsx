import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Landing } from './pages/Landing'
import { Order } from './pages/Order'
import { Tracking } from './pages/Tracking'
import { Delivery } from './pages/Delivery'
import { Dashboard } from './pages/Dashboard'
import { Login } from './pages/Login'
import { Signup } from './pages/SignUp'
import { AdminDashboard } from './pages/AdminDashboard'
import { AdminOrders } from './pages/AdminOrders'
import { AdminOrderDetail } from './pages/AdminOrderDetail'

export function App() {
  return (
    <Router>
      <Routes>
        {/* Admin routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/admin/orders/:orderId" element={<AdminOrderDetail />} />

        {/* Customer-facing routes */}
        <Route
          path="*"
          element={
            <Layout>
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/order" element={<Order />} />
                <Route path="/tracking" element={<Tracking />} />
                <Route path="/delivery" element={<Delivery />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </Router>
  )
}