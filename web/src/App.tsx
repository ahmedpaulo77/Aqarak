import { ReactNode } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { LangProvider, useLang } from './context/LangContext'
import { ScrollToTop } from './components/Motion'
import { AppLayout } from './components/AppLayout'
import { Home } from './pages/public/Home'
import { PropertiesShowcase } from './pages/public/PropertiesShowcase'
import { Features } from './pages/public/Features'
import { Pricing } from './pages/public/Pricing'
import { About } from './pages/public/About'
import { Contact } from './pages/public/Contact'
import { Login } from './pages/public/Login'
import { Dashboard } from './pages/app/Dashboard'
import { Properties } from './pages/app/Properties'
import { People } from './pages/app/People'
import { Contracts } from './pages/app/Contracts'
import { Payments } from './pages/app/Payments'
import { Maintenance } from './pages/app/Maintenance'
import { Reports } from './pages/app/Reports'

function Protected({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const { tr } = useLang()
  if (loading) {
    return <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>{tr('جاري التحقق من الجلسة...', 'Checking session...')}</div>
  }
  if (!user) return <Navigate to="/login" replace />
  return <AppLayout>{children}</AppLayout>
}

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <AuthProvider>
          <HashRouter>
            <ScrollToTop />
            <Routes>
              {/* 6 Public Pages */}
              <Route path="/" element={<Home />} />
              <Route path="/properties" element={<PropertiesShowcase />} />
              <Route path="/features" element={<Features />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />

              {/* Protected Dashboard */}
              <Route path="/app" element={<Protected><Dashboard /></Protected>} />
              <Route path="/app/properties" element={<Protected><Properties /></Protected>} />
              <Route path="/app/people" element={<Protected><People /></Protected>} />
              <Route path="/app/contracts" element={<Protected><Contracts /></Protected>} />
              <Route path="/app/payments" element={<Protected><Payments /></Protected>} />
              <Route path="/app/maintenance" element={<Protected><Maintenance /></Protected>} />
              <Route path="/app/reports" element={<Protected><Reports /></Protected>} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </HashRouter>
        </AuthProvider>
      </LangProvider>
    </ThemeProvider>
  )
}
