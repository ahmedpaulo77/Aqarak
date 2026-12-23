import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ChevronDown, ArrowLeft } from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'
import { Reveal } from '../../components/Motion'
import { assetUrl } from '../../lib/publicData'

const FAQS = [
  {
    q: 'هل يوجد التزام سنوي أو رسوم مخفية؟',
    a: 'لا، يمكنك الاشتراك شهرياً أو الاستفادة من خصم 20% عند الاشتراك السنوي. كما يتوفر خيار الترخيص الخاص بالشركة.',
  },
  {
    q: 'هل يدعم النظام أكثر من عملة (جنيه / ريال / درهم)؟',
    a: 'نعم، عند تجهيز نسخة شركتك يتم ضبط العملة والمنطقة الزمنية وشعار المكتب بالكامل.',
  },
  {
    q: 'هل يرى المالك بيانات باقي الملاك؟',
    a: 'مطلقاً. الصلاحيات مفروضة على مستوى الـ API في السيرفر (RBAC)، وكل مالك لا يصل إلا إلى عماراته وكشف حسابه فقط.',
  },
  {
    q: 'هل يمكن نقل بياناتي الحالية من ملفات إكسيل؟',
    a: 'نعم، يمكن استيراد بيانات العمارات والوحدات والمستأجرين بسهولة عند تفعيل الباقة الاحترافية أو المخصصة.',
  },
]

export function Pricing() {
  const [annual, setAnnual] = useState(true)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const plans = [
    {
      name: 'مالك فردي',
      desc: 'مثالية لمالك يدير عمارة أو مجموعة وحدات محدودة.',
      monthly: 450,
      features: ['حتى 15 وحدة عقارية', 'توليد دفعات العقود تلقائياً', 'طباعة إيصالات القبض PDF', 'تذكير واتساب بضغطة واحدة'],
      featured: false,
      cta: 'اطلب الباقة',
      to: '/contact',
    },
    {
      name: 'مكتب إدارة أملاك',
      desc: 'الأنسب للمكاتب العقارية التي تدير عقارات لعدة ملاك.',
      monthly: 950,
      features: ['حتى 100 وحدة وملاك غير محدودين', 'بوابة مستقلة للمالك والمستأجر', 'مراجعة إيصالات إنستاباي والتحويل', 'كشوف حساب تلقائية وصيانة متكاملة'],
      featured: true,
      cta: 'جرّب النظام الآن',
      to: '/login',
    },
    {
      name: 'الشركات والمحافظ الكبرى',
      desc: 'حل مخصص بدومين وهوية شركتك الكاملة.',
      monthly: 0,
      features: ['وحدات ومستخدمون غير محدودين', 'دومين وشعار مخصص بالكامل', 'ربط بوابات دفع وإشعارات SMS', 'نسخ احتياطي يومي ودعم أولوية'],
      featured: false,
      cta: 'تواصل معنا',
      to: '/contact',
    },
  ]

  return (
    <PublicLayout>
      <section className="page-banner">
        <img src={assetUrl('images/interior-living.jpg')} alt="شقة عصرية فاخرة" className="page-banner-img" />
        <div className="container page-banner-content">
          <span className="eyebrow">الباقات والأسعار</span>
          <h1>استثمار واضح ينمو مع حجم محفظتك</h1>
          <p>اختر الباقة المناسبة لعدد الوحدات التي تديرها، أو اطلب نسخة مخصصة بالكامل لشركتك.</p>
          <div className="billing-switch">
            <button className={`billing-btn ${!annual ? 'active' : ''}`} onClick={() => setAnnual(false)}>شهري</button>
            <button className={`billing-btn ${annual ? 'active' : ''}`} onClick={() => setAnnual(true)}>سنوي (وفر 20%)</button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3" style={{ alignItems: 'stretch' }}>
            {plans.map((p, i) => {
              const displayPrice = p.monthly === 0 ? 'مخصص' : Math.round(annual ? p.monthly * 0.8 : p.monthly).toLocaleString('en-US')
              return (
                <Reveal key={p.name} delay={i * 90}>
                  <div className={`card pricing-card ${p.featured ? 'featured' : ''}`} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    {p.featured && <span className="badge badge-warning" style={{ alignSelf: 'flex-start', marginBottom: '0.6rem' }}>الأكثر اختياراً</span>}
                    <h3>{p.name}</h3>
                    <p className="muted" style={{ fontSize: '0.88rem' }}>{p.desc}</p>
                    <div className="price">
                      {displayPrice} {p.monthly > 0 && <small>ج.م / شهرياً</small>}
                    </div>
                    <ul className="check-list" style={{ flex: 1 }}>
                      {p.features.map((f) => (
                        <li key={f}><CheckCircle2 size={16} color="var(--primary)" /> {f}</li>
                      ))}
                    </ul>
                    <Link to={p.to} className={`btn ${p.featured ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%' }}>
                      <span>{p.cta}</span>
                      <ArrowLeft size={16} />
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
            <span className="section-kicker">أسئلة شائعة</span>
            <h2>كل ما تحتاج معرفته قبل البدء</h2>
          </div>
          <div className="faq-list">
            {FAQS.map((item, idx) => (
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
