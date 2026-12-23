import { FormEvent, useState } from 'react'
import { MessageCircle, Mail, MapPin, Send, Clock } from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'
import { Reveal } from '../../components/Motion'
import { useLang } from '../../context/LangContext'
import { buildWhatsAppLink } from '../../lib/format'
import { assetUrl } from '../../lib/publicData'

export function Contact() {
  const { tr } = useLang()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [unitsCount, setUnitsCount] = useState('10 - 50')
  const [notes, setNotes] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <PublicLayout>
      <section className="page-banner">
        <img src={assetUrl('images/commercial-plaza.jpg')} alt="Commercial plaza" className="page-banner-img" />
        <div className="container page-banner-content">
          <span className="eyebrow">{tr('تواصل معنا', 'Contact Us')}</span>
          <h1>{tr('اطلب نسخة «عقارك» مخصصة لشركتك', 'Request a custom Aqarak deployment')}</h1>
          <p>{tr(
            'نجهّز النظام بهويتك، عملتك، وصلاحيات فريقك — تواصل معنا لنبدأ فوراً.',
            'We configure the platform with your brand, currency, and team permissions so you can launch fast.'
          )}</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start', gap: '2rem' }}>
          <Reveal direction="right">
            <form className="card" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.75rem' }}>
              <h3>{tr('أرسل تفاصيل طلبك', 'Send your request')}</h3>
              {sent && (
                <div className="alert alert-success">
                  {tr(
                    'تم استلام طلبك التجريبي بنجاح! يمكنك أيضاً مراسلتنا مباشرة على واتساب للرد السريع.',
                    'Your demo inquiry was submitted! You can also message us directly on WhatsApp for a faster reply.'
                  )}
                </div>
              )}
              <div className="field">
                <label>{tr('الاسم الكامل', 'Full Name')}</label>
                <input className="input" required value={name} onChange={(e) => setName(e.target.value)} placeholder={tr('مثال: م. خالد أحمد', 'e.g. Khaled Ahmed')} />
              </div>
              <div className="form-grid">
                <div className="field">
                  <label>{tr('رقم الهاتف / واتساب', 'Phone / WhatsApp')}</label>
                  <input className="input" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="010xxxxxxxx" />
                </div>
                <div className="field">
                  <label>{tr('عدد الوحدات', 'Number of Units')}</label>
                  <select className="select" value={unitsCount} onChange={(e) => setUnitsCount(e.target.value)}>
                    <option value="<10">{tr('أقل من 10 وحدات', 'Under 10 units')}</option>
                    <option value="10 - 50">{tr('10 - 50 وحدة', '10 - 50 units')}</option>
                    <option value="50 - 200">{tr('50 - 200 وحدة', '50 - 200 units')}</option>
                    <option value="200+">{tr('أكثر من 200 وحدة', '200+ units')}</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label>{tr('ملاحظات إضافية', 'Additional Notes')}</label>
                <textarea
                  className="textarea"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={tr('هل تحتاج ربط بوابة دفع أو تعدد فروع أو استيراد إكسيل؟', 'Need payment gateway integration, multi-branch support, or Excel import?')}
                />
              </div>
              <button className="btn btn-primary btn-lg" type="submit">
                <Send size={16} />
                <span>{tr('إرسال الطلب', 'Send Request')}</span>
              </button>
            </form>
          </Reveal>

          <Reveal direction="left" delay={100}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="split-img" style={{ aspectRatio: '16 / 9' }}>
                <img src={assetUrl('images/executive-office.jpg')} alt="Executive office" />
              </div>
              <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                <h3>{tr('بيانات التواصل المباشر', 'Direct Contact')}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--text-muted)' }}>
                  <Mail size={18} color="var(--primary)" />
                  <span>p638599@gmail.com</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--text-muted)' }}>
                  <MapPin size={18} color="var(--primary)" />
                  <span>{tr('القاهرة، مصر — نخدم عملاء مصر والخليج عن بُعد', 'Cairo, Egypt — serving MENA clients remotely')}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--text-muted)' }}>
                  <Clock size={18} color="var(--primary)" />
                  <span>{tr('الرد خلال 24 ساعة في أيام العمل', 'Response within 24 business hours')}</span>
                </div>
                <a
                  href={buildWhatsAppLink(
                    '201220811060',
                    tr(`مرحباً، أرغب في الاستفسار عن نظام عقارك لإدارة الأملاك (${unitsCount}).`, `Hi, I'd like to inquire about Aqarak property management (${unitsCount} units).`)
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp btn-lg"
                  style={{ marginTop: '0.35rem' }}
                >
                  <MessageCircle size={18} />
                  <span>{tr('تحدث معنا على واتساب', 'Chat on WhatsApp')}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  )
}
