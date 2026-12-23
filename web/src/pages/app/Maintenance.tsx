import { FormEvent, useEffect, useState } from 'react'
import { Plus, X, Wrench } from 'lucide-react'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { formatDate, formatMoney, MAINT_CATEGORY_LABELS, MAINT_STATUS_META } from '../../lib/format'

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
  const [items, setItems] = useState<MaintItem[]>([])
  const [units, setUnits] = useState<UnitOption[]>([])
  const [showModal, setShowModal] = useState(false)
  const [error, setError] = useState('')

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
      setError(err instanceof Error ? err.message : 'تعذر تحميل طلبات الصيانة')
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
      setError(err instanceof Error ? err.message : 'تعذر إضافة الطلب')
    }
  }

  const updateItem = async (id: string, patch: Partial<{ status: string; cost: number; chargedTo: string }>) => {
    try {
      await api(`/maintenance/${id}`, { method: 'PATCH', body: JSON.stringify(patch) })
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تحديث الطلب')
    }
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>طلبات الصيانة والمصروفات</h1>
          <p>تُخصم مصروفات الصيانة المحمّلة على المالك تلقائياً من كشف حسابه الشهري.</p>
        </div>
        {(user?.role === 'ADMIN' || user?.role === 'TENANT') && (
          <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>
            <Plus size={16} />
            <span>فتح طلب صيانة</span>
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
                      وحدة {item.unit.unitNumber} · {item.unit.property.name} · {formatDate(item.createdAt)}
                    </div>
                  </div>
                </div>
                <span className={`badge ${meta.badge}`}>{meta.label}</span>
              </div>

              {item.description && <p className="muted" style={{ fontSize: '0.88rem' }}>{item.description}</p>}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                <span className="badge badge-muted">{MAINT_CATEGORY_LABELS[item.category] || item.category}</span>
                <span className="badge badge-info">التكلفة: {formatMoney(item.cost)}</span>
                <span className="badge badge-warning">على: {item.chargedTo === 'OWNER' ? 'المالك' : 'المستأجر'}</span>
              </div>

              {user?.role === 'ADMIN' && (
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', borderTop: '1px solid var(--border)', paddingTop: '0.65rem', marginTop: '0.2rem' }}>
                  <select
                    className="select"
                    style={{ width: 'auto', padding: '0.35rem 0.6rem', fontSize: '0.84rem' }}
                    value={item.status}
                    onChange={(e) => updateItem(item.id, { status: e.target.value })}
                  >
                    <option value="OPEN">جديد</option>
                    <option value="IN_PROGRESS">قيد التنفيذ</option>
                    <option value="RESOLVED">تم الإصلاح</option>
                  </select>
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      const val = window.prompt('أدخل تكلفة الصيانة (ج.م):', String(item.cost))
                      if (val !== null && !isNaN(Number(val))) void updateItem(item.id, { cost: Number(val) })
                    }}
                  >
                    تعديل التكلفة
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
              <h3>فتح طلب صيانة جديد</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="field">
                <label>الوحدة</label>
                <select className="select" value={form.unitId} onChange={(e) => setForm({ ...form, unitId: e.target.value })}>
                  {units.map((u) => <option key={u.id} value={u.id}>{u.unitNumber} — {u.property.name}</option>)}
                </select>
              </div>
              <div className="field">
                <label>عنوان العطل</label>
                <input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="مثال: تسريب في خلاط المطبخ" />
              </div>
              <div className="form-grid">
                <div className="field">
                  <label>التصنيف</label>
                  <select className="select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option value="PLUMBING">سباكة</option>
                    <option value="ELECTRICAL">كهرباء</option>
                    <option value="AC">تكييف</option>
                    <option value="CARPENTRY">نجارة وأبواب</option>
                    <option value="OTHER">أخرى</option>
                  </select>
                </div>
                <div className="field">
                  <label>الأولوية</label>
                  <select className="select" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                    <option value="LOW">منخفضة</option>
                    <option value="MEDIUM">متوسطة</option>
                    <option value="HIGH">عاجلة</option>
                  </select>
                </div>
              </div>
              {user?.role === 'ADMIN' && (
                <div className="form-grid">
                  <div className="field">
                    <label>التكلفة المتوقعة (ج.م)</label>
                    <input className="input" type="number" min={0} value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>تُحمّل على</label>
                    <select className="select" value={form.chargedTo} onChange={(e) => setForm({ ...form, chargedTo: e.target.value })}>
                      <option value="OWNER">المالك</option>
                      <option value="TENANT">المستأجر</option>
                    </select>
                  </div>
                </div>
              )}
              <div className="field">
                <label>تفاصيل إضافية</label>
                <textarea className="textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>إلغاء</button>
                <button type="submit" className="btn btn-primary">إرسال الطلب</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
