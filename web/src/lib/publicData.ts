export function assetUrl(path: string) {
  const base = import.meta.env.BASE_URL || '/'
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}

export interface ShowcaseProperty {
  id: string
  name: string
  city: string
  district: string
  type: 'سكني' | 'إداري وتجاري' | 'فيلات'
  status: 'مؤجر بالكامل' | 'متاح وحدات' | 'تحت التجهيز'
  unitsCount: number
  occupancy: number
  monthlyRevenue: number
  areaRange: string
  rentRange: string
  image: string
  description: string
  highlights: string[]
}

export const SHOWCASE_PROPERTIES: ShowcaseProperty[] = [
  {
    id: 'yasmin-tower',
    name: 'برج الياسمين السكني',
    city: 'القاهرة',
    district: 'التجمع الخامس',
    type: 'سكني',
    status: 'متاح وحدات',
    unitsCount: 16,
    occupancy: 88,
    monthlyRevenue: 215000,
    areaRange: '130 – 195 م²',
    rentRange: '12,000 – 18,500 ج.م',
    image: 'images/hero-tower.jpg',
    description: 'برج سكني حديث بواجهة حجرية دافئة على شارع التسعين الشمالي، يضم شققاً عائلية ومحلات بالدور الأرضي مع نظام أمن وجراج خاص.',
    highlights: ['أمن وحراسة 24 ساعة', 'جراج تحت الأرض', 'عقود موثقة إلكترونياً', 'تحصيل عبر إنستاباي'],
  },
  {
    id: 'narges-residences',
    name: 'إقامة النرجس الفاخرة',
    city: 'الجيزة',
    district: 'الشيخ زايد',
    type: 'سكني',
    status: 'مؤجر بالكامل',
    unitsCount: 10,
    occupancy: 100,
    monthlyRevenue: 178000,
    areaRange: '145 – 210 م²',
    rentRange: '15,500 – 22,000 ج.م',
    image: 'images/interior-living.jpg',
    description: 'وحدات سكنية بتشطيبات مودرن وإضاءة طبيعية واسعة داخل مجتمع هادئ بالحي الثامن في الشيخ زايد.',
    highlights: ['تشطيب الترا لوكس', 'تكييفات مركزية', 'نسبة إشغال 100%', 'صيانة دورية موثقة'],
  },
  {
    id: 'abbas-plaza',
    name: 'بلازا عباس الإداري والتجاري',
    city: 'القاهرة',
    district: 'مدينة نصر',
    type: 'إداري وتجاري',
    status: 'متاح وحدات',
    unitsCount: 14,
    occupancy: 79,
    monthlyRevenue: 268000,
    areaRange: '65 – 140 م²',
    rentRange: '17,500 – 28,000 ج.م',
    image: 'images/commercial-plaza.jpg',
    description: 'مبنى إداري وتجاري متكامل بواجهة زجاجية مضاءة وساحة استقبال مفتوحة في قلب شارع عباس العقاد.',
    highlights: ['واجهة تجارية رئيسية', 'مصاعد سريعة', 'إدارة فواتير للشركات', 'مواقف للزوار'],
  },
  {
    id: 'palm-villa',
    name: 'فيلا الواحة الخاصة',
    city: 'الجيزة',
    district: 'الشيخ زايد',
    type: 'فيلات',
    status: 'تحت التجهيز',
    unitsCount: 4,
    occupancy: 75,
    monthlyRevenue: 124000,
    areaRange: '260 – 380 م²',
    rentRange: '30,000 – 42,000 ج.م',
    image: 'images/villa-courtyard.jpg',
    description: 'مجمع مصغر من فيلات سكنية بتصميم معماري دافئ وحمام سباحة وحدائق خاصة مع متابعة كاملة للصيانة والمصروفات.',
    highlights: ['حديقة وحمام سباحة', 'خصوصية عالية', 'كشف حساب مفصل للمالك', 'عقود سنوية مرنة'],
  },
  {
    id: 'skyline-suites',
    name: 'مكاتب الأفق التنفيذية',
    city: 'الرياض',
    district: 'حي العليا',
    type: 'إداري وتجاري',
    status: 'مؤجر بالكامل',
    unitsCount: 12,
    occupancy: 100,
    monthlyRevenue: 310000,
    areaRange: '90 – 180 م²',
    rentRange: '21,000 – 34,000 ج.م',
    image: 'images/executive-office.jpg',
    description: 'مساحات مكتبية تنفيذية بإطلالة بانورامية مجهزة للشركات الاستشارية ورواد الأعمال مع فواتير دورية تلقائية.',
    highlights: ['إطلالة بانورامية', 'غرف اجتماعات مشتركة', 'تقارير مالية شهرية', 'نسبة تحصيل 98%'],
  },
  {
    id: 'terracotta-court',
    name: 'عمارات الديار — التجمع',
    city: 'القاهرة',
    district: 'التجمع الخامس',
    type: 'سكني',
    status: 'متاح وحدات',
    unitsCount: 20,
    occupancy: 85,
    monthlyRevenue: 245000,
    areaRange: '120 – 175 م²',
    rentRange: '11,500 – 16,500 ج.م',
    image: 'images/architect-desk.jpg',
    description: 'مجموعة وحدات عصرية مدارة بالكامل عبر نظام عقارك — من توثيق العقود وحتى تسليم صافي الدخل لكل مالك.',
    highlights: ['بوابة مستقلة للمستأجر', 'إيصالات قبض PDF', 'تذكير واتساب فوري', 'سجل نشاط كامل'],
  },
]

export const DISTRICTS_MARQUEE = [
  'التجمع الخامس',
  'الشيخ زايد',
  'مدينة نصر',
  'المعادي',
  'مصر الجديدة',
  'العاصمة الإدارية',
  'حي العليا — الرياض',
  'جدة — الشاطئ',
  'الخبر',
  'دبي مارينا',
]

export const TESTIMONIALS = [
  {
    name: 'م. طارق المنصوري',
    role: 'مالك 3 عمارات بالتجمع الخامس',
    quote: 'قبل «عقارك» كنت أضيع ساعات كل شهر في مراجعة التحويلات وتكاليف الصيانة. الآن أفتح بوابة المالك وأشوف الصافي فوراً.',
  },
  {
    name: 'أ. هالة الشريف',
    role: 'مديرة مكتب إدارة أملاك — زايد',
    quote: 'زرار تذكير واتساب وتوليد الدفعات التلقائي وفر علينا أكتر من نص شغل المتابعة اليومية وقلل التأخيرات بشكل واضح.',
  },
  {
    name: 'د. خالد عبد الرحمن',
    role: 'مستثمر عقاري — مدينة نصر',
    quote: 'كشف الحساب الشهري الجاهز للطباعة خلى علاقتنا بالشركاء والمستأجرين واضحة ومحترفة جداً من غير أي خلافات.',
  },
]
