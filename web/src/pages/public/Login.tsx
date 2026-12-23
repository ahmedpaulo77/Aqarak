import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Building2, UserCheck, LogIn } from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'
import { useAuth } from '../../context/AuthContext'

const DEMO_ACCOUNTS = [
  {
    label: 'مدير المكتب (Admin)',
    desc: 'تحكم كامل في العقارات، العقود، التحصيل، الصيانة والتقارير.',
    email: 'admin@aqarak.demo',
    icon: Shield,
    badge: 'badge-info',
  },
  {
    label: 'مالك عقار (Owner)',
    desc: 'يشاهد عماراته فقط، التحصيل، المتأخرات وكشف حسابه.',
    email: 'owner@aqarak.demo',
    icon: Building2,
    badge: 'badge-success',
  },
  {
    label: 'مستأجر (Tenant)',
    desc: 'يشاهد عقده، يرفع إشعار تحويل الإيجار ويفتح طلب صيانة.',
    email: 'tenant@aqarak.demo',
    icon: UserCheck,
    badge: 'badge-warning',
  },
]

export function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('admin@aqarak.demo')
  const [password, setPassword] = useState('demo1234')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submitLogin = async (targetEmail: string, targetPass: string) => {
    setError('')
    setLoading(true)
    try {
      await login(targetEmail, targetPass)
      navigate('/app')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'فشل تسجيل الدخول')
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
      <section className="section">
        <div className="container" style={{ maxWidth: 960 }}>
          <div className="grid-2" style={{ alignItems: 'start', gap: '1.75rem' }}>
            <div className="card" style={{ padding: '1.75rem' }}>
              <h2 style={{ fontWeight: 900, marginBottom: '0.35rem' }}>تسجيل الدخول</h2>
              <p className="muted" style={{ marginBottom: '1.25rem' }}>ادخل بحسابك أو استخدم أحد حسابات التجربة السريعة.</p>

              {error && <div className="alert alert-error" style={{ marginBottom: '1rem' }}>{error}</div>}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="field">
                  <label>البريد الإلكتروني</label>
                  <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="field">
                  <label>كلمة المرور</label>
                  <input className="input" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button className="btn btn-primary btn-lg" type="submit" disabled={loading}>
                  <LogIn size={18} />
                  <span>{loading ? 'جاري الدخول...' : 'دخول'}</span>
                </button>
              </form>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <h3 style={{ fontWeight: 900 }}>دخول تجريبي سريع (بضغطة واحدة)</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                كلمة المرور الموحدة لجميع الحسابات التجريبية: <code>demo1234</code>
              </p>
              {DEMO_ACCOUNTS.map((acc) => {
                const Icon = acc.icon
                return (
                  <button
                    key={acc.email}
                    type="button"
                    className="card"
                    disabled={loading}
                    onClick={() => submitLogin(acc.email, 'demo1234')}
                    style={{
                      textAlign: 'right',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      transition: 'border-color 0.15s ease',
                    }}
                  >
                    <div className="feature-icon" style={{ margin: 0, flexShrink: 0 }}>
                      <Icon size={22} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <strong>{acc.label}</strong>
                        <span className={`badge ${acc.badge}`}>جرّب</span>
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{acc.desc}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
