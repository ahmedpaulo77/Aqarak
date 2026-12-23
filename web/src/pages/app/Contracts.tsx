import { FormEvent, useEffect, useState } from 'react'
import { Plus, X, FileCheck2 } from 'lucide-react'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { formatDate, formatMoney } from '../../lib/format'

interface Contract {
  id: string
  contractNumber: string
  startDate: string
  endDate: string
  monthlyRent: number
  deposit: number
  status: string
  unit: { id: string; unitNumber: string; property: { name: string } }
  tenant: { id: string; name: string; phone: string }
  payments: { id: string; status: string }[]
}

interface UnitOption {
  id: string
  unitNumber: string
  defaultRent: number
  status: string
  property: { name: string }
}

interface TenantOption {
  id: string
  name: string
}

export function Contracts() {
  const { user } = useAuth()
  const [contracts, setContracts] = useState<Contract[]>([])
  const [units, setUnits] = useState<UnitOption[]>([])
  const [tenants, setTenants] = useState<TenantOption[]>([])
  const [showModal, setShowModal] = useState(false)
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')

  const today = new Date().toISOString().slice(0, 10)
  const nextYear = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)

  const [form, setForm] = useState({
    unitId: '',
    tenantId: '',
    startDate: today,
    endDate: nextYear,
    monthlyRent: '15000',
    deposit: '30000',
    dueDay: '1',
    annualIncrease: '10',
  })

  const load = async () => {
    try {
      const c = await api<Contract[]>('/contracts')
      setContracts(c)
      if (user?.role === 'ADMIN') {
        const [u, t] = await Promise.all([
          api<UnitOption[]>('/properties/units'),
          api<TenantOption[]>('/people/tenants'),
        ])
        const avail = u.filter((item) => item.status !== 'RENTED')
        setUnits(avail)
        setTenants(t)
        if (avail[0]) {
          setForm((prev) => ({
            ...prev,
            unitId: prev.unitId || avail[0].id,
            monthlyRent: String(avail[0].defaultRent),
            deposit: String(avail[0].defaultRent * 2),
          }))
        }
        if (t[0]) {
          setForm((prev) => ({ ...prev, tenantId: prev.tenantId || t[0].id }))
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تحميل العقود')
    }
  }

  useEffect(() => {
    void load()
  }, [])

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setMsg('')
    try {
      const res = await api<{ generatedPaymentsCount: number; contractNumber: string }>('/contracts', {
        method: 'POST',
        body: JSON.stringify({
          ...form,
          monthlyRent: Number(form.monthlyRent),
          deposit: Number(form.deposit),
          dueDay: Number(form.dueDay),
          annualIncrease: Number(form.annualIncrease),
        }),
      })
      setShowModal(false)
      setMsg(`تم إنشاء العقد ${res.contractNumber} وتوليد ${res.generatedPaymentsCount} دفعة شهرية تلقائياً!`)
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر إنشاء العقد')
    }
  }

  const handleTerminate = async (id: string) => {
    try {
      await api(`/contracts/${id}/terminate`, { method: 'PATCH' })
      setMsg('تم إنهاء العقد وإعادة الوحدة لحالة شاغرة.')
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر إنهاء العقد')
    }
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>عقود الإيجار</h1>
          <p>إنشاء عقود الإيجار مع التوليد التلقائي لجدول الأقساط والدفعات الشهرية.</p>
        </div>
        {user?.role === 'ADMIN' && (
          <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>
            <Plus size={16} />
            <span>عقد جديد (توليد دفعات تلقائي)</span>
          </button>
        )}
      </div>

      {msg && <div className="alert alert-success">{msg}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>رقم العقد</th>
                <th>الوحدة</th>
                <th>المستأجر</th>
                <th>الفترة</th>
                <th>الإيجار الشهري</th>
                <th>التأمين</th>
                <th>الدفعات</th>
                <th>الحالة</th>
                {user?.role === 'ADMIN' && <th>إجراء</th>}
              </tr>
            </thead>
            <tbody>
              {contracts.map((c) => {
                const paid = c.payments.filter((p) => p.status === 'PAID').length
                return (
                  <tr key={c.id}>
                    <td><strong>{c.contractNumber}</strong></td>
                    <td>{c.unit.unitNumber} · <span style={{ color: 'var(--text-muted)' }}>{c.unit.property.name}</span></td>
                    <td>{c.tenant.name}</td>
                    <td style={{ fontSize: '0.82rem' }}>{formatDate(c.startDate)} — {formatDate(c.endDate)}</td>
                    <td><strong>{formatMoney(c.monthlyRent)}</strong></td>
                    <td>{formatMoney(c.deposit)}</td>
                    <td><span className="badge badge-muted">{paid} / {c.payments.length} مدفوع</span></td>
                    <td>
                      <span className={`badge ${c.status === 'ACTIVE' ? 'badge-success' : 'badge-muted'}`}>
                        {c.status === 'ACTIVE' ? 'نشط' : 'منتهي'}
                      </span>
                    </td>
                    {user?.role === 'ADMIN' && (
                      <td>
                        {c.status === 'ACTIVE' && (
                          <button className="btn btn-danger btn-sm" onClick={() => handleTerminate(c.id)}>
                            إنهاء
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>إنشاء عقد إيجار جديد</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            {units.length === 0 ? (
              <div className="alert alert-error">لا توجد وحدات شاغرة حالياً. أضف وحدة جديدة أولاً أو أنهِ عقداً قائماً.</div>
            ) : (
              <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div className="field">
                  <label>الوحدة الشاغرة</label>
                  <select
                    className="select"
                    value={form.unitId}
                    onChange={(e) => {
                      const u = units.find((item) => item.id === e.target.value)
                      setForm({
                        ...form,
                        unitId: e.target.value,
                        monthlyRent: u ? String(u.defaultRent) : form.monthlyRent,
                        deposit: u ? String(u.defaultRent * 2) : form.deposit,
                      })
                    }}
                  >
                    {units.map((u) => (
                      <option key={u.id} value={u.id}>{u.unitNumber} — {u.property.name} ({formatMoney(u.defaultRent)})</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>المستأجر</label>
                  <select className="select" value={form.tenantId} onChange={(e) => setForm({ ...form, tenantId: e.target.value })}>
                    {tenants.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>تاريخ البداية</label>
                    <input className="input" type="date" required value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>تاريخ النهاية</label>
                    <input className="input" type="date" required value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
                  </div>
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>الإيجار الشهري (ج.م)</label>
                    <input className="input" type="number" required value={form.monthlyRent} onChange={(e) => setForm({ ...form, monthlyRent: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>مبلغ التأمين (ج.م)</label>
                    <input className="input" type="number" required value={form.deposit} onChange={(e) => setForm({ ...form, deposit: e.target.value })} />
                  </div>
                </div>
                <div className="modal-actions">
                  <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>إلغاء</button>
                  <button type="submit" className="btn btn-primary">
                    <FileCheck2 size={16} />
                    <span>حفظ وتوليد الدفعات</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}
