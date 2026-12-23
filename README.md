# عقارك — Aqarak

نظام **Full-Stack** متكامل لإدارة الأملاك، العمارات، الوحدات السكنية والتجارية، العقود، تحصيل الإيجارات، الصيانة، وكشوف حساب الملاك — بواجهة عربية **RTL** ودعم **Dark / Light Mode**.

---

## المميزات الأساسية

- **صفحات عامة متكاملة:** الرئيسية (Landing Page)، عن النظام، اطلب نسختك / تواصل معنا، وتسجيل الدخول مع **3 أزرار دخول تجريبي سريع**.
- **3 بوابات بصلاحيات منفصلة (RBAC):**
  - **مدير المكتب (Admin):** إدارة كاملة للعمارات والوحدات، الملاك والمستأجرين، العقود، التحصيل، الصيانة والتقارير.
  - **مالك العقار (Owner):** عرض عماراته فقط، التحصيل، المتأخرات وكشف صافي الحساب.
  - **المستأجر (Tenant):** عرض عقده، رفع إشعار تحويل الإيجار للمراجعة، وفتح طلبات الصيانة.
- **توليد الدفعات تلقائياً:** عند إنشاء عقد جديد، يولّد السيرفر جدول الأقساط الشهرية داخل Transaction ويغيّر حالة الوحدة إلى `مؤجرة`.
- **إدارة التحصيل والمتأخرات:** فلاتر (الكل / متأخر / قيد المراجعة / مستحق / مدفوع)، **رسالة واتساب جاهزة بضغطة واحدة**، وطباعة **إيصال قبض PDF**.
- **طلبات الصيانة والمصروفات:** تُخصم المصروفات المحمّلة على المالك تلقائياً من كشف حسابه الشهري.
- **كشوف حساب الملاك:** `إجمالي المحصّل − عمولة المكتب − مصروفات الصيانة = صافي مستحق المالك` مع طباعة PDF.

---

## التقنيات المستخدمة (Stack)

| الطبقة | التقنيات |
|---|---|
| **Front-End** | React 18 · TypeScript · Vite · React Router v6 · Recharts · Lucide Icons · RTL Arabic + Dark/Light Mode |
| **Back-End** | Node.js · Express · TypeScript · JWT (Access + Refresh) · Zod Validation · Helmet · CORS |
| **Database / ORM** | Prisma ORM (SQLite محلياً للتشغيل الفوري، جاهز للتحويل إلى PostgreSQL على Neon / Supabase) |

---

## التشغيل محلياً

```bash
# 1) الباك إند + قاعدة البيانات + البيانات التجريبية
cd server
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev          # http://localhost:4000

# 2) الفرونت إند (في نافذة Terminal أخرى)
cd web
npm install
npm run dev          # http://localhost:5173
```

### حسابات التجربة (كلمة المرور الموحدة: `demo1234`)

| الدور | البريد الإلكتروني |
|---|---|
| مدير المكتب (Admin) | `admin@aqarak.demo` |
| مالك عقار (Owner) | `owner@aqarak.demo` |
| مستأجر (Tenant) | `tenant@aqarak.demo` |

---

## هيكل المشروع

```text
Aqarak/
├── server/
│   ├── prisma/
│   │   ├── schema.prisma      # مخطط قاعدة البيانات
│   │   └── seed.ts            # بيانات تجريبية واقعية
│   └── src/
│       ├── lib/               # prisma, jwt, dates/schedule, activity log
│       ├── middleware/        # requireAuth & requireRole
│       └── routes/            # auth, dashboard, properties, people, contracts, payments, maintenance, reports
└── web/
    └── src/
        ├── components/        # PublicLayout, AppLayout
        ├── context/           # AuthContext, ThemeContext
        ├── lib/               # api helper, Arabic formatters & WhatsApp helper
        └── pages/
            ├── public/        # Home, About, Contact, Login
            └── app/           # Dashboard, Properties, People, Contracts, Payments, Maintenance, Reports
```

---

## النشر المجاني ($0)

1. **قاعدة البيانات:** أنشئ مشروع **PostgreSQL** مجاني على [Neon](https://neon.tech) أو [Supabase](https://supabase.com)، وغيّر `provider = "postgresql"` في `server/prisma/schema.prisma`.
2. **الباك إند:** ارفع مجلد `server` على [Render](https://render.com) (Free Tier) مع متغيرات البيئة: `DATABASE_URL`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `CORS_ORIGIN`.
3. **الفرونت إند:** ارفع مجلد `web` على [Cloudflare Pages](https://pages.cloudflare.com) مع `VITE_API_URL` يشير إلى رابط الباك إند (`/api`).

---

## التطوير

أحمد عبدالمقصود — Full-Stack Developer (`React.js` · `TypeScript` · `Node.js`)
