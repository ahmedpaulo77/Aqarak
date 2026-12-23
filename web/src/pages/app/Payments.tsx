import { FormEvent, useEffect, useState } from 'react'
import { MessageCircle, Printer, CheckCircle2, UploadCloud, X } from 'lucide-react'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { useLang } from '../../context/LangContext'
import {
  buildWhatsAppLink,
  formatDate,
  formatMoney,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_META,
} from '../../lib/format'

const PAY_STATUS_EN: Record<string, string> = {
  PAID: 'Paid', PENDING: 'Due', OVERDUE: 'Overdue', UNDER_REVIEW: 'Pending Review',
}
const PAY_METHOD_EN: Record<string, string> = {
  CASH: 'Cash', BANK_TRANSFER: 'Bank Transfer', INSTAPAY: 'InstaPay', CARD: 'Card',
}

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
  const { tr, isEn } = useLang()
  const [payments, setPayments] = useState<Payment[]>([])
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [activePay, setActivePay] = useState<Payment | null>(null)
  const [receiptModal, setReceiptModal] = useState<Payment | null>(null)
  const [method, setMethod] = useState('INSTAPAY')
  const [reference, setReference] = useState('')
  const [error, setError] = useState('')

  const money = (v: number) => (isEn ? `${Math.round(v || 0).toLocaleString('en-US')} EGP` : formatMoney(v))

  const load = async (filter = statusFilter) => {
    try {
      const data = await api<Payment[]>(`/payments?status=${filter}`)
      setPayments(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : tr('تعذر تحميل الدفعات', 'Failed to load payments'))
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
      setError(err instanceof Error ? err.message : tr('تعذر تحديث الدفعة', 'Failed to update payment'))
    }
  }

  const tabs = [
    { key: 'ALL', label: tr('الكل', 'All') },
    { key: 'OVERDUE', label: tr('متأخر', 'Overdue') },
    { key: 'UNDER_REVIEW', label: tr('قيد المراجعة', 'Pending Review') },
    { key: 'PENDING', label: tr('مستحق', 'Due') },
    { key: 'PAID', label: tr('مدفوع', 'Paid') },
  ]

  return (
    <>
      <div className="page-head">
        <div>
          <h1>{tr('التحصيل والإيجارات', 'Rent Collection & Payments')}</h1>
          <p>{tr('متابعة الأقساط الشهرية، مراجعة إيصالات التحويل، تذكير واتساب وطباعة إيصالات القبض.', 'Track monthly installments, approve transfer receipts, send WhatsApp reminders, and print PDF receipts.')}</p>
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
                <th>{tr('الشهر', 'Period')}</th>
                <th>{tr('الوحدة', 'Unit')}</th>
                <th>{tr('المستأجر', 'Tenant')}</th>
                <th>{tr('تاريخ الاستحقاق', 'Due Date')}</th>
                <th>{tr('المبلغ', 'Amount')}</th>
                <th>{tr('الحالة', 'Status')}</th>
                <th>{tr('الإجراءات', 'Actions')}</th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr><td colSpan={7} className="empty-state">{tr('لا توجد دفعات ضمن هذا الفلتر.', 'No payments match this filter.')}</td></tr>
              ) : (
                payments.map((p) => {
                  const meta = PAYMENT_STATUS_META[p.status] || { label: p.status, badge: 'badge-muted' }
                  return (
                    <tr key={p.id}>
                      <td><strong>{p.periodLabel}</strong></td>
                      <td>{p.contract.unit.unitNumber} · <span style={{ color: 'var(--text-muted)' }}>{p.contract.unit.property.name}</span></td>
                      <td>{p.contract.tenant.name}</td>
                      <td>{formatDate(p.dueDate)}</td>
                      <td><strong>{money(p.amount)}</strong></td>
                      <td>
                        <span className={`badge ${meta.badge}`}>{isEn ? PAY_STATUS_EN[p.status] || meta.label : meta.label}</span>
                        {p.reference && (
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2 }}>{tr('مرجع:', 'Ref:')} {p.reference}</div>
                        )}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                          {user?.role === 'ADMIN' && p.status !== 'PAID' && (
                            <button className="btn btn-primary btn-sm" onClick={() => { setActivePay(p); setReference(p.reference || '') }}>
                              <CheckCircle2 size={14} />
                              <span>{p.status === 'UNDER_REVIEW' ? tr('اعتماد', 'Approve') : tr('تسجيل دفع', 'Mark Paid')}</span>
                            </button>
                          )}
                          {user?.role === 'TENANT' && (p.status === 'PENDING' || p.status === 'OVERDUE') && (
                            <button className="btn btn-primary btn-sm" onClick={() => setActivePay(p)}>
                              <UploadCloud size={14} />
                              <span>{tr('إرسال إشعار دفع', 'Submit Receipt')}</span>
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
                              <span>WhatsApp</span>
                            </a>
                          )}
                          {p.status === 'PAID' && (
                            <button className="btn btn-outline btn-sm" onClick={() => setReceiptModal(p)}>
                              <Printer size={14} />
                              <span>{tr('إيصال', 'Receipt')}</span>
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

      {activePay && (
        <div className="modal-backdrop" onClick={() => setActivePay(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{user?.role === 'TENANT' ? tr('إرسال إشعار تحويل الإيجار', 'Submit Payment Reference') : tr('تأكيد استلام الدفعة', 'Confirm Payment Received')}</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setActivePay(null)}><X size={18} /></button>
            </div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              {tr('الوحدة', 'Unit')} <strong>{activePay.contract.unit.unitNumber}</strong> — <strong>{activePay.periodLabel}</strong> — <strong>{money(activePay.amount)}</strong>
            </p>
            <form onSubmit={handleConfirm} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="field">
                <label>{tr('طريقة الدفع', 'Payment Method')}</label>
                <select className="select" value={method} onChange={(e) => setMethod(e.target.value)}>
                  <option value="INSTAPAY">{tr('إنستاباي (InstaPay)', 'InstaPay')}</option>
                  <option value="BANK_TRANSFER">{tr('تحويل بنكي', 'Bank Transfer')}</option>
                  <option value="CASH">{tr('نقدي (كاش)', 'Cash')}</option>
                  <option value="CARD">{tr('بطاقة بنكية', 'Card')}</option>
                </select>
              </div>
              <div className="field">
                <label>{tr('رقم المرجع / العملية (اختياري)', 'Reference # (optional)')}</label>
                <input className="input" value={reference} onChange={(e) => setReference(e.target.value)} placeholder="IP-492810" />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setActivePay(null)}>{tr('إلغاء', 'Cancel')}</button>
                <button type="submit" className="btn btn-primary">
                  {user?.role === 'TENANT' ? tr('إرسال للمراجعة', 'Submit for Review') : tr('تأكيد وإصدار الإيصال', 'Confirm & Issue Receipt')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {receiptModal && (
        <div className="modal-backdrop" onClick={() => setReceiptModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head no-print">
              <h3>{tr('إيصال قبض إيجار', 'Rent Receipt')}</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setReceiptModal(null)}><X size={18} /></button>
            </div>
            <div style={{ border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px dashed var(--border)', paddingBottom: '0.75rem' }}>
                <div>
                  <h2 style={{ margin: 0, color: 'var(--primary)' }}>{tr('عقارك — إيصال استلام', 'Aqarak — Payment Receipt')}</h2>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{tr('إيصال رقم:', 'Receipt #:')} {receiptModal.receiptNumber || '—'}</div>
                </div>
                <span className="badge badge-success">{tr('مدفوع', 'Paid')}</span>
              </div>
              <div className="preview-row"><span>{tr('المستأجر', 'Tenant')}</span><strong>{receiptModal.contract.tenant.name}</strong></div>
              <div className="preview-row"><span>{tr('العقار / الوحدة', 'Property / Unit')}</span><strong>{receiptModal.contract.unit.property.name} — {receiptModal.contract.unit.unitNumber}</strong></div>
              <div className="preview-row"><span>{tr('عن شهر', 'Period')}</span><strong>{receiptModal.periodLabel}</strong></div>
              <div className="preview-row"><span>{tr('تاريخ السداد', 'Paid Date')}</span><strong>{formatDate(receiptModal.paidAt)}</strong></div>
              <div className="preview-row"><span>{tr('طريقة الدفع', 'Method')}</span><strong>{isEn ? PAY_METHOD_EN[receiptModal.method || ''] || '—' : PAYMENT_METHOD_LABELS[receiptModal.method || ''] || '—'}</strong></div>
              {receiptModal.reference && <div className="preview-row"><span>{tr('مرجع العملية', 'Reference')}</span><strong>{receiptModal.reference}</strong></div>}
              <div className="preview-row" style={{ background: 'var(--primary-soft)' }}>
                <strong>{tr('الإجمالي المستلم', 'Total Received')}</strong>
                <strong style={{ color: 'var(--primary)', fontSize: '1.15rem' }}>{money(receiptModal.amount)}</strong>
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setReceiptModal(null)}>{tr('إغلاق', 'Close')}</button>
              <button className="btn btn-primary" onClick={() => window.print()}>
                <Printer size={16} />
                <span>{tr('طباعة / حفظ PDF', 'Print / Save PDF')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
