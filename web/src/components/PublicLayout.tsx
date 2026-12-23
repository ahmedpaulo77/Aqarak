import { ReactNode, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Building2, Moon, Sun, LogIn, Menu, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

const NAV_LINKS = [
  { to: '/', label: 'الرئيسية', end: true },
  { to: '/properties', label: 'العقارات' },
  { to: '/features', label: 'المميزات' },
  { to: '/pricing', label: 'الباقات' },
  { to: '/about', label: 'عن عقارك' },
  { to: '/contact', label: 'تواصل معنا' },
]

export function PublicLayout({ children }: { children: ReactNode }) {
  const { theme, toggle } = useTheme()
  const { user } = useAuth()
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="pub-nav">
        <div className="container pub-nav-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <Building2 size={21} />
            </span>
            <span>عقارك</span>
          </Link>

          <nav className="pub-links">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="pub-actions">
            <button className="btn btn-ghost btn-sm" onClick={toggle} aria-label="تبديل المظهر">
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <Link to={user ? '/app' : '/login'} className="btn btn-primary btn-sm">
              <LogIn size={15} />
              <span>{user ? 'لوحة التحكم' : 'جرّب النظام'}</span>
            </Link>
            <button className="btn btn-outline btn-sm mobile-only" onClick={() => setDrawerOpen(true)} aria-label="القائمة">
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="mobile-drawer" onClick={() => setDrawerOpen(false)}>
          <div className="mobile-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="brand">
                <span className="brand-mark"><Building2 size={18} /></span>
                <span>عقارك</span>
              </span>
              <button className="btn btn-ghost btn-sm" onClick={() => setDrawerOpen(false)}><X size={18} /></button>
            </div>
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}
                onClick={() => setDrawerOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <Link to={user ? '/app' : '/login'} className="btn btn-primary" style={{ marginTop: 'auto' }} onClick={() => setDrawerOpen(false)}>
              {user ? 'دخول للوحة التحكم' : 'تسجيل الدخول / تجربة'}
            </Link>
          </div>
        </div>
      )}

      <main className="page-enter" style={{ flex: 1 }}>{children}</main>

      <footer className="pub-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link to="/" className="brand" style={{ color: '#fff', marginBottom: '0.85rem' }}>
                <span className="brand-mark"><Building2 size={20} /></span>
                <span>عقارك — Aqarak</span>
              </Link>
              <p style={{ fontSize: '0.9rem', color: 'rgba(248,245,239,0.68)', maxWidth: 320 }}>
                منصة عربية حديثة لإدارة الأملاك، العمارات، العقود، التحصيل الشهري، طلبات الصيانة وكشوف حساب الملاك.
              </p>
            </div>
            <div>
              <h4>المنصة</h4>
              <div className="footer-links">
                <Link to="/">الرئيسية</Link>
                <Link to="/properties">العقارات المدارة</Link>
                <Link to="/features">المميزات والحلول</Link>
                <Link to="/pricing">الباقات والأسعار</Link>
              </div>
            </div>
            <div>
              <h4>الشركة</h4>
              <div className="footer-links">
                <Link to="/about">عن عقارك</Link>
                <Link to="/contact">تواصل معنا</Link>
                <Link to="/login">النسخة التجريبية</Link>
              </div>
            </div>
            <div>
              <h4>تواصل مباشر</h4>
              <div className="footer-links">
                <span>القاهرة، مصر — عمل عن بُعد</span>
                <span>p638599@gmail.com</span>
                <span>+20 122 081 1060</span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} عقارك — تطوير أحمد عبدالمقصود</span>
            <span>React · TypeScript · Node.js · Prisma · JWT</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
