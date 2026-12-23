import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ChevronDown, ArrowLeft, ArrowRight } from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'
import { Reveal } from '../../components/Motion'
import { useLang } from '../../context/LangContext'
import { assetUrl } from '../../lib/publicData'

export function Pricing() {
  const { tr, isEn } = useLang()
  const Arrow = isEn ? ArrowRight : ArrowLeft
  const [annual, setAnnual] = useState(true)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const faqs = [
    {
      q: tr('هل يوجد التزام سنوي أو رسوم مخفية؟', 'Are there hidden fees or long-term lock-ins?'),
      a: tr('لا، يمكنك الاشتراك شهرياً أو الاستفادة من خصم 20% عند الاشتراك السنوي. كما يتوفر خيار الترخيص الخاص بالشركة.', 'No — pay monthly or save 20% with annual billing. Private self-hosted licensing is also available.'),
    },
    {
      q: tr('هل يدعم النظام أكثر من عملة (جنيه / ريال / درهم)؟', 'Does Aqarak support multiple currencies (EGP / SAR / AED)?'),
      a: tr('نعم، عند تجهيز نسخة شركتك يتم ضبط العملة والمنطقة الزمنية وشعار المكتب بالكامل.', 'Yes. Currency, timezone, and branding are configured for your office on deployment.'),
    },
    {
      q: tr('هل يرى المالك بيانات باقي الملاك؟', 'Can one owner see another owner’s buildings?'),
      a: tr('مطلقاً. الصلاحيات مفروضة على مستوى الـ API في السيرفر (RBAC)، وكل مالك لا يصل إلا إلى عماراته وكشف حسابه فقط.', 'Never. RBAC isolation is enforced server-side on every API route — each owner sees only their own portfolio.'),
    },
    {
      q: tr('هل يمكن نقل بياناتي الحالية من ملفات إكسيل؟', 'Can we import existing data from Excel spreadsheets?'),
      a: tr('نعم، يمكن استيراد بيانات العمارات والوحدات والمستأجرين بسهولة عند تفعيل الباقة الاحترافية أو المخصصة.', 'Yes — buildings, units, and tenant records can be imported smoothly when onboarding.'),
    },
  ]

  const plans = [
    {
      name: tr('مالك فردي', 'Individual Landlord'),
      desc: tr('مثالية لمالك يدير عمارة أو مجموعة وحدات محدودة.', 'Ideal for a landlord managing one building or a small set of units.'),
      monthly: 450,
      features: [
        tr('حتى 15 وحدة عقارية', 'Up to 15 rental units'),
        tr('توليد دفعات العقود تلقائياً', 'Automated lease payment schedules'),
        tr('طباعة إيصالات القبض PDF', 'Printable PDF rent receipts'),
        tr('تذكير واتساب بضغطة واحدة', 'One-click WhatsApp reminders'),
      ],
      featured: false,
      cta: tr('اطلب الباقة', 'Request Plan'),
      to: '/contact',
    },
    {
      name: tr('مكتب إدارة أملاك', 'Property Office'),
      desc: tr('الأنسب للمكاتب العقارية التي تدير عقارات لعدة ملاك.', 'Built for agencies managing buildings for multiple owners.'),
      monthly: 950,
      features: [
        tr('حتى 100 وحدة وملاك غير محدودين', 'Up to 100 units & unlimited owners'),
        tr('بوابة مستقلة للمالك والمستأجر', 'Dedicated owner & tenant portals'),
        tr('مراجعة إيصالات إنستاباي والتحويل', 'InstaPay & transfer receipt review'),
        tr('كشوف حساب تلقائية وصيانة متكاملة', 'Automated statements & maintenance'),
      ],
      featured: true,
      cta: tr('جرّب النظام الآن', 'Try Live Demo'),
      to: '/login',
    },
    {
      name: tr('الشركات والمحافظ الكبرى', 'Enterprise'),
      desc: tr('حل مخصص بدومين وهوية شركتك الكاملة.', 'White-label deployment on your own domain and brand.'),
      monthly: 0,
      features: [
        tr('وحدات ومستخدمون غير محدودين', 'Unlimited units & users'),
        tr('دومين وشعار مخصص بالكامل', 'Custom domain & full branding'),
        tr('ربط بوابات دفع وإشعارات SMS', 'Payment gateways & SMS alerts'),
        tr('نسخ احتياطي يومي ودعم أولوية', 'Daily backups & priority support'),
      ],
      featured: false,
      cta: tr('تواصل معنا', 'Contact Sales'),
      to: '/contact',
    },
  ]

  return (
    <PublicLayout>
      <section className="page-banner">
        <img src={assetUrl('images/interior-living.jpg')} alt="Modern luxury apartment" className="page-banner-img" />
        <div className="container page-banner-content">
          <span className="eyebrow">{tr('الباقات والأسعار', 'Pricing Plans')}</span>
          <h1>{tr('استثمار واضح ينمو مع حجم محفظتك', 'Simple pricing that grows with your portfolio')}</h1>
          <p>{tr(
            'اختر الباقة المناسبة لعدد الوحدات التي تديرها، أو اطلب نسخة مخصصة بالكامل لشركتك.',
            'Choose the plan that fits your unit count, or request a custom white-label deployment.'
          )}</p>
          <div className="billing-switch">
            <button className={`billing-btn ${!annual ? 'active' : ''}`} onClick={() => setAnnual(false)}>{tr('شهري', 'Monthly')}</button>
            <button className={`billing-btn ${annual ? 'active' : ''}`} onClick={() => setAnnual(true)}>{tr('سنوي (وفر 20%)', 'Annual (Save 20%)')}</button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3" style={{ alignItems: 'stretch' }}>
            {plans.map((p, i) => {
              const displayPrice = p.monthly === 0
                ? tr('مخصص', 'Custom')
                : Math.round(annual ? p.monthly * 0.8 : p.monthly).toLocaleString('en-US')
              return (
                <Reveal key={p.name} delay={i * 90}>
                  <div className={`card pricing-card ${p.featured ? 'featured' : ''}`} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    {p.featured && <span className="badge badge-warning" style={{ alignSelf: 'flex-start', marginBottom: '0.6rem' }}>{tr('الأكثر اختياراً', 'Most Popular')}</span>}
                    <h3>{p.name}</h3>
                    <p className="muted" style={{ fontSize: '0.88rem' }}>{p.desc}</p>
                    <div className="price">
                      {displayPrice} {p.monthly > 0 && <small>{tr('ج.م / شهرياً', 'EGP / mo')}</small>}
                    </div>
                    <ul className="check-list" style={{ flex: 1 }}>
                      {p.features.map((f) => (
                        <li key={f}><CheckCircle2 size={16} color="var(--primary)" /> {f}</li>
                      ))}
                    </ul>
                    <Link to={p.to} className={`btn ${p.featured ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%' }}>
                      <span>{p.cta}</span>
                      <Arrow size={16} />
                    </Link>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">{tr('أسئلة شائعة', 'FAQ')}</span>
            <h2>{tr('كل ما تحتاج معرفته قبل البدء', 'Everything you need to know before starting')}</h2>
          </div>
          <div className="faq-list">
            {faqs.map((item, idx) => (
              <div className="faq-item" key={item.q}>
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                  <span>{item.q}</span>
                  <ChevronDown size={18} style={{ transform: openFaq === idx ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </button>
                {openFaq === idx && <div className="faq-a">{item.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
