import { Link } from 'react-router-dom'
import { Target, Users, ShieldCheck, ArrowLeft } from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'

export function About() {
  return (
    <PublicLayout>
      <section className="section">
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="section-head">
            <h1>عن نظام عقارك</h1>
            <p>بُني النظام لحل أكثر 3 مشاكل متكررة في إدارة العقارات المؤجرة: ضياع المتأخرات، لخبطة حسابات الملاك، ومتابعة الصيانة.</p>
          </div>

          <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
            <div className="card">
              <div className="feature-icon"><Target size={22} /></div>
              <h3>المشكلة</h3>
              <p className="muted">اعتماد المكاتب والملاك على الدفاتر ومجموعات واتساب يسبب نسيان مواعيد التجديد، وتأخر اكتشاف الدفعات المتأخرة، وخصومات صيانة غير موثقة.</p>
            </div>
            <div className="card">
              <div className="feature-icon"><ShieldCheck size={22} /></div>
              <h3>الحل</h3>
              <p className="muted">قاعدة بيانات علائقية موحّدة تربط المالك بالعقار والوحدة والعقد وكل دفعة وطلب صيانة — بصلاحيات واضحة لكل دور.</p>
            </div>
            <div className="card">
              <div className="feature-icon"><Users size={22} /></div>
              <h3>لمن يناسب؟</h3>
              <p className="muted">ملاك العمارات، شركات إدارة الأملاك، المكاتب العقارية، ومستثمري الوحدات السكنية والإدارية والتجارية.</p>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', padding: '1.75rem' }}>
            <div>
              <h3 style={{ marginBottom: '0.25rem' }}>تقنيات بناء المشروع (Full-Stack)</h3>
              <p className="muted">React 18 · TypeScript · Vite · Recharts · Node.js · Express · Prisma ORM · JWT Auth & RBAC · Zod Validation</p>
            </div>
            <Link to="/login" className="btn btn-primary">
              <span>جرّب النسخة التجريبية</span>
              <ArrowLeft size={16} />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
