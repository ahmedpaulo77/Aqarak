import { FormEvent, useState } from 'react'
import { MessageCircle, Mail, MapPin, Send, Clock } from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'
import { Reveal } from '../../components/Motion'
import { buildWhatsAppLink } from '../../lib/format'
import { assetUrl } from '../../lib/publicData'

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
      <section className="page-banner">
        <img src={assetUrl('images/commercial-plaza.jpg')} alt="مجمع تجاري وإداري" className="page-banner-img" />
        <div className="container page-banner-content">
          <span className="eyebrow">تواصل معنا</span>
          <h1>اطلب نسخة «عقارك» مخصصة لشركتك</h1>
          <p>نجهّز النظام بهويتك، عملتك، وصلاحيات فريقك — تواصل معنا لنبدأ فوراً.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start', gap: '2rem' }}>
          <Reveal direction="right">
            <form className="card" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.75rem' }}>
              <h3>أرسل تفاصيل طلبك</h3>
              {sent && (
                <div className="alert alert-success">
                  تم استلام طلبك التجريبي بنجاح! يمكنك أيضاً مراسلتنا مباشرة على واتساب للرد السريع.
                </div>
              )}
              <div className="field">
                <label>الاسم الكامل</label>
                <input className="input" required value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: م. خالد أحمد" />
              </div>
              <div className="form-grid">
                <div className="field">
                  <label>رقم الهاتف / واتساب</label>
                  <input className="input" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="010xxxxxxxx" />
                </div>
                <div className="field">
                  <label>عدد الوحدات</label>
                  <select className="select" value={unitsCount} onChange={(e) => setUnitsCount(e.target.value)}>
                    <option>أقل من 10 وحدات</option>
                    <option>10 - 50 وحدة</option>
                    <option>50 - 200 وحدة</option>
                    <option>أكثر من 200 وحدة</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label>ملاحظات إضافية</label>
                <textarea className="textarea" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="هل تحتاج ربط بوابة دفع أو تعدد فروع أو استيراد إكسيل؟" />
              </div>
              <button className="btn btn-primary btn-lg" type="submit">
                <Send size={16} />
                <span>إرسال الطلب</span>
              </button>
            </form>
          </Reveal>

          <Reveal direction="left" delay={100}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="split-img" style={{ aspectRatio: '16 / 9' }}>
                <img src={assetUrl('images/executive-office.jpg')} alt="مكتب استقبال العملاء" />
              </div>
              <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                <h3>بيانات التواصل المباشر</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--text-muted)' }}>
                  <Mail size={18} color="var(--primary)" />
                  <span>p638599@gmail.com</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--text-muted)' }}>
                  <MapPin size={18} color="var(--primary)" />
                  <span>القاهرة، مصر — نخدم عملاء مصر والخليج عن بُعد</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--text-muted)' }}>
                  <Clock size={18} color="var(--primary)" />
                  <span>الرد خلال 24 ساعة في أيام العمل</span>
                </div>
                <a
                  href={buildWhatsAppLink('201220811060', `مرحباً، أرغب في الاستفسار عن نظام عقارك لإدارة الأملاك (${unitsCount}).`)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp btn-lg"
                  style={{ marginTop: '0.35rem' }}
                >
                  <MessageCircle size={18} />
                  <span>تحدث معنا على واتساب</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  )
}
