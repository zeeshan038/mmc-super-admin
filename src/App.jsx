import React from 'react'
import './App.css'
import Navbar from './components/navbar'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Dashboard from './pages/super-admin/Dashboard'
import AdminLayout from './components/AdminLayout'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Sales from './pages/super-admin/Sales'
import SalesReport from './pages/super-admin/SalesReport'
import Patients from './pages/super-admin/Patients'
import SpecificPatient from './pages/super-admin/SpecificPatient'
import ViewInventory from './pages/super-admin/Inventory'
import ShortExpirey from './pages/super-admin/ShortExpirey'
import Expired from './pages/super-admin/Expired'


function App() {
  const location = useLocation();
  const hideNavbar = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/patients') || location.pathname.startsWith('/admin/patient') || location.pathname.startsWith('/inventory') || location.pathname.startsWith('/sales') || location.pathname.startsWith('/total-sales') || location.pathname.startsWith('/short-expirey') || location.pathname.startsWith('/expired') || location.pathname.startsWith('/signup') || location.pathname.startsWith('/login');

  return (
    <div>
      <Routes>
        {/* Public Routes */}
        <Route path='/login' element={<Login />} />
        
        {/* Protected Admin Routes */}
        <Route path='/' element={
          <ProtectedRoute>
            <AdminLayout>
              <Dashboard />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path='/sales' element={
          <ProtectedRoute>
            <AdminLayout>
              <Sales />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path='/sales-report' element={
          <ProtectedRoute>
            <AdminLayout>
              <SalesReport />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path='/patients' element={
          <ProtectedRoute>
            <AdminLayout>
              <Patients />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/patient/:id" element={
          <ProtectedRoute>
            <AdminLayout>
              <SpecificPatient />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path='/inventory' element={
          <ProtectedRoute>
            <AdminLayout>
              <ViewInventory />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path='/short-expirey' element={
          <ProtectedRoute>
            <AdminLayout>
              <ShortExpirey />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path='/expired' element={
          <ProtectedRoute>
            <AdminLayout>
              <Expired />
            </AdminLayout>
          </ProtectedRoute>
        } />
      </Routes>
      <Toaster />
    </div>
  )
}

export default App
