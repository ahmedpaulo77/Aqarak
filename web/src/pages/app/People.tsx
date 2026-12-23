import { FormEvent, useEffect, useState } from 'react'
import { Plus, X, Phone } from 'lucide-react'
import { api } from '../../lib/api'

interface OwnerRow {
  id: string
  name: string
  phone: string
  email?: string
  commissionRate: number
  properties: { id: string; units: { id: string }[] }[]
}

interface TenantRow {
  id: string
  name: string
  phone: string
  email?: string
  contracts: {
    id: string
    unit: { unitNumber: string; property: { name: string } }
    payments: { id: string }[]
  }[]
}

export function People() {
  const [tab, setTab] = useState<'owners' | 'tenants'>('owners')
  const [owners, setOwners] = useState<OwnerRow[]>([])
  const [tenants, setTenants] = useState<TenantRow[]>([])
  const [showModal, setShowModal] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({ name: '', phone: '', email: '', nationalId: '', commissionRate: '10' })

  const load = async () => {
    try {
      const [o, t] = await Promise.all([
        api<OwnerRow[]>('/people/owners'),
        api<TenantRow[]>('/people/tenants'),
      ])
      setOwners(o)
      setTenants(t)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تحميل البيانات')
    }
  }

  useEffect(() => {
    void load()
  }, [])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      if (tab === 'owners') {
        await api('/people/owners', {
          method: 'POST',
          body: JSON.stringify({ ...form, commissionRate: Number(form.commissionRate) }),
        })
      } else {
        await api('/people/tenants', {
          method: 'POST',
          body: JSON.stringify({ name: form.name, phone: form.phone, email: form.email, nationalId: form.nationalId }),
        })
      }
      setShowModal(false)
      setForm({ name: '', phone: '', email: '', nationalId: '', commissionRate: '10' })
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر الحفظ')
    }
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>الملاك والمستأجرين</h1>
          <p>إدارة بيانات ملاك العقارات ونسب العمولة وبيانات المستأجرين.</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>
          <Plus size={16} />
          <span>{tab === 'owners' ? 'إضافة مالك' : 'إضافة مستأجر'}</span>
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="tabs">
        <button className={`tab ${tab === 'owners' ? 'active' : ''}`} onClick={() => setTab('owners')}>
          الملاك ({owners.length})
        </button>
        <button className={`tab ${tab === 'tenants' ? 'active' : ''}`} onClick={() => setTab('tenants')}>
          المستأجرين ({tenants.length})
        </button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          {tab === 'owners' ? (
            <table className="data">
              <thead>
                <tr>
                  <th>الاسم</th>
                  <th>الهاتف</th>
                  <th>البريد الإلكتروني</th>
                  <th>عدد العمارات</th>
                  <th>إجمالي الوحدات</th>
                  <th>عمولة الإدارة</th>
                </tr>
              </thead>
              <tbody>
                {owners.map((o) => (
                  <tr key={o.id}>
                    <td><strong>{o.name}</strong></td>
                    <td><span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}><Phone size={13} />{o.phone}</span></td>
                    <td>{o.email || '—'}</td>
                    <td>{o.properties.length}</td>
                    <td>{o.properties.reduce((s, p) => s + p.units.length, 0)}</td>
                    <td><span className="badge badge-info">{o.commissionRate}%</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="data">
              <thead>
                <tr>
                  <th>الاسم</th>
                  <th>الهاتف</th>
                  <th>الوحدة الحالية</th>
                  <th>حالة السداد</th>
                </tr>
              </thead>
              <tbody>
                {tenants.map((t) => {
                  const activeContract = t.contracts[0]
                  const overdueCount = activeContract?.payments?.length || 0
                  return (
                    <tr key={t.id}>
                      <td><strong>{t.name}</strong></td>
                      <td>{t.phone}</td>
                      <td>{activeContract ? `${activeContract.unit.unitNumber} · ${activeContract.unit.property.name}` : 'بدون عقد'}</td>
                      <td>
                        {overdueCount > 0 ? (
                          <span className="badge badge-danger">{overdueCount} دفعات متأخرة</span>
                        ) : (
                          <span className="badge badge-success">منتظم</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{tab === 'owners' ? 'إضافة مالك جديد' : 'إضافة مستأجر جديد'}</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="field">
                <label>الاسم الكامل</label>
                <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-grid">
                <div className="field">
                  <label>رقم الهاتف</label>
                  <input className="input" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="field">
                  <label>البريد الإلكتروني (اختياري)</label>
                  <input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
              </div>
              <div className="form-grid">
                <div className="field">
                  <label>الرقم القومي / السجل</label>
                  <input className="input" value={form.nationalId} onChange={(e) => setForm({ ...form, nationalId: e.target.value })} />
                </div>
                {tab === 'owners' && (
                  <div className="field">
                    <label>نسبة عمولة المكتب (%)</label>
                    <input className="input" type="number" min={0} max={50} step="0.5" value={form.commissionRate} onChange={(e) => setForm({ ...form, commissionRate: e.target.value })} />
                  </div>
                )}
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>إلغاء</button>
                <button type="submit" className="btn btn-primary">حفظ</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
