import { useEffect, useState } from 'react'
import { Printer } from 'lucide-react'
import { api } from '../../lib/api'
import { useLang } from '../../context/LangContext'
import { formatMoney, PAYMENT_STATUS_META } from '../../lib/format'

const PAY_STATUS_EN: Record<string, string> = {
  PAID: 'Paid', PENDING: 'Due', OVERDUE: 'Overdue', UNDER_REVIEW: 'Pending Review',
}

interface Statement {
  ownerId: string
  ownerName: string
  ownerPhone: string
  commissionRate: number
  propertyCount: number
  unitCount: number
  rentedCount: number
  totalExpected: number
  totalCollected: number
  totalOverdue: number
  commissionAmount: number
  maintenanceCost: number
  netPayout: number
  lines: {
    propertyName: string
    unitNumber: string
    tenantName: string
    periodLabel: string
    amount: number
    status: string
  }[]
}

export function Reports() {
  const { tr, isEn } = useLang()
  const [statements, setStatements] = useState<Statement[]>([])
  const [range, setRange] = useState<'ALL' | 'MONTH'>('ALL')
  const [error, setError] = useState('')

  const money = (v: number) => (isEn ? `${Math.round(v || 0).toLocaleString('en-US')} EGP` : formatMoney(v))

  useEffect(() => {
    const query = range === 'ALL' ? '?month=ALL' : ''
    api<Statement[]>(`/reports/owner-statements${query}`)
      .then(setStatements)
      .catch((err) => setError(err instanceof Error ? err.message : tr('تعذر تحميل التقارير', 'Failed to load statements')))
  }, [range])

  return (
    <>
      <div className="page-head no-print">
        <div>
          <h1>{tr('كشوف حساب الملاك', 'Owner Statements')}</h1>
          <p>{tr('حساب تلقائي: إجمالي المحصّل − عمولة المكتب − مصروفات الصيانة = صافي مستحق المالك.', 'Auto-calculated: Collected − Office Commission − Owner Maintenance = Net Payout.')}</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button className={`tab ${range === 'ALL' ? 'active' : ''}`} onClick={() => setRange('ALL')}>{tr('إجمالي الفترة', 'All Time')}</button>
          <button className={`tab ${range === 'MONTH' ? 'active' : ''}`} onClick={() => setRange('MONTH')}>{tr('الشهر الحالي', 'This Month')}</button>
          <button className="btn btn-primary btn-sm" onClick={() => window.print()}>
            <Printer size={16} />
            <span>{tr('طباعة / PDF', 'Print / PDF')}</span>
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {statements.map((st) => (
          <div className="card" key={st.ownerId}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem', paddingBottom: '0.85rem', borderBottom: '1px solid var(--border)' }}>
              <div>
                <h2 style={{ margin: 0, fontWeight: 900 }}>{st.ownerName}</h2>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  {st.propertyCount} {tr('عمارات', 'buildings')} · {st.rentedCount}/{st.unitCount} {tr('وحدات مؤجرة', 'rented')} · {tr('عمولة المكتب', 'Commission')} {st.commissionRate}%
                </div>
              </div>
              <div style={{ textAlign: isEn ? 'right' : 'left' }}>
                <small style={{ color: 'var(--text-muted)', display: 'block' }}>{tr('صافي مستحق المالك', 'Net Owner Payout')}</small>
                <strong style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>{money(st.netPayout)}</strong>
              </div>
            </div>

            <div className="grid-4" style={{ marginBottom: '1rem' }}>
              <div className="preview-kpi">
                <small>{tr('إجمالي المحصّل', 'Collected')}</small>
                <strong style={{ color: 'var(--success)' }}>{money(st.totalCollected)}</strong>
              </div>
              <div className="preview-kpi">
                <small>{tr(`عمولة المكتب (${st.commissionRate}%)`, `Commission (${st.commissionRate}%)`)}</small>
                <strong style={{ color: 'var(--info)' }}>- {money(st.commissionAmount)}</strong>
              </div>
              <div className="preview-kpi">
                <small>{tr('صيانة محمّلة على المالك', 'Owner Maintenance')}</small>
                <strong style={{ color: 'var(--primary)' }}>- {money(st.maintenanceCost)}</strong>
              </div>
              <div className="preview-kpi">
                <small>{tr('متأخرات غير محصّلة', 'Overdue Unpaid')}</small>
                <strong style={{ color: 'var(--danger)' }}>{money(st.totalOverdue)}</strong>
              </div>
            </div>

            <div className="table-wrap">
              <table className="data">
                <thead>
                  <tr>
                    <th>{tr('العقار', 'Property')}</th>
                    <th>{tr('الوحدة', 'Unit')}</th>
                    <th>{tr('المستأجر', 'Tenant')}</th>
                    <th>{tr('الشهر', 'Period')}</th>
                    <th>{tr('المبلغ', 'Amount')}</th>
                    <th>{tr('الحالة', 'Status')}</th>
                  </tr>
                </thead>
                <tbody>
                  {st.lines.slice(0, 12).map((line, i) => {
                    const meta = PAYMENT_STATUS_META[line.status] || { label: line.status, badge: 'badge-muted' }
                    return (
                      <tr key={`${st.ownerId}-${i}`}>
                        <td>{line.propertyName}</td>
                        <td>{line.unitNumber}</td>
                        <td>{line.tenantName}</td>
                        <td>{line.periodLabel}</td>
                        <td><strong>{money(line.amount)}</strong></td>
                        <td><span className={`badge ${meta.badge}`}>{isEn ? PAY_STATUS_EN[line.status] || meta.label : meta.label}</span></td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
