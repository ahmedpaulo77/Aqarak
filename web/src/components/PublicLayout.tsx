import { ReactNode, useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Building2, Moon, Sun, LogIn, Menu, X, Languages } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'

export function PublicLayout({ children }: { children: ReactNode }) {
  const { theme, toggle } = useTheme()
  const { user } = useAuth()
  const { lang, toggleLang, tr } = useLang()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { to: '/', label: tr('الرئيسية', 'Home'), end: true },
    { to: '/properties', label: tr('العقارات', 'Properties') },
    { to: '/features', label: tr('المميزات', 'Features') },
    { to: '/pricing', label: tr('الباقات', 'Pricing') },
    { to: '/about', label: tr('عن عقارك', 'About') },
    { to: '/contact', label: tr('تواصل معنا', 'Contact') },
  ]

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className={`pub-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container pub-nav-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <Building2 size={21} />
            </span>
            <span>{tr('عقارك', 'Aqarak')}</span>
          </Link>

          <nav className="pub-links">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="pub-actions">
            <button
              className="btn btn-outline btn-sm"
              onClick={toggleLang}
              aria-label={tr('Switch to English', 'التبديل للعربية')}
            >
              <Languages size={15} />
              <span>{lang === 'ar' ? 'EN' : 'ع'}</span>
            </button>
            <button className="btn btn-ghost btn-sm" onClick={toggle} aria-label={tr('تبديل المظهر', 'Toggle theme')}>
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <Link to={user ? '/app' : '/login'} className="btn btn-primary btn-sm">
              <LogIn size={15} />
              <span>{user ? tr('لوحة التحكم', 'Dashboard') : tr('جرّب النظام', 'Try Demo')}</span>
            </Link>
            <button className="btn btn-outline btn-sm mobile-only" onClick={() => setDrawerOpen(true)} aria-label={tr('القائمة', 'Menu')}>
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
                <span>{tr('عقارك', 'Aqarak')}</span>
              </span>
              <button className="btn btn-ghost btn-sm" onClick={() => setDrawerOpen(false)}><X size={18} /></button>
            </div>
            {navLinks.map((link) => (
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
            <button
              className="btn btn-outline btn-sm"
              style={{ marginTop: '0.5rem' }}
              onClick={toggleLang}
            >
              <Languages size={15} />
              <span>{lang === 'ar' ? 'English (EN)' : 'العربية (AR)'}</span>
            </button>
            <Link to={user ? '/app' : '/login'} className="btn btn-primary" style={{ marginTop: 'auto' }} onClick={() => setDrawerOpen(false)}>
              {user ? tr('دخول للوحة التحكم', 'Open Dashboard') : tr('تسجيل الدخول / تجربة', 'Sign In / Demo')}
            </Link>
          </div>
        </div>
      )}

      <main className="page-enter pub-main-offset" style={{ flex: 1 }}>{children}</main>

      <footer className="pub-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link to="/" className="brand" style={{ color: '#fff', marginBottom: '0.85rem' }}>
                <span className="brand-mark"><Building2 size={20} /></span>
                <span>{tr('عقارك — Aqarak', 'Aqarak')}</span>
              </Link>
              <p style={{ fontSize: '0.9rem', color: 'rgba(248,245,239,0.68)', maxWidth: 320 }}>
                {tr(
                  'منصة عربية حديثة لإدارة الأملاك، العمارات، العقود، التحصيل الشهري، طلبات الصيانة وكشوف حساب الملاك.',
                  'A modern platform to manage buildings, units, leases, rent collection, maintenance, and owner statements.'
                )}
              </p>
            </div>
            <div>
              <h4>{tr('المنصة', 'Platform')}</h4>
              <div className="footer-links">
                <Link to="/">{tr('الرئيسية', 'Home')}</Link>
                <Link to="/properties">{tr('العقارات المدارة', 'Properties')}</Link>
                <Link to="/features">{tr('المميزات والحلول', 'Features')}</Link>
                <Link to="/pricing">{tr('الباقات والأسعار', 'Pricing')}</Link>
              </div>
            </div>
            <div>
              <h4>{tr('الشركة', 'Company')}</h4>
              <div className="footer-links">
                <Link to="/about">{tr('عن عقارك', 'About')}</Link>
                <Link to="/contact">{tr('تواصل معنا', 'Contact')}</Link>
                <Link to="/login">{tr('النسخة التجريبية', 'Live Demo')}</Link>
              </div>
            </div>
            <div>
              <h4>{tr('تواصل مباشر', 'Direct Contact')}</h4>
              <div className="footer-links">
                <span>{tr('القاهرة، مصر — عمل عن بُعد', 'Cairo, Egypt — Remote')}</span>
                <span>p638599@gmail.com</span>
                <span>+20 122 081 1060</span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {tr('عقارك — تطوير أحمد عبدالمقصود', 'Aqarak — Built by Ahmed Abdelmaqsoud')}</span>
            <span>React · TypeScript · Node.js · Prisma · PostgreSQL</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
