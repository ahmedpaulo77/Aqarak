import { FormEvent, useEffect, useState } from 'react'
import { Plus, X, Wrench } from 'lucide-react'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { useLang } from '../../context/LangContext'
import { formatDate, formatMoney, MAINT_CATEGORY_LABELS, MAINT_STATUS_META } from '../../lib/format'

const CAT_EN: Record<string, string> = { PLUMBING: 'Plumbing', ELECTRICAL: 'Electrical', AC: 'AC', CARPENTRY: 'Carpentry', OTHER: 'Other' }
const STATUS_EN: Record<string, string> = { OPEN: 'Open', IN_PROGRESS: 'In Progress', RESOLVED: 'Resolved' }

interface MaintItem {
  id: string
  title: string
  description?: string
  category: string
  priority: string
  status: string
  cost: number
  chargedTo: string
  createdAt: string
  unit: { unitNumber: string; property: { name: string } }
  tenant?: { name: string } | null
}

interface UnitOption {
  id: string
  unitNumber: string
  property: { name: string }
}

export function Maintenance() {
  const { user } = useAuth()
  const { tr, isEn } = useLang()
  const [items, setItems] = useState<MaintItem[]>([])
  const [units, setUnits] = useState<UnitOption[]>([])
  const [showModal, setShowModal] = useState(false)
  const [error, setError] = useState('')

  const money = (v: number) => (isEn ? `${Math.round(v || 0).toLocaleString('en-US')} EGP` : formatMoney(v))

  const [form, setForm] = useState({
    unitId: '',
    title: '',
    description: '',
    category: 'PLUMBING',
    priority: 'MEDIUM',
    cost: '0',
    chargedTo: 'OWNER',
  })

  const load = async () => {
    try {
      const list = await api<MaintItem[]>('/maintenance')
      setItems(list)
      if (user?.role === 'ADMIN') {
        const u = await api<UnitOption[]>('/properties/units')
        setUnits(u)
        if (u[0]) setForm((prev) => ({ ...prev, unitId: prev.unitId || u[0].id }))
      } else if (user?.role === 'TENANT') {
        const contracts = await api<{ unit: UnitOption }[]>('/contracts')
        const myUnits = contracts.map((c) => c.unit)
        setUnits(myUnits)
        if (myUnits[0]) setForm((prev) => ({ ...prev, unitId: prev.unitId || myUnits[0].id }))
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : tr('تعذر تحميل طلبات الصيانة', 'Failed to load maintenance requests'))
    }
  }

  useEffect(() => {
    void load()
  }, [])

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      await api('/maintenance', {
        method: 'POST',
        body: JSON.stringify({ ...form, cost: Number(form.cost) }),
      })
      setShowModal(false)
      setForm({ unitId: units[0]?.id || '', title: '', description: '', category: 'PLUMBING', priority: 'MEDIUM', cost: '0', chargedTo: 'OWNER' })
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : tr('تعذر إضافة الطلب', 'Failed to create request'))
    }
  }

  const updateItem = async (id: string, patch: Partial<{ status: string; cost: number; chargedTo: string }>) => {
    try {
      await api(`/maintenance/${id}`, { method: 'PATCH', body: JSON.stringify(patch) })
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : tr('تعذر تحديث الطلب', 'Failed to update request'))
    }
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>{tr('طلبات الصيانة والمصروفات', 'Maintenance Requests')}</h1>
          <p>{tr('تُخصم مصروفات الصيانة المحمّلة على المالك تلقائياً من كشف حسابه الشهري.', 'Owner-charged maintenance costs are deducted automatically from monthly owner statements.')}</p>
        </div>
        {(user?.role === 'ADMIN' || user?.role === 'TENANT') && (
          <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>
            <Plus size={16} />
            <span>{tr('فتح طلب صيانة', 'New Ticket')}</span>
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="grid-2">
        {items.map((item) => {
          const meta = MAINT_STATUS_META[item.status] || { label: item.status, badge: 'badge-muted' }
          return (
            <div className="card" key={item.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <div className="feature-icon" style={{ margin: 0, width: 38, height: 38 }}>
                    <Wrench size={18} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1rem' }}>{item.title}</h3>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {tr('وحدة', 'Unit')} {item.unit.unitNumber} · {item.unit.property.name} · {formatDate(item.createdAt)}
                    </div>
                  </div>
                </div>
                <span className={`badge ${meta.badge}`}>{isEn ? STATUS_EN[item.status] || meta.label : meta.label}</span>
              </div>

              {item.description && <p className="muted" style={{ fontSize: '0.88rem' }}>{item.description}</p>}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                <span className="badge badge-muted">{isEn ? CAT_EN[item.category] || item.category : MAINT_CATEGORY_LABELS[item.category] || item.category}</span>
                <span className="badge badge-info">{tr('التكلفة:', 'Cost:')} {money(item.cost)}</span>
                <span className="badge badge-warning">{tr('على:', 'Charged to:')} {item.chargedTo === 'OWNER' ? tr('المالك', 'Owner') : tr('المستأجر', 'Tenant')}</span>
              </div>

              {user?.role === 'ADMIN' && (
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', borderTop: '1px solid var(--border)', paddingTop: '0.65rem', marginTop: '0.2rem' }}>
                  <select
                    className="select"
                    style={{ width: 'auto', padding: '0.35rem 0.6rem', fontSize: '0.84rem' }}
                    value={item.status}
                    onChange={(e) => updateItem(item.id, { status: e.target.value })}
                  >
                    <option value="OPEN">{tr('جديد', 'Open')}</option>
                    <option value="IN_PROGRESS">{tr('قيد التنفيذ', 'In Progress')}</option>
                    <option value="RESOLVED">{tr('تم الإصلاح', 'Resolved')}</option>
                  </select>
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      const val = window.prompt(tr('أدخل تكلفة الصيانة (ج.م):', 'Enter maintenance cost (EGP):'), String(item.cost))
                      if (val !== null && !isNaN(Number(val))) void updateItem(item.id, { cost: Number(val) })
                    }}
                  >
                    {tr('تعديل التكلفة', 'Update Cost')}
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{tr('فتح طلب صيانة جديد', 'New Maintenance Request')}</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="field">
                <label>{tr('الوحدة', 'Unit')}</label>
                <select className="select" value={form.unitId} onChange={(e) => setForm({ ...form, unitId: e.target.value })}>
                  {units.map((u) => <option key={u.id} value={u.id}>{u.unitNumber} — {u.property.name}</option>)}
                </select>
              </div>
              <div className="field">
                <label>{tr('عنوان العطل', 'Issue Title')}</label>
                <input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="form-grid">
                <div className="field">
                  <label>{tr('التصنيف', 'Category')}</label>
                  <select className="select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option value="PLUMBING">{tr('سباكة', 'Plumbing')}</option>
                    <option value="ELECTRICAL">{tr('كهرباء', 'Electrical')}</option>
                    <option value="AC">{tr('تكييف', 'AC')}</option>
                    <option value="CARPENTRY">{tr('نجارة وأبواب', 'Carpentry')}</option>
                    <option value="OTHER">{tr('أخرى', 'Other')}</option>
                  </select>
                </div>
                <div className="field">
                  <label>{tr('الأولوية', 'Priority')}</label>
                  <select className="select" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                    <option value="LOW">{tr('منخفضة', 'Low')}</option>
                    <option value="MEDIUM">{tr('متوسطة', 'Medium')}</option>
                    <option value="HIGH">{tr('عاجلة', 'High')}</option>
                  </select>
                </div>
              </div>
              {user?.role === 'ADMIN' && (
                <div className="form-grid">
                  <div className="field">
                    <label>{tr('التكلفة المتوقعة (ج.م)', 'Estimated Cost (EGP)')}</label>
                    <input className="input" type="number" min={0} value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>{tr('تُحمّل على', 'Charged To')}</label>
                    <select className="select" value={form.chargedTo} onChange={(e) => setForm({ ...form, chargedTo: e.target.value })}>
                      <option value="OWNER">{tr('المالك', 'Owner')}</option>
                      <option value="TENANT">{tr('المستأجر', 'Tenant')}</option>
                    </select>
                  </div>
                </div>
              )}
              <div className="field">
                <label>{tr('تفاصيل إضافية', 'Details')}</label>
                <textarea className="textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>{tr('إلغاء', 'Cancel')}</button>
                <button type="submit" className="btn btn-primary">{tr('إرسال الطلب', 'Submit Ticket')}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
