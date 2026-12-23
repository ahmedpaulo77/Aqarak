import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Building2,
  FileText,
  Wallet,
  Wrench,
  BarChart3,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ArrowLeft,
} from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'

const FEATURES = [
  {
    icon: Building2,
    title: 'إدارة العمارات والوحدات',
    body: 'سجّل كل عمارة ومجمع وكل وحدة (شقة، مكتب، محل، فيلا) مع متابعة فورية لحالة الإشغال.',
  },
  {
    icon: FileText,
    title: 'عقود وتوليد دفعات تلقائي',
    body: 'بمجرد تسجيل عقد إيجار، يولّد السيرفر جدول الأقساط الشهرية تلقائياً ويحدّث حالة الوحدة إلى مؤجرة.',
  },
  {
    icon: Wallet,
    title: 'متابعة التحصيل والمتأخرات',
    body: 'شاشة واحدة للدفعات المدفوعة، المستحقة، المتأخرة، وإيصالات التحويل التي بانتظار المراجعة مع طباعة إيصال PDF.',
  },
  {
    icon: MessageCircle,
    title: 'تذكير واتساب بضغطة واحدة',
    body: 'أرسل رسالة تذكير جاهزة للمستأجر المتأخر باسمه والمبلغ والشهر مباشرة عبر واتساب دون كتابة يدوية.',
  },
  {
    icon: Wrench,
    title: 'طلبات الصيانة والمصروفات',
    body: 'استقبل الأعطال من المستأجرين، تابع حالة الإصلاح والتكلفة، وحدد تحميلها على المالك أو المستأجر.',
  },
  {
    icon: BarChart3,
    title: 'كشف حساب المالك التلقائي',
    body: 'احسب تلقائياً: الإيجار المحصّل − مصروفات الصيانة − عمولة المكتب = صافي المالك، جاهز للطباعة.',
  },
]

const FAQS = [
  {
    q: 'هل يمكنني تجربة النظام قبل طلبه لعملي؟',
    a: 'نعم بالتأكيد. اضغط على "جرّب النظام الآن" وستجد 3 أزرار دخول سريع لتجربة لوحة المدير وبوابة المالك وبوابة المستأجر ببيانات تجريبية.',
  },
  {
    q: 'هل يدعم النظام أكثر من مالك وعمارة في نفس الحساب؟',
    a: 'نعم، كل مالك له نسبة عمولة إدارة خاصة وعماراته ووحداته المعزولة، ولا يرى المالك عند الدخول سوى بيانات عقاراته فقط.',
  },
  {
    q: 'هل يمكن تخصيص النظام باسم شركتي وشعاري؟',
    a: 'بالتأكيد. يمكن ربط النظام بدومين خاص، شعار شركتك، عملة بلدك (جنيه / ريال / درهم)، وصلاحيات فريق العمل.',
  },
  {
    q: 'هل يعمل النظام على الموبايل؟',
    a: 'نعم، الواجهة متجاوبة بالكامل مع الهواتف والتابلت والكمبيوتر وتدعم الوضع الداكن والفاتح.',
  },
]

