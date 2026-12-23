import { useEffect, useState } from 'react'
import { Printer } from 'lucide-react'
import { api } from '../../lib/api'
import { formatMoney, PAYMENT_STATUS_META } from '../../lib/format'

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
  const [statements, setStatements] = useState<Statement[]>([])
  const [range, setRange] = useState<'ALL' | 'MONTH'>('ALL')
  const [error, setError] = useState('')

  useEffect(() => {
    const query = range === 'ALL' ? '?month=ALL' : ''
    api<Statement[]>(`/reports/owner-statements${query}`)
      .then(setStatements)
      .catch((err) => setError(err instanceof Error ? err.message : 'تعذر تحميل التقارير'))
  }, [range])

  return (
    <>
      <div className="page-head no-print">
        <div>
          <h1>كشوف حساب الملاك</h1>
          <p>حساب تلقائي: إجمالي المحصّل − عمولة المكتب − مصروفات الصيانة = صافي مستحق المالك.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button className={`tab ${range === 'ALL' ? 'active' : ''}`} onClick={() => setRange('ALL')}>إجمالي الفترة</button>
          <button className={`tab ${range === 'MONTH' ? 'active' : ''}`} onClick={() => setRange('MONTH')}>الشهر الحالي</button>
          <button className="btn btn-primary btn-sm" onClick={() => window.print()}>
            <Printer size={16} />
            <span>طباعة / PDF</span>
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
                  {st.propertyCount} عمارات · {st.rentedCount}/{st.unitCount} وحدات مؤجرة · عمولة المكتب {st.commissionRate}%
                </div>
              </div>
              <div style={{ textAlign: 'left' }}>
                <small style={{ color: 'var(--text-muted)', display: 'block' }}>صافي مستحق المالك</small>
                <strong style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>{formatMoney(st.netPayout)}</strong>
              </div>
            </div>

            <div className="grid-4" style={{ marginBottom: '1rem' }}>
              <div className="preview-kpi">
                <small>إجمالي المحصّل</small>
                <strong style={{ color: 'var(--success)' }}>{formatMoney(st.totalCollected)}</strong>
              </div>
              <div className="preview-kpi">
                <small>عمولة المكتب ({st.commissionRate}%)</small>
                <strong style={{ color: 'var(--info)' }}>- {formatMoney(st.commissionAmount)}</strong>
              </div>
              <div className="preview-kpi">
                <small>صيانة محمّلة على المالك</small>
                <strong style={{ color: 'var(--accent)' }}>- {formatMoney(st.maintenanceCost)}</strong>
              </div>
              <div className="preview-kpi">
                <small>متأخرات غير محصّلة</small>
                <strong style={{ color: 'var(--danger)' }}>{formatMoney(st.totalOverdue)}</strong>
              </div>
            </div>

            <div className="table-wrap">
              <table className="data">
                <thead>
                  <tr>
                    <th>العقار</th>
                    <th>الوحدة</th>
                    <th>المستأجر</th>
                    <th>الشهر</th>
                    <th>المبلغ</th>
                    <th>الحالة</th>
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
                        <td><strong>{formatMoney(line.amount)}</strong></td>
                        <td><span className={`badge ${meta.badge}`}>{meta.label}</span></td>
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
