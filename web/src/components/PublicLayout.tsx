import { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Building2, Moon, Sun, LogIn } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

export function PublicLayout({ children }: { children: ReactNode }) {
  const { theme, toggle } = useTheme()
  const { user } = useAuth()

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="pub-nav">
        <div className="container pub-nav-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <Building2 size={22} />
            </span>
            <span>عقارك</span>
          </Link>

          <nav className="pub-links">
            <NavLink to="/" end>الرئيسية</NavLink>
            <NavLink to="/about">عن النظام</NavLink>
            <NavLink to="/contact">تواصل معنا</NavLink>
          </nav>

          <div className="pub-actions">
            <button className="btn btn-ghost btn-sm" onClick={toggle} aria-label="تبديل المظهر">
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <Link to={user ? '/app' : '/login'} className="btn btn-primary btn-sm">
              <LogIn size={16} />
              <span>{user ? 'دخول للوحة التحكم' : 'تسجيل الدخول / تجربة'}</span>
            </Link>
          </div>
        </div>
      </header>

      <main style={{ flex: 1 }}>{children}</main>

      <footer className="pub-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link to="/" className="brand" style={{ marginBottom: '0.75rem' }}>
                <span className="brand-mark">
                  <Building2 size={20} />
                </span>
                <span>عقارك — Aqarak</span>
              </Link>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', maxWidth: 340 }}>
                منصة عربية متكاملة لإدارة الأملاك، الوحدات السكنية والتجارية، العقود، تحصيل الإيجارات، الصيانة وكشوف حساب الملاك.
              </p>
            </div>
            <div>
              <h4 style={{ marginBottom: '0.75rem', fontWeight: 800 }}>روابط سريعة</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                <Link to="/">الرئيسية</Link>
                <Link to="/about">عن النظام</Link>
                <Link to="/contact">اطلب نسختك</Link>
                <Link to="/login">تجربة النظام (Demo)</Link>
              </div>
            </div>
            <div>
              <h4 style={{ marginBottom: '0.75rem', fontWeight: 800 }}>للتواصل والاستفسارات</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                <span>القاهرة، مصر — متاح للعمل عن بُعد</span>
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
