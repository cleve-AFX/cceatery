import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import AdminLayout from './layouts/AdminLayout'
import Home from './pages/public/Home'
import About from './pages/public/About'
import MenuPage from './pages/public/MenuPage'
import Location from './pages/public/Location'
import Login from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'
import ManageMenu from './pages/admin/ManageMenu'
import ManageUsers from './pages/admin/ManageUsers'

function RequireAuth({ children }) {
  const isAuthenticated = !!localStorage.getItem('token')
  return isAuthenticated ? children : <Navigate to="/admin/login" replace />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/"         element={<Home />} />
          <Route path="/about"    element={<About />} />
          <Route path="/menu"     element={<MenuPage />} />
          <Route path="/location" element={<Location />} />
        </Route>
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin" element={<RequireAuth><AdminLayout /></RequireAuth>}>
          <Route index           element={<Dashboard />} />
          <Route path="menu"     element={<ManageMenu />} />
          <Route path="users"    element={<ManageUsers />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App