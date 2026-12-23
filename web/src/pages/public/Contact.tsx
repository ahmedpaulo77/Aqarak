import { FormEvent, useState } from 'react'
import { MessageCircle, Mail, MapPin, Send } from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'
import { buildWhatsAppLink } from '../../lib/format'

export function Contact() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [unitsCount, setUnitsCount] = useState('10 - 50 وحدة')
  const [notes, setNotes] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <PublicLayout>
      <section className="section">
        <div className="container" style={{ maxWidth: 960 }}>
          <div className="section-head">
            <h1>اطلب نسخة مخصصة لشركتك</h1>
            <p>تواصل معنا لتخصيص نظام «عقارك» بشعار شركتك، عملتك، وصلاحيات فريق العمل.</p>
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            <form className="card" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3>أرسل تفاصيل طلبك</h3>
              {sent && (
                <div className="alert alert-success">
                  تم استلام طلبك التجريبي بنجاح! يمكنك أيضاً مراسلتنا مباشرة عبر واتساب للرد الفوري.
                </div>
              )}
              <div className="field">
                <label>الاسم الكامل</label>
                <input className="input" required value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: م. خالد أحمد" />
              </div>
              <div className="field">
                <label>رقم الهاتف / واتساب</label>
                <input className="input" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="010xxxxxxxx" />
              </div>
              <div className="field">
                <label>عدد الوحدات التي تديرها تقريباً</label>
                <select className="select" value={unitsCount} onChange={(e) => setUnitsCount(e.target.value)}>
                  <option>أقل من 10 وحدات</option>
                  <option>10 - 50 وحدة</option>
                  <option>50 - 200 وحدة</option>
                  <option>أكثر من 200 وحدة</option>
                </select>
              </div>
              <div className="field">
                <label>ملاحظات إضافية</label>
                <textarea className="textarea" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="هل تحتاج ربط بوابة دفع أو تعدد فروع؟" />
              </div>
              <button className="btn btn-primary" type="submit">
                <Send size={16} />
                <span>إرسال الطلب</span>
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <h3>تواصل مباشر</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-muted)' }}>
                  <Mail size={18} color="var(--primary)" />
                  <span>p638599@gmail.com</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-muted)' }}>
                  <MapPin size={18} color="var(--primary)" />
                  <span>مصر — نخدم عملاء مصر والخليج عن بُعد</span>
                </div>
                <a
                  href={buildWhatsAppLink('201220811060', `مرحباً، أرغب في الاستفسار عن نظام عقارك لإدارة الأملاك (${unitsCount}).`)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp"
                  style={{ marginTop: '0.4rem' }}
                >
                  <MessageCircle size={18} />
                  <span>تواصل عبر واتساب</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
