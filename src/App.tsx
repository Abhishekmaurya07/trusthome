import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Discovery from './pages/Discovery'
import Chat from './pages/Chat'
import TenantProfile from './pages/TenantProfile'
import OwnerDashboard from './pages/OwnerDashboard'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/"        element={<Landing />} />
        <Route path="/discover" element={<Discovery />} />
        <Route path="/chat"    element={<Chat />} />
        <Route path="/profile" element={<TenantProfile />} />
        <Route path="/owner"   element={<OwnerDashboard />} />
        <Route path="*"        element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}
