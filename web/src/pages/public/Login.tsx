import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Building2, UserCheck, LogIn } from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'
import { useAuth } from '../../context/AuthContext'
import { useLang } from '../../context/LangContext'
import { assetUrl } from '../../lib/publicData'

export function Login() {
  const { login } = useAuth()
  const { tr, isEn } = useLang()
  const navigate = useNavigate()
  const [email, setEmail] = useState('admin@aqarak.demo')
  const [password, setPassword] = useState('demo1234')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const demoAccounts = [
    {
      label: tr('مدير المكتب (Admin)', 'Office Admin'),
      desc: tr('تحكم كامل في العقارات، العقود، التحصيل، الصيانة والتقارير.', 'Full control over properties, leases, payments, maintenance, and reports.'),
      email: 'admin@aqarak.demo',
      icon: Shield,
      badge: 'badge-info',
    },
    {
      label: tr('مالك عقار (Owner)', 'Property Owner'),
      desc: tr('يشاهد عماراته فقط، التحصيل، المتأخرات وكشف حسابه.', 'Views only their own buildings, collections, overdue items, and payout statement.'),
      email: 'owner@aqarak.demo',
      icon: Building2,
      badge: 'badge-success',
    },
    {
      label: tr('مستأجر (Tenant)', 'Tenant'),
      desc: tr('يشاهد عقده، يرفع إشعار تحويل الإيجار ويفتح طلب صيانة.', 'Views active lease, submits payment references, and opens maintenance tickets.'),
      email: 'tenant@aqarak.demo',
      icon: UserCheck,
      badge: 'badge-warning',
    },
  ]

  const submitLogin = async (targetEmail: string, targetPass: string) => {
    setError('')
    setLoading(true)
    try {
      await login(targetEmail, targetPass)
      navigate('/app')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : tr('تعذر الاتصال بالخادم — تأكد من تشغيل الباك إند.', 'Unable to reach the server.')
      )
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    void submitLogin(email, password)
  }

  return (
    <PublicLayout>
      <div className="login-split">
        <div className="login-visual">
          <img src={assetUrl('images/hero-tower.jpg')} alt="Luxury residential tower" />
          <div className="login-visual-content">
            <span className="eyebrow">{tr('3 بوابات في نظام واحد', '3 Portals in One Platform')}</span>
            <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.6rem', lineHeight: 1.3 }}>
              {tr('اختر دورك وجرّب «عقارك» فوراً', 'Pick a role & try Aqarak live')}
            </h2>
            <p style={{ color: 'rgba(248,245,239,0.82)', fontSize: '0.96rem' }}>
              {tr('كلمة المرور الموحدة لجميع الحسابات التجريبية هي', 'Shared password for all demo accounts:')} <code>demo1234</code>
            </p>
          </div>
        </div>

        <div className="login-form-pane">
          <div style={{ width: 'min(520px, 100%)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h1 style={{ fontWeight: 900, fontSize: '1.85rem', marginBottom: '0.25rem' }}>
                {tr('تسجيل الدخول', 'Sign In')}
              </h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                {tr('ادخل بحسابك أو اضغط على أحد حسابات التجربة السريعة بالأسفل.', 'Sign in with your account or click any one-click demo role below.')}
              </p>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            <form className="card" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
              <div className="field">
                <label>{tr('البريد الإلكتروني', 'Email')}</label>
                <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="field">
                <label>{tr('كلمة المرور', 'Password')}</label>
                <input className="input" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <button className="btn btn-primary btn-lg" type="submit" disabled={loading}>
                <LogIn size={18} />
                <span>{loading ? tr('جاري الدخول...', 'Signing in...') : tr('دخول', 'Sign In')}</span>
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                {tr('دخول تجريبي سريع:', 'Quick Demo Access:')}
              </div>
              {demoAccounts.map((acc) => {
                const Icon = acc.icon
                return (
                  <button
                    key={acc.email}
                    type="button"
                    className="card card-hover"
                    disabled={loading}
                    onClick={() => submitLogin(acc.email, 'demo1234')}
                    style={{ textAlign: isEn ? 'left' : 'right', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.9rem', padding: '0.95rem 1.1rem' }}
                  >
                    <div className="feature-icon" style={{ margin: 0, width: 42, height: 42, flexShrink: 0 }}>
                      <Icon size={20} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <strong style={{ fontSize: '0.94rem' }}>{acc.label}</strong>
                        <span className={`badge ${acc.badge}`}>{tr('دخول سريع', 'Quick login')}</span>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{acc.desc}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}