export function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-pill">
              <ShieldCheck size={16} />
              <span>نظام SaaS متكامل لإدارة الأملاك والإيجارات</span>
            </div>
            <h1>
              أدر عماراتك وعقودك وتحصيل <span>الإيجارات</span> من مكان واحد
            </h1>
            <p>
              تخلّص من الدفاتر وجداول الإكسيل. «عقارك» ينظم المباني، الوحدات، العقود، الدفعات الشهرية،
              طلبات الصيانة وكشوف حساب الملاك — مع بوابة مستقلة للمدير والمالك والمستأجر.
            </p>
            <div className="hero-cta">
              <Link to="/login" className="btn btn-primary btn-lg">
                <span>جرّب النظام الآن</span>
                <ArrowLeft size={18} />
              </Link>
              <Link to="/contact" className="btn btn-outline btn-lg">
                اطلب نسخة لشركتك
              </Link>
            </div>
            <div className="hero-checks">
              <span><CheckCircle2 size={16} color="var(--success)" /> 3 لوحات تحكم (مدير · مالك · مستأجر)</span>
              <span><CheckCircle2 size={16} color="var(--success)" /> RTL عربي + وضع داكن</span>
              <span><CheckCircle2 size={16} color="var(--success)" /> طباعة إيصالات وكشوف حساب</span>
            </div>
          </div>

          <div className="preview-shell" aria-label="معاينة لوحة التحكم">
            <div className="preview-topbar">
              <div className="preview-dots"><i /><i /><i /></div>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>لوحة مدير المكتب</span>
            </div>
            <div className="preview-kpis">
              <div className="preview-kpi">
                <small>المحصّل هذا الشهر</small>
                <strong style={{ color: 'var(--success)' }}>126,500 ج.م</strong>
              </div>
              <div className="preview-kpi">
                <small>متأخرات الإيجار</small>
                <strong style={{ color: 'var(--danger)' }}>47,500 ج.م</strong>
              </div>
              <div className="preview-kpi">
                <small>نسبة الإشغال</small>
                <strong>83%</strong>
              </div>
              <div className="preview-kpi">
                <small>طلبات صيانة مفتوحة</small>
                <strong style={{ color: 'var(--accent)' }}>3 طلبات</strong>
              </div>
            </div>
            <div className="preview-list">
              <div className="preview-row">
                <div><strong>شقة A-101</strong> · برج الياسمين</div>
                <span className="badge badge-warning">إيصال قيد المراجعة</span>
              </div>
              <div className="preview-row">
                <div><strong>شقة A-201</strong> · تأخر شهرين</div>
                <span className="badge badge-danger">متأخر</span>
              </div>
              <div className="preview-row">
                <div><strong>محل S-01</strong> · شركة النور</div>
                <span className="badge badge-success">مدفوع</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>كل ما تحتاجه لإدارة العقارات باحترافية</h2>
            <p>مصمم خصيصاً لملاك العمارات، المكاتب العقارية، وشركات إدارة الأملاك في مصر والخليج.</p>
          </div>
          <div className="grid-3">
            {FEATURES.map((f) => {
              const Icon = f.icon
              return (
                <div className="card" key={f.title}>
                  <div className="feature-icon"><Icon size={22} /></div>
                  <h3>{f.title}</h3>
                  <p className="muted">{f.body}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>كيف يعمل النظام في 3 خطوات؟</h2>
            <p>مسار عمل واضح وبسيط لا يحتاج إلى تدريب طويل لفريقك.</p>
          </div>
          <div className="grid-3">
            <div className="card">
              <span className="badge badge-info" style={{ marginBottom: '0.75rem' }}>خطوة 1</span>
              <h3>أضف العمارات والوحدات</h3>
              <p className="muted">سجّل المالك، نسبة العمولة، العقار، وكل الوحدات التابعة له مع الإيجار الافتراضي.</p>
            </div>
            <div className="card">
              <span className="badge badge-warning" style={{ marginBottom: '0.75rem' }}>خطوة 2</span>
              <h3>أنشئ عقد الإيجار</h3>
              <p className="muted">اختر الوحدة والمستأجر وتاريخ العقد، وسيتم توليد جدول الأقساط الشهرية تلقائياً.</p>
            </div>
            <div className="card">
              <span className="badge badge-success" style={{ marginBottom: '0.75rem' }}>خطوة 3</span>
              <h3>تابع التحصيل وكشف الحساب</h3>
              <p className="muted">سجّل الدفعات، أرسل تذكير واتساب للمتأخرين، واطبع كشف صافي المالك بضغطة واحدة.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>باقات مرنة تناسب حجم عملك</h2>
            <p>نموذج تسعير تجريبي يوضح كيف يمكن تشغيل النظام كمنتج SaaS أو ترخيص خاص.</p>
          </div>
          <div className="grid-3">
            <div className="card pricing-card">
              <h3>مالك فردي</h3>
              <div className="price">450 <small>ج.م / شهرياً</small></div>
              <ul className="check-list">
                <li><CheckCircle2 size={16} color="var(--success)" /> حتى 15 وحدة عقارية</li>
                <li><CheckCircle2 size={16} color="var(--success)" /> توليد عقود ودفعات تلقائي</li>
                <li><CheckCircle2 size={16} color="var(--success)" /> تذكير واتساب وطباعة إيصالات</li>
              </ul>
              <Link to="/contact" className="btn btn-outline" style={{ width: '100%' }}>اطلب الباقة</Link>
            </div>
            <div className="card pricing-card featured">
              <span className="badge badge-success" style={{ marginBottom: '0.5rem' }}>الأكثر طلباً</span>
              <h3>مكتب عقاري</h3>
              <div className="price">950 <small>ج.م / شهرياً</small></div>
              <ul className="check-list">
                <li><CheckCircle2 size={16} color="var(--success)" /> حتى 100 وحدة وملاك غير محدودين</li>
                <li><CheckCircle2 size={16} color="var(--success)" /> بوابة خاصة للمالك والمستأجر</li>
                <li><CheckCircle2 size={16} color="var(--success)" /> كشوف حساب تلقائية وصيانة</li>
              </ul>
              <Link to="/login" className="btn btn-primary" style={{ width: '100%' }}>جرّب الآن</Link>
            </div>
            <div className="card pricing-card">
              <h3>شركات إدارة الأملاك</h3>
              <div className="price">مخصص <small>حسب الطلب</small></div>
              <ul className="check-list">
                <li><CheckCircle2 size={16} color="var(--success)" /> وحدات وفروع غير محدودة</li>
                <li><CheckCircle2 size={16} color="var(--success)" /> دومين وشعار خاص بالشركة</li>
                <li><CheckCircle2 size={16} color="var(--success)" /> ربط بوابات دفع ونسخ احتياطي</li>
              </ul>
              <Link to="/contact" className="btn btn-outline" style={{ width: '100%' }}>تواصل معنا</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>الأسئلة الشائعة</h2>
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

      {/* Bottom CTA */}
      <section className="section section-alt">
        <div className="container" style={{ textAlign: 'center', maxWidth: 680 }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.75rem' }}>جاهز تشوف النظام بنفسك؟</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            ادخل الآن وجرّب إنشاء عقد جديد، تسجيل دفعة، وطباعة كشف حساب المالك في أقل من دقيقة.
          </p>
          <Link to="/login" className="btn btn-primary btn-lg">
            <span>افتح النسخة التجريبية</span>
            <ArrowLeft size={18} />
          </Link>
        </div>
      </section>
    </PublicLayout>
  )
}
