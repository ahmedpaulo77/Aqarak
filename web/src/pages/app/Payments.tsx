import { FormEvent, useEffect, useState } from 'react'
import { MessageCircle, Printer, CheckCircle2, UploadCloud, X } from 'lucide-react'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import {
  buildWhatsAppLink,
  formatDate,
  formatMoney,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_META,
} from '../../lib/format'

interface Payment {
  id: string
  receiptNumber?: string | null
  periodLabel: string
  dueDate: string
  amount: number
  status: string
  paidAt?: string | null
  method?: string | null
  reference?: string | null
  contract: {
    contractNumber: string
    tenant: { name: string; phone: string }
    unit: { unitNumber: string; property: { name: string; owner: { name: string } } }
  }
}

export function Payments() {
  const { user } = useAuth()
  const [payments, setPayments] = useState<Payment[]>([])
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [activePay, setActivePay] = useState<Payment | null>(null)
  const [receiptModal, setReceiptModal] = useState<Payment | null>(null)
  const [method, setMethod] = useState('INSTAPAY')
  const [reference, setReference] = useState('')
  const [error, setError] = useState('')

  const load = async (filter = statusFilter) => {
    try {
      const data = await api<Payment[]>(`/payments?status=${filter}`)
      setPayments(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تحميل الدفعات')
    }
  }

  useEffect(() => {
    void load(statusFilter)
  }, [statusFilter])

  const handleConfirm = async (e: FormEvent) => {
    e.preventDefault()
    if (!activePay) return
    setError('')
    try {
      const endpoint = user?.role === 'TENANT' ? `/payments/${activePay.id}/submit-receipt` : `/payments/${activePay.id}/mark-paid`
      await api(endpoint, {
        method: 'POST',
        body: JSON.stringify({ method, reference }),
      })
      setActivePay(null)
      setReference('')
      await load(statusFilter)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تحديث الدفعة')
    }
  }

  const tabs = [
    { key: 'ALL', label: 'الكل' },
    { key: 'OVERDUE', label: 'متأخر' },
    { key: 'UNDER_REVIEW', label: 'قيد المراجعة' },
    { key: 'PENDING', label: 'مستحق' },
    { key: 'PAID', label: 'مدفوع' },
  ]

  return (
    <>
      <div className="page-head">
        <div>
          <h1>التحصيل والإيجارات</h1>
          <p>متابعة الأقساط الشهرية، مراجعة إيصالات التحويل، تذكير واتساب وطباعة إيصالات القبض.</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="tabs">
        {tabs.map((t) => (
          <button
            key={t.key}
            className={`tab ${statusFilter === t.key ? 'active' : ''}`}
            onClick={() => setStatusFilter(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>الشهر</th>
                <th>الوحدة</th>
                <th>المستأجر</th>
                <th>تاريخ الاستحقاق</th>
                <th>المبلغ</th>
                <th>الحالة</th>
                <th>الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr><td colSpan={7} className="empty-state">لا توجد دفعات ضمن هذا الفلتر.</td></tr>
              ) : (
                payments.map((p) => {
                  const meta = PAYMENT_STATUS_META[p.status] || { label: p.status, badge: 'badge-muted' }
                  return (
                    <tr key={p.id}>
                      <td><strong>{p.periodLabel}</strong></td>
                      <td>{p.contract.unit.unitNumber} · <span style={{ color: 'var(--text-muted)' }}>{p.contract.unit.property.name}</span></td>
                      <td>{p.contract.tenant.name}</td>
                      <td>{formatDate(p.dueDate)}</td>
                      <td><strong>{formatMoney(p.amount)}</strong></td>
                      <td>
                        <span className={`badge ${meta.badge}`}>{meta.label}</span>
                        {p.reference && (
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2 }}>مرجع: {p.reference}</div>
                        )}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                          {user?.role === 'ADMIN' && p.status !== 'PAID' && (
                            <button className="btn btn-primary btn-sm" onClick={() => { setActivePay(p); setReference(p.reference || '') }}>
                              <CheckCircle2 size={14} />
                              <span>{p.status === 'UNDER_REVIEW' ? 'اعتماد' : 'تسجيل دفع'}</span>
                            </button>
                          )}
                          {user?.role === 'TENANT' && (p.status === 'PENDING' || p.status === 'OVERDUE') && (
                            <button className="btn btn-primary btn-sm" onClick={() => setActivePay(p)}>
                              <UploadCloud size={14} />
                              <span>إرسال إشعار دفع</span>
                            </button>
                          )}
                          {user?.role === 'ADMIN' && p.status === 'OVERDUE' && (
                            <a
                              href={buildWhatsAppLink(
                                p.contract.tenant.phone,
                                `مرحباً أ. ${p.contract.tenant.name}، تذكير ودي باستحقاق إيجار شهر ${p.periodLabel} للوحدة ${p.contract.unit.unitNumber} (${p.contract.unit.property.name}) بمبلغ ${formatMoney(p.amount)}. يرجى التحويل ومشاركتنا رقم العملية.`
                              )}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-whatsapp btn-sm"
                            >
                              <MessageCircle size={14} />
                              <span>واتساب</span>
                            </a>
                          )}
                          {p.status === 'PAID' && (
                            <button className="btn btn-outline btn-sm" onClick={() => setReceiptModal(p)}>
                              <Printer size={14} />
                              <span>إيصال</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mark Paid / Submit Receipt Modal */}
      {activePay && (
        <div className="modal-backdrop" onClick={() => setActivePay(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{user?.role === 'TENANT' ? 'إرسال إشعار تحويل الإيجار' : 'تأكيد استلام الدفعة'}</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setActivePay(null)}><X size={18} /></button>
            </div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              الوحدة <strong>{activePay.contract.unit.unitNumber}</strong> — شهر <strong>{activePay.periodLabel}</strong> — المبلغ <strong>{formatMoney(activePay.amount)}</strong>
            </p>
            <form onSubmit={handleConfirm} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="field">
                <label>طريقة الدفع</label>
                <select className="select" value={method} onChange={(e) => setMethod(e.target.value)}>
                  <option value="INSTAPAY">إنستاباي (InstaPay)</option>
                  <option value="BANK_TRANSFER">تحويل بنكي</option>
                  <option value="CASH">نقدي (كاش)</option>
                  <option value="CARD">بطاقة بنكية</option>
                </select>
              </div>
              <div className="field">
                <label>رقم المرجع / العملية (اختياري)</label>
                <input className="input" value={reference} onChange={(e) => setReference(e.target.value)} placeholder="مثال: IP-492810" />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setActivePay(null)}>إلغاء</button>
                <button type="submit" className="btn btn-primary">
                  {user?.role === 'TENANT' ? 'إرسال للمراجعة' : 'تأكيد وإصدار الإيصال'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Printable Receipt Modal */}
      {receiptModal && (
        <div className="modal-backdrop" onClick={() => setReceiptModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head no-print">
              <h3>إيصال قبض إيجار</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setReceiptModal(null)}><X size={18} /></button>
            </div>
            <div style={{ border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px dashed var(--border)', paddingBottom: '0.75rem' }}>
                <div>
                  <h2 style={{ margin: 0, color: 'var(--primary)' }}>عقارك — إيصال استلام</h2>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>إيصال رقم: {receiptModal.receiptNumber || '—'}</div>
                </div>
                <span className="badge badge-success">مدفوع</span>
              </div>
              <div className="preview-row"><span>المستأجر</span><strong>{receiptModal.contract.tenant.name}</strong></div>
              <div className="preview-row"><span>العقار / الوحدة</span><strong>{receiptModal.contract.unit.property.name} — {receiptModal.contract.unit.unitNumber}</strong></div>
              <div className="preview-row"><span>عن شهر</span><strong>{receiptModal.periodLabel}</strong></div>
              <div className="preview-row"><span>تاريخ السداد</span><strong>{formatDate(receiptModal.paidAt)}</strong></div>
              <div className="preview-row"><span>طريقة الدفع</span><strong>{PAYMENT_METHOD_LABELS[receiptModal.method || ''] || '—'}</strong></div>
              {receiptModal.reference && <div className="preview-row"><span>مرجع العملية</span><strong>{receiptModal.reference}</strong></div>}
              <div className="preview-row" style={{ background: 'var(--primary-soft)' }}>
                <strong>الإجمالي المستلم</strong>
                <strong style={{ color: 'var(--primary)', fontSize: '1.15rem' }}>{formatMoney(receiptModal.amount)}</strong>
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setReceiptModal(null)}>إغلاق</button>
              <button className="btn btn-primary" onClick={() => window.print()}>
                <Printer size={16} />
                <span>طباعة / حفظ PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
