import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import usePageTracking from './hooks/usePageTracking';
import ScrollToTop from './components/ScrollToTop';

import AuthProvider from './context/AuthContext';

import PublicLayout from './pages/PublicLayout'
import AdminLayout from './pages/AdminLayout'
import ProtectedRoute from './components/ProtectedRoute'

import Homepage from './pages/Homepage'
import SearchPage from './pages/Searchpage'
import DetailPage from './pages/DetailPage'

import AdminLoginPage from './pages/AdminLoginPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import AdminInquiriesPage from './pages/AdminInquiriesPage'
import AdminPropertiesPage from './pages/AdminPropertiesPage'
import AdminPropertyFormPage from './components/AdminPropertyFormPage'
import AdminAgentPage from './pages/AdminAgentPage'
import AdminAgentFormPage from './components/AdminAgentFormPage'
import AdminCategoryPage from './pages/AdminCategoryPage'
import AdminCategoryFormPage from './components/AdminCategoryFormPage'
import NotFound from './pages/NotFound'
import AdminProfilePage from './pages/AdminProfilePage'


const AppRoutes = () => {
  usePageTracking();

  return (
    <Routes>
      <Route path='/' element={<PublicLayout />}>
        <Route index element={<Homepage />} />
        <Route path='/properti' element={<SearchPage />} />
        <Route path='/properti/:id' element={<DetailPage />} />

      </Route>

      <Route path='/admin/login' element={<AdminLoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path='/admin' element={
            <AuthProvider> 
              <AdminLayout />
            </AuthProvider>
          }
        >
          <Route path='profile' element={<AdminProfilePage />} />
          <Route path='dashboard' element={<AdminDashboardPage />} />
          <Route path='inquiries' element={<AdminInquiriesPage />} />

          <Route path='properties' element={<AdminPropertiesPage />} />
          <Route path='properties/new' element={<AdminPropertyFormPage /> } />
          <Route path='properties/edit/:id' element={<AdminPropertyFormPage /> } />

          <Route path='agents' element={<AdminAgentPage /> } />
          <Route path='agents/new' element={<AdminAgentFormPage /> } />
          <Route path='agents/edit/:id' element={<AdminAgentFormPage /> } />

          <Route path='categories' element={<AdminCategoryPage /> } />
          <Route path='categories/new' element={<AdminCategoryFormPage /> } />
          <Route path='categories/edit/:id' element={<AdminCategoryFormPage /> } />
        </Route>
      </Route>

      <Route path='*' element={<NotFound />} />  
    </Routes>

  )
}

function App() {
  // const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
