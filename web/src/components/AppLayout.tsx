import { ReactNode, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Building2,
  LayoutDashboard,
  FileText,
  Wallet,
  Wrench,
  BarChart3,
  Users,
  LogOut,
  Moon,
  Sun,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { ROLE_LABELS } from '../lib/format'

export function AppLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth()
  const { theme, toggle } = useTheme()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!user) return null

  const navItems = [
    { to: '/app', label: 'لوحة التحكم', icon: LayoutDashboard, end: true, roles: ['ADMIN', 'OWNER', 'TENANT'] },
    { to: '/app/properties', label: 'العمارات والوحدات', icon: Building2, roles: ['ADMIN', 'OWNER'] },
    { to: '/app/people', label: 'الملاك والمستأجرين', icon: Users, roles: ['ADMIN'] },
    { to: '/app/contracts', label: 'العقود', icon: FileText, roles: ['ADMIN', 'OWNER', 'TENANT'] },
    { to: '/app/payments', label: 'التحصيل والإيجارات', icon: Wallet, roles: ['ADMIN', 'OWNER', 'TENANT'] },
    { to: '/app/maintenance', label: 'طلبات الصيانة', icon: Wrench, roles: ['ADMIN', 'OWNER', 'TENANT'] },
    { to: '/app/reports', label: 'كشوف حساب الملاك', icon: BarChart3, roles: ['ADMIN', 'OWNER'] },
  ].filter((item) => item.roles.includes(user.role))

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingInline: '0.3rem' }}>
          <Link to="/" className="brand">
            <span className="brand-mark">
              <Building2 size={20} />
            </span>
            <span>عقارك</span>
          </Link>
          <button className="btn btn-ghost btn-sm mobile-only" onClick={() => setSidebarOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="sidebar-foot">
          <Link to="/" className="side-link" style={{ fontSize: '0.88rem' }}>
            <ExternalLink size={16} />
            <span>العودة للموقع العام</span>
          </Link>
          <button className="btn btn-danger btn-sm" style={{ width: '100%', justifyContent: 'center' }} onClick={handleLogout}>
            <LogOut size={16} />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      <div className="app-main">
        <div className="demo-banner no-print">
          <span>نسخة تجريبية (Demo) — جميع العقارات والأرقام بيانات وهمية للتجربة.</span>
          <span className="badge badge-warning">{ROLE_LABELS[user.role]}</span>
        </div>

        <header className="topbar no-print">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button className="btn btn-outline btn-sm mobile-only" onClick={() => setSidebarOpen(true)}>
              <Menu size={18} />
            </button>
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.98rem' }}>أهلاً، {user.name}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{user.email}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button className="btn btn-outline btn-sm" onClick={toggle} aria-label="تبديل المظهر">
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              <span>{theme === 'light' ? 'داكن' : 'فاتح'}</span>
            </button>
          </div>
        </header>

        <main className="app-content">{children}</main>
      </div>
    </div>
  )
}
