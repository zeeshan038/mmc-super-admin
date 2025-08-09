import React from 'react'
import './App.css'
import Navbar from './components/navbar'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Dashboard from './pages/super-admin/Dashboard'
import AdminLayout from './components/AdminLayout'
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
        {/* admin  */}
        <Route path='/' element={
          <AdminLayout>
            <Dashboard />
          </AdminLayout>
        } />
        <Route path='/sales' element={
          <AdminLayout>
            <Sales />
          </AdminLayout>
        } />
        <Route path='/sales-report' element={

          <AdminLayout>
            <SalesReport />
          </AdminLayout>

        } />

        <Route path='/patients' element={
          <AdminLayout>
            <Patients />
          </AdminLayout>

        } />
        <Route path="/admin/patient/:id" element={<AdminLayout><SpecificPatient /></AdminLayout>} />
        <Route path='/inventory' element={<AdminLayout><ViewInventory /></AdminLayout>} />
        <Route path='/short-expirey' element={<AdminLayout><ShortExpirey /></AdminLayout>} />
        <Route path='/expired' element={<AdminLayout><Expired /></AdminLayout>} />
      </Routes>
      <Toaster />
    </div>
  )
}

export default App
