import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Building2,
  Wallet,
  AlertTriangle,
  Wrench,
  CalendarClock,
  MessageCircle,
  Activity,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { buildWhatsAppLink, formatDate, formatMoney, MAINT_STATUS_META } from '../../lib/format'

interface DashboardData {
  stats: {
    totalUnits: number
    rentedUnits: number
    availableUnits: number
    maintenanceUnits: number
    occupancyRate: number
    activeContracts: number
    collectedThisMonth: number
    expectedThisMonth: number
    overdueAmount: number
    overdueCount: number
    underReviewCount: number
    openMaintenanceCount: number
    maintenanceCostTotal: number
  }
  expiringContracts: {
    id: string
    contractNumber: string
    unitNumber: string
    propertyName: string
    tenantName: string
    tenantPhone: string
    endDate: string
    daysLeft: number
  }[]
  recentMaintenance: {
    id: string
    title: string
    status: string
    cost: number
    unit: { unitNumber: string; property: { name: string } }
  }[]
  monthlyChart: { month: string; expected: number; collected: number; overdue: number }[]
  activities: { id: string; actorName: string; entity: string; details: string; createdAt: string }[]
}

export function Dashboard() {
  const { user } = useAuth()
  const [data, setData] = useState<DashboardData | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api<DashboardData>('/dashboard/summary')
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'تعذر تحميل البيانات'))
  }, [])

  if (error) return <div className="alert alert-error">{error}</div>
  if (!data) return <div className="card empty-state">جاري تحميل لوحة التحكم...</div>

  const { stats } = data

  return (
    <>
      <div className="page-head">
        <div>
          <h1>لوحة التحكم</h1>
          <p>
            {user?.role === 'ADMIN'
              ? 'نظرة شاملة على العقارات، الإشغال، التحصيل، المتأخرات وطلبات الصيانة.'
              : user?.role === 'OWNER'
                ? 'ملخص عماراتك ووحداتك المؤجرة وصافي التحصيل.'
                : 'ملخص عقد الإيجار والدفعات وطلبات الصيانة الخاصة بك.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {user?.role === 'ADMIN' && (
            <Link to="/app/contracts" className="btn btn-primary btn-sm">+ إنشاء عقد جديد</Link>
          )}
          <Link to="/app/payments" className="btn btn-outline btn-sm">متابعة الدفعات</Link>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid-4">
        <div className="card kpi-card">
          <div>
            <small>المحصّل هذا الشهر</small>
            <strong style={{ color: 'var(--success)' }}>{formatMoney(stats.collectedThisMonth)}</strong>
            <span className="sub">من أصل {formatMoney(stats.expectedThisMonth)}</span>
          </div>
          <div className="kpi-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
            <Wallet size={20} />
          </div>
        </div>

        <div className="card kpi-card">
          <div>
            <small>إجمالي المتأخرات</small>
            <strong style={{ color: 'var(--danger)' }}>{formatMoney(stats.overdueAmount)}</strong>
            <span className="sub">{stats.overdueCount} دفعات متأخرة</span>
          </div>
          <div className="kpi-icon" style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}>
            <AlertTriangle size={20} />
          </div>
        </div>

        <div className="card kpi-card">
          <div>
            <small>{user?.role === 'TENANT' ? 'العقود النشطة' : 'نسبة الإشغال'}</small>
            <strong>{user?.role === 'TENANT' ? stats.activeContracts : `${stats.occupancyRate}%`}</strong>
            <span className="sub">{stats.rentedUnits} مؤجرة من {stats.totalUnits} وحدات</span>
          </div>
          <div className="kpi-icon" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>
            <Building2 size={20} />
          </div>
        </div>

        <div className="card kpi-card">
          <div>
            <small>طلبات صيانة مفتوحة</small>
            <strong style={{ color: 'var(--accent)' }}>{stats.openMaintenanceCount}</strong>
            <span className="sub">{stats.underReviewCount > 0 ? `${stats.underReviewCount} إيصال بانتظار المراجعة` : 'لا توجد إيصالات معلقة'}</span>
          </div>
          <div className="kpi-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
            <Wrench size={20} />
          </div>
        </div>
      </div>

      {/* Chart + Alerts */}
      <div className="grid-2" style={{ gridTemplateColumns: '1.35fr 0.65fr', alignItems: 'start' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3>التحصيل الشهري (آخر 6 أشهر)</h3>
            <span className="badge badge-muted">بالجنيه المصري</span>
          </div>
          <div style={{ width: '100%', height: 270, direction: 'ltr' }}>
            <ResponsiveContainer>
              <BarChart data={data.monthlyChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} />
                <YAxis stroke="var(--text-muted)" fontSize={12} />
                <Tooltip
                  formatter={(value: number) => formatMoney(value)}
                  contentStyle={{
                    background: 'var(--surface)',
                    borderColor: 'var(--border)',
                    borderRadius: 10,
                    direction: 'rtl',
                  }}
                />
                <Legend />
                <Bar dataKey="collected" name="المحصّل" fill="#0f766e" radius={[6, 6, 0, 0]} />
                <Bar dataKey="overdue" name="المتأخر" fill="#dc2626" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.9rem' }}>
            <CalendarClock size={18} color="var(--accent)" />
            <h3 style={{ margin: 0 }}>عقود تنتهي قريباً</h3>
          </div>
          {data.expiringContracts.length === 0 ? (
            <div className="empty-state" style={{ padding: '1.25rem 0' }}>لا توجد عقود قريبة من الانتهاء.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {data.expiringContracts.map((c) => (
                <div key={c.id} style={{ background: 'var(--surface-2)', borderRadius: 10, padding: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                    <strong>وحدة {c.unitNumber}</strong>
                    <span className="badge badge-warning">باقي {c.daysLeft} يوم</span>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    {c.tenantName} · ينتهي {formatDate(c.endDate)}
                  </div>
                  {user?.role === 'ADMIN' && (
                    <a
                      href={buildWhatsAppLink(
                        c.tenantPhone,
                        `مرحباً أ. ${c.tenantName}، نود تذكيركم بأن عقد إيجار الوحدة ${c.unitNumber} (${c.propertyName}) سينتهي بتاريخ ${formatDate(c.endDate)}. هل ترغبون في تجديد العقد؟`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-whatsapp btn-sm"
                      style={{ marginTop: '0.55rem' }}
                    >
                      <MessageCircle size={14} />
                      <span>تذكير تجديد</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid-2">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem' }}>
            <h3 style={{ margin: 0 }}>أحدث طلبات الصيانة المفتوحة</h3>
            <Link to="/app/maintenance" className="btn btn-ghost btn-sm">عرض الكل</Link>
          </div>
          {data.recentMaintenance.length === 0 ? (
            <div className="empty-state" style={{ padding: '1rem 0' }}>كل طلبات الصيانة مغلقة.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {data.recentMaintenance.map((m) => (
                <div key={m.id} className="preview-row">
                  <div>
                    <div style={{ fontWeight: 700 }}>{m.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      وحدة {m.unit.unitNumber} · {m.unit.property.name}
                    </div>
                  </div>
                  <span className={`badge ${MAINT_STATUS_META[m.status]?.badge || 'badge-muted'}`}>
                    {MAINT_STATUS_META[m.status]?.label || m.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {user?.role === 'ADMIN' && (
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.9rem' }}>
              <Activity size={18} color="var(--primary)" />
              <h3 style={{ margin: 0 }}>سجل النشاط الأخير</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {data.activities.map((a) => (
                <div key={a.id} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.55rem' }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>{a.details}</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    {a.actorName} · {formatDate(a.createdAt)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
