export function assetUrl(path: string) {
  const base = import.meta.env.BASE_URL || '/'
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}

export interface ShowcaseProperty {
  id: string
  name: string
  nameEn: string
  city: string
  cityEn: string
  district: string
  districtEn: string
  type: 'سكني' | 'إداري وتجاري' | 'فيلات'
  typeEn: 'Residential' | 'Commercial & Office' | 'Villas'
  status: 'مؤجر بالكامل' | 'متاح وحدات' | 'تحت التجهيز'
  statusEn: 'Fully Rented' | 'Units Available' | 'Under Prep'
  unitsCount: number
  occupancy: number
  monthlyRevenue: number
  areaRange: string
  areaRangeEn: string
  rentRange: string
  rentRangeEn: string
  image: string
  description: string
  descriptionEn: string
  highlights: string[]
  highlightsEn: string[]
}

export const SHOWCASE_PROPERTIES: ShowcaseProperty[] = [
  {
    id: 'yasmin-tower',
    name: 'برج الياسمين السكني',
    nameEn: 'Al-Yasmin Residential Tower',
    city: 'القاهرة',
    cityEn: 'Cairo',
    district: 'التجمع الخامس',
    districtEn: 'New Cairo — 5th Settlement',
    type: 'سكني',
    typeEn: 'Residential',
    status: 'متاح وحدات',
    statusEn: 'Units Available',
    unitsCount: 16,
    occupancy: 88,
    monthlyRevenue: 215000,
    areaRange: '130 – 195 م²',
    areaRangeEn: '130 – 195 sqm',
    rentRange: '12,000 – 18,500 ج.م',
    rentRangeEn: '12,000 – 18,500 EGP',
    image: 'images/hero-tower.jpg',
    description: 'برج سكني حديث بواجهة حجرية دافئة على شارع التسعين الشمالي، يضم شققاً عائلية ومحلات بالدور الأرضي مع نظام أمن وجراج خاص.',
    descriptionEn: 'A modern limestone residential tower on North 90th Street featuring family apartments, ground-floor retail, 24/7 security, and underground parking.',
    highlights: ['أمن وحراسة 24 ساعة', 'جراج تحت الأرض', 'عقود موثقة إلكترونياً', 'تحصيل عبر إنستاباي'],
    highlightsEn: ['24/7 Security', 'Underground Parking', 'Digital Lease Records', 'InstaPay Collection'],
  },
  {
    id: 'narges-residences',
    name: 'إقامة النرجس الفاخرة',
    nameEn: 'Al-Narges Residences',
    city: 'الجيزة',
    cityEn: 'Giza',
    district: 'الشيخ زايد',
    districtEn: 'Sheikh Zayed',
    type: 'سكني',
    typeEn: 'Residential',
    status: 'مؤجر بالكامل',
    statusEn: 'Fully Rented',
    unitsCount: 10,
    occupancy: 100,
    monthlyRevenue: 178000,
    areaRange: '145 – 210 م²',
    areaRangeEn: '145 – 210 sqm',
    rentRange: '15,500 – 22,000 ج.م',
    rentRangeEn: '15,500 – 22,000 EGP',
    image: 'images/interior-living.jpg',
    description: 'وحدات سكنية بتشطيبات مودرن وإضاءة طبيعية واسعة داخل مجتمع هادئ بالحي الثامن في الشيخ زايد.',
    descriptionEn: 'Luxury apartments with warm modern finishes and panoramic natural light in a quiet District 8 community in Sheikh Zayed.',
    highlights: ['تشطيب الترا لوكس', 'تكييفات مركزية', 'نسبة إشغال 100%', 'صيانة دورية موثقة'],
    highlightsEn: ['Ultra-Lux Finish', 'Central AC', '100% Occupancy', 'Tracked Preventive Maintenance'],
  },
  {
    id: 'abbas-plaza',
    name: 'بلازا عباس الإداري والتجاري',
    nameEn: 'Abbas Commercial & Office Plaza',
    city: 'القاهرة',
    cityEn: 'Cairo',
    district: 'مدينة نصر',
    districtEn: 'Nasr City',
    type: 'إداري وتجاري',
    typeEn: 'Commercial & Office',
    status: 'متاح وحدات',
    statusEn: 'Units Available',
    unitsCount: 14,
    occupancy: 79,
    monthlyRevenue: 268000,
    areaRange: '65 – 140 م²',
    areaRangeEn: '65 – 140 sqm',
    rentRange: '17,500 – 28,000 ج.م',
    rentRangeEn: '17,500 – 28,000 EGP',
    image: 'images/commercial-plaza.jpg',
    description: 'مبنى إداري وتجاري متكامل بواجهة زجاجية مضاءة وساحة استقبال مفتوحة في قلب شارع عباس العقاد.',
    descriptionEn: 'A mixed-use office and retail plaza with illuminated glass storefronts and a landscaped courtyard in the heart of Abbas El-Akkad.',
    highlights: ['واجهة تجارية رئيسية', 'مصاعد سريعة', 'إدارة فواتير للشركات', 'مواقف للزوار'],
    highlightsEn: ['Prime Street Frontage', 'High-Speed Elevators', 'Corporate Invoicing', 'Visitor Parking'],
  },
  {
    id: 'palm-villa',
    name: 'فيلا الواحة الخاصة',
    nameEn: 'Oasis Private Villas',
    city: 'الجيزة',
    cityEn: 'Giza',
    district: 'الشيخ زايد',
    districtEn: 'Sheikh Zayed',
    type: 'فيلات',
    typeEn: 'Villas',
    status: 'تحت التجهيز',
    statusEn: 'Under Prep',
    unitsCount: 4,
    occupancy: 75,
    monthlyRevenue: 124000,
    areaRange: '260 – 380 م²',
    areaRangeEn: '260 – 380 sqm',
    rentRange: '30,000 – 42,000 ج.م',
    rentRangeEn: '30,000 – 42,000 EGP',
    image: 'images/villa-courtyard.jpg',
    description: 'مجمع مصغر من فيلات سكنية بتصميم معماري دافئ وحمام سباحة وحدائق خاصة مع متابعة كاملة للصيانة والمصروفات.',
    descriptionEn: 'A boutique cluster of sandstone villas with reflecting pools and private gardens, tracked for expenses and owner payouts.',
    highlights: ['حديقة وحمام سباحة', 'خصوصية عالية', 'كشف حساب مفصل للمالك', 'عقود سنوية مرنة'],
    highlightsEn: ['Garden & Pool', 'High Privacy', 'Detailed Owner Statements', 'Flexible Annual Leases'],
  },
  {
    id: 'skyline-suites',
    name: 'مكاتب الأفق التنفيذية',
    nameEn: 'Skyline Executive Suites',
    city: 'الرياض',
    cityEn: 'Riyadh',
    district: 'حي العليا',
    districtEn: 'Al Olaya District',
    type: 'إداري وتجاري',
    typeEn: 'Commercial & Office',
    status: 'مؤجر بالكامل',
    statusEn: 'Fully Rented',
    unitsCount: 12,
    occupancy: 100,
    monthlyRevenue: 310000,
    areaRange: '90 – 180 م²',
    areaRangeEn: '90 – 180 sqm',
    rentRange: '21,000 – 34,000 ج.م',
    rentRangeEn: '21,000 – 34,000 EGP',
    image: 'images/executive-office.jpg',
    description: 'مساحات مكتبية تنفيذية بإطلالة بانورامية مجهزة للشركات الاستشارية ورواد الأعمال مع فواتير دورية تلقائية.',
    descriptionEn: 'Executive office suites with panoramic skyline views tailored for consultancies and founders, billed on automated schedules.',
    highlights: ['إطلالة بانورامية', 'غرف اجتماعات مشتركة', 'تقارير مالية شهرية', 'نسبة تحصيل 98%'],
    highlightsEn: ['Panoramic Views', 'Shared Meeting Rooms', 'Monthly Financial Reports', '98% Collection Rate'],
  },
  {
    id: 'terracotta-court',
    name: 'عمارات الديار — التجمع',
    nameEn: 'Al-Diyar Court — New Cairo',
    city: 'القاهرة',
    cityEn: 'Cairo',
    district: 'التجمع الخامس',
    districtEn: 'New Cairo — 5th Settlement',
    type: 'سكني',
    typeEn: 'Residential',
    status: 'متاح وحدات',
    statusEn: 'Units Available',
    unitsCount: 20,
    occupancy: 85,
    monthlyRevenue: 245000,
    areaRange: '120 – 175 م²',
    areaRangeEn: '120 – 175 sqm',
    rentRange: '11,500 – 16,500 ج.م',
    rentRangeEn: '11,500 – 16,500 EGP',
    image: 'images/architect-desk.jpg',
    description: 'مجموعة وحدات عصرية مدارة بالكامل عبر نظام عقارك — من توثيق العقود وحتى تسليم صافي الدخل لكل مالك.',
    descriptionEn: 'A modern residential cluster fully managed inside Aqarak — from digital lease setup to monthly owner payout delivery.',
    highlights: ['بوابة مستقلة للمستأجر', 'إيصالات قبض PDF', 'تذكير واتساب فوري', 'سجل نشاط كامل'],
    highlightsEn: ['Tenant Self-Service Portal', 'PDF Rent Receipts', 'Instant WhatsApp Reminders', 'Full Audit Log'],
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

export const DISTRICTS_MARQUEE_EN = [
  'New Cairo',
  'Sheikh Zayed',
  'Nasr City',
  'Maadi',
  'Heliopolis',
  'New Capital',
  'Al Olaya — Riyadh',
  'Jeddah Waterfront',
  'Al Khobar',
  'Dubai Marina',
]

export const TESTIMONIALS = [
  {
    name: 'م. طارق المنصوري',
    nameEn: 'Eng. Tarek El-Mansoury',
    role: 'مالك 3 عمارات بالتجمع الخامس',
    roleEn: 'Owner of 3 buildings in New Cairo',
    quote: 'قبل «عقارك» كنت أضيع ساعات كل شهر في مراجعة التحويلات وتكاليف الصيانة. الآن أفتح بوابة المالك وأشوف الصافي فوراً.',
    quoteEn: 'Before Aqarak I spent hours every month reconciling transfers and maintenance bills. Now I open the owner portal and see my exact net payout instantly.',
  },
  {
    name: 'أ. هالة الشريف',
    nameEn: 'Ms. Hala El-Sherif',
    role: 'مديرة مكتب إدارة أملاك — زايد',
    roleEn: 'Property Management Director — Zayed',
    quote: 'زرار تذكير واتساب وتوليد الدفعات التلقائي وفر علينا أكتر من نص شغل المتابعة اليومية وقلل التأخيرات بشكل واضح.',
    quoteEn: 'One-click WhatsApp reminders and automated rent schedules cut our daily follow-up workload in half and reduced late payments noticeably.',
  },
  {
    name: 'د. خالد عبد الرحمن',
    nameEn: 'Dr. Khaled Abdelrahman',
    role: 'مستثمر عقاري — مدينة نصر',
    roleEn: 'Real Estate Investor — Nasr City',
    quote: 'كشف الحساب الشهري الجاهز للطباعة خلى علاقتنا بالشركاء والمستأجرين واضحة ومحترفة جداً من غير أي خلافات.',
    quoteEn: 'Printable monthly owner statements made our reporting to partners and tenants crystal clear with zero disputes.',
  },
]
