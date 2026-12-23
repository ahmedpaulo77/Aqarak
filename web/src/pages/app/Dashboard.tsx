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
import { useLang } from '../../context/LangContext'
import { buildWhatsAppLink, formatDate, formatMoney, MAINT_STATUS_META } from '../../lib/format'

const MAINT_EN: Record<string, string> = { OPEN: 'Open', IN_PROGRESS: 'In Progress', RESOLVED: 'Resolved' }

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
  const { tr, isEn } = useLang()
  const [data, setData] = useState<DashboardData | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api<DashboardData>('/dashboard/summary')
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : tr('تعذر تحميل البيانات', 'Failed to load dashboard')))
  }, [])

  if (error) return <div className="alert alert-error">{error}</div>
  if (!data) return <div className="card empty-state">{tr('جاري تحميل لوحة التحكم...', 'Loading dashboard...')}</div>

  const { stats } = data
  const money = (v: number) => isEn ? `${Math.round(v || 0).toLocaleString('en-US')} EGP` : formatMoney(v)

  return (
    <>
      <div className="page-head">
        <div>
          <h1>{tr('لوحة التحكم', 'Dashboard')}</h1>
          <p>
            {user?.role === 'ADMIN'
              ? tr('نظرة شاملة على العقارات، الإشغال، التحصيل، المتأخرات وطلبات الصيانة.', 'Full overview of properties, occupancy, collections, overdue rent, and maintenance.')
              : user?.role === 'OWNER'
                ? tr('ملخص عماراتك ووحداتك المؤجرة وصافي التحصيل.', 'Summary of your buildings, occupied units, and net collections.')
                : tr('ملخص عقد الإيجار والدفعات وطلبات الصيانة الخاصة بك.', 'Summary of your active lease, payments, and maintenance requests.')}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {user?.role === 'ADMIN' && (
            <Link to="/app/contracts" className="btn btn-primary btn-sm">{tr('+ إنشاء عقد جديد', '+ New Lease')}</Link>
          )}
          <Link to="/app/payments" className="btn btn-outline btn-sm">{tr('متابعة الدفعات', 'View Payments')}</Link>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid-4">
        <div className="card kpi-card">
          <div>
            <small>{tr('المحصّل هذا الشهر', 'Collected This Month')}</small>
            <strong style={{ color: 'var(--success)' }}>{money(stats.collectedThisMonth)}</strong>
            <span className="sub">{tr(`من أصل ${money(stats.expectedThisMonth)}`, `of ${money(stats.expectedThisMonth)}`)}</span>
          </div>
          <div className="kpi-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
            <Wallet size={20} />
          </div>
        </div>

        <div className="card kpi-card">
          <div>
            <small>{tr('إجمالي المتأخرات', 'Total Overdue')}</small>
            <strong style={{ color: 'var(--danger)' }}>{money(stats.overdueAmount)}</strong>
            <span className="sub">{stats.overdueCount} {tr('دفعات متأخرة', 'overdue payments')}</span>
          </div>
          <div className="kpi-icon" style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}>
            <AlertTriangle size={20} />
          </div>
        </div>

        <div className="card kpi-card">
          <div>
            <small>{user?.role === 'TENANT' ? tr('العقود النشطة', 'Active Leases') : tr('نسبة الإشغال', 'Occupancy Rate')}</small>
            <strong>{user?.role === 'TENANT' ? stats.activeContracts : `${stats.occupancyRate}%`}</strong>
            <span className="sub">{stats.rentedUnits} {tr('مؤجرة من', 'rented of')} {stats.totalUnits} {tr('وحدات', 'units')}</span>
          </div>
          <div className="kpi-icon" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>
            <Building2 size={20} />
          </div>
        </div>

        <div className="card kpi-card">
          <div>
            <small>{tr('طلبات صيانة مفتوحة', 'Open Maintenance')}</small>
            <strong style={{ color: 'var(--primary)' }}>{stats.openMaintenanceCount}</strong>
            <span className="sub">
              {stats.underReviewCount > 0
                ? tr(`${stats.underReviewCount} إيصال بانتظار المراجعة`, `${stats.underReviewCount} receipt pending review`)
                : tr('لا توجد إيصالات معلقة', 'No pending receipts')}
            </span>
          </div>
          <div className="kpi-icon" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>
            <Wrench size={20} />
          </div>
        </div>
      </div>

      {/* Chart + Alerts */}
      <div className="grid-2" style={{ gridTemplateColumns: '1.35fr 0.65fr', alignItems: 'start' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3>{tr('التحصيل الشهري (آخر 6 أشهر)', 'Monthly Collections (Last 6 Months)')}</h3>
            <span className="badge badge-muted">{tr('بالجنيه المصري', 'EGP')}</span>
          </div>
          <div style={{ width: '100%', height: 270, direction: 'ltr' }}>
            <ResponsiveContainer>
              <BarChart data={data.monthlyChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} />
                <YAxis stroke="var(--text-muted)" fontSize={12} />
                <Tooltip
                  formatter={(value: number) => money(value)}
                  contentStyle={{
                    background: 'var(--surface)',
                    borderColor: 'var(--border)',
                    borderRadius: 10,
                  }}
                />
                <Legend />
                <Bar dataKey="collected" name={tr('المحصّل', 'Collected')} fill="#b85c38" radius={[6, 6, 0, 0]} />
                <Bar dataKey="overdue" name={tr('المتأخر', 'Overdue')} fill="#be123c" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.9rem' }}>
            <CalendarClock size={18} color="var(--primary)" />
            <h3 style={{ margin: 0 }}>{tr('عقود تنتهي قريباً', 'Expiring Leases')}</h3>
          </div>
          {data.expiringContracts.length === 0 ? (
            <div className="empty-state" style={{ padding: '1.25rem 0' }}>{tr('لا توجد عقود قريبة من الانتهاء.', 'No leases expiring soon.')}</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {data.expiringContracts.map((c) => (
                <div key={c.id} style={{ background: 'var(--surface-2)', borderRadius: 10, padding: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                    <strong>{tr('وحدة', 'Unit')} {c.unitNumber}</strong>
                    <span className="badge badge-warning">{tr(`باقي ${c.daysLeft} يوم`, `${c.daysLeft}d left`)}</span>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    {c.tenantName} · {tr('ينتهي', 'Ends')} {formatDate(c.endDate)}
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
                      <span>{tr('تذكير تجديد', 'Renewal reminder')}</span>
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
            <h3 style={{ margin: 0 }}>{tr('أحدث طلبات الصيانة المفتوحة', 'Recent Open Maintenance')}</h3>
            <Link to="/app/maintenance" className="btn btn-ghost btn-sm">{tr('عرض الكل', 'View All')}</Link>
          </div>
          {data.recentMaintenance.length === 0 ? (
            <div className="empty-state" style={{ padding: '1rem 0' }}>{tr('كل طلبات الصيانة مغلقة.', 'All tickets are resolved.')}</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {data.recentMaintenance.map((m) => (
                <div key={m.id} className="preview-row">
                  <div>
                    <div style={{ fontWeight: 700 }}>{m.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {tr('وحدة', 'Unit')} {m.unit.unitNumber} · {m.unit.property.name}
                    </div>
                  </div>
                  <span className={`badge ${MAINT_STATUS_META[m.status]?.badge || 'badge-muted'}`}>
                    {isEn ? MAINT_EN[m.status] || m.status : MAINT_STATUS_META[m.status]?.label || m.status}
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
              <h3 style={{ margin: 0 }}>{tr('سجل النشاط الأخير', 'Recent Activity Log')}</h3>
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
