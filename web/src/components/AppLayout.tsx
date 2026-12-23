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
  Languages,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useLang } from '../context/LangContext'

const ROLE_EN: Record<string, string> = {
  ADMIN: 'Office Admin',
  OWNER: 'Property Owner',
  TENANT: 'Tenant',
}

const ROLE_AR: Record<string, string> = {
  ADMIN: 'مدير المكتب',
  OWNER: 'مالك عقار',
  TENANT: 'مستأجر',
}

export function AppLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth()
  const { theme, toggle } = useTheme()
  const { lang, toggleLang, tr } = useLang()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!user) return null

  const navItems = [
    { to: '/app', label: tr('لوحة التحكم', 'Dashboard'), icon: LayoutDashboard, end: true, roles: ['ADMIN', 'OWNER', 'TENANT'] },
    { to: '/app/properties', label: tr('العمارات والوحدات', 'Properties & Units'), icon: Building2, roles: ['ADMIN', 'OWNER'] },
    { to: '/app/people', label: tr('الملاك والمستأجرين', 'Owners & Tenants'), icon: Users, roles: ['ADMIN'] },
    { to: '/app/contracts', label: tr('العقود', 'Contracts'), icon: FileText, roles: ['ADMIN', 'OWNER', 'TENANT'] },
    { to: '/app/payments', label: tr('التحصيل والإيجارات', 'Payments'), icon: Wallet, roles: ['ADMIN', 'OWNER', 'TENANT'] },
    { to: '/app/maintenance', label: tr('طلبات الصيانة', 'Maintenance'), icon: Wrench, roles: ['ADMIN', 'OWNER', 'TENANT'] },
    { to: '/app/reports', label: tr('كشوف حساب الملاك', 'Owner Statements'), icon: BarChart3, roles: ['ADMIN', 'OWNER'] },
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
            <span>{tr('عقارك', 'Aqarak')}</span>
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
            <span>{tr('العودة للموقع العام', 'Back to Website')}</span>
          </Link>
          <button className="btn btn-danger btn-sm" style={{ width: '100%', justifyContent: 'center' }} onClick={handleLogout}>
            <LogOut size={16} />
            <span>{tr('تسجيل الخروج', 'Sign Out')}</span>
          </button>
        </div>
      </aside>

      <div className="app-main">
        <div className="demo-banner no-print">
          <span>
            {tr(
              'نسخة تجريبية (Demo) — جميع العقارات والأرقام بيانات وهمية، وعمليات الحذف معطّلة لحماية البيانات.',
              'Demo mode — sample data only; destructive delete actions are disabled.'
            )}
          </span>
          <span className="badge badge-warning">{lang === 'ar' ? ROLE_AR[user.role] : ROLE_EN[user.role]}</span>
        </div>

        <header className="topbar no-print">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button className="btn btn-outline btn-sm mobile-only" onClick={() => setSidebarOpen(true)}>
              <Menu size={18} />
            </button>
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.98rem' }}>{tr('أهلاً،', 'Welcome,')} {user.name}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{user.email}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button className="btn btn-outline btn-sm" onClick={toggleLang} aria-label={tr('Switch to English', 'التبديل للعربية')}>
              <Languages size={15} />
              <span>{lang === 'ar' ? 'EN' : 'ع'}</span>
            </button>
            <button className="btn btn-outline btn-sm" onClick={toggle} aria-label={tr('تبديل المظهر', 'Toggle theme')}>
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              <span>{theme === 'light' ? tr('داكن', 'Dark') : tr('فاتح', 'Light')}</span>
            </button>
          </div>
        </header>

        <main className="app-content">{children}</main>
      </div>
    </div>
  )
}
