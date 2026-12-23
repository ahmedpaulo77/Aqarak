export function formatMoney(value: number) {
  return `${Math.round(value || 0).toLocaleString('en-US')} ج.م`
}

export function formatDate(value?: string | Date | null) {
  if (!value) return '—'
  const d = new Date(value)
  if (isNaN(d.getTime())) return '—'
  return d.toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' })
}

export function buildWhatsAppLink(phone: string, message: string) {
  const digits = phone.replace(/\D/g, '')
  const intl = digits.startsWith('0') ? `20${digits.slice(1)}` : digits
  return `https://wa.me/${intl}?text=${encodeURIComponent(message)}`
}

export const UNIT_TYPE_LABELS: Record<string, string> = {
  APARTMENT: 'شقة',
  OFFICE: 'مكتب إداري',
  SHOP: 'محل تجاري',
  VILLA: 'فيلا',
}

export const UNIT_STATUS_META: Record<string, { label: string; badge: string }> = {
  RENTED: { label: 'مؤجرة', badge: 'badge-success' },
  AVAILABLE: { label: 'شاغرة', badge: 'badge-info' },
  MAINTENANCE: { label: 'صيانة', badge: 'badge-warning' },
}

export const PAYMENT_STATUS_META: Record<string, { label: string; badge: string }> = {
  PAID: { label: 'مدفوع', badge: 'badge-success' },
  PENDING: { label: 'مستحق', badge: 'badge-info' },
  OVERDUE: { label: 'متأخر', badge: 'badge-danger' },
  UNDER_REVIEW: { label: 'قيد المراجعة', badge: 'badge-warning' },
}

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  CASH: 'نقدي (كاش)',
  BANK_TRANSFER: 'تحويل بنكي',
  INSTAPAY: 'إنستاباي',
  CARD: 'بطاقة بنكية',
}

export const MAINT_CATEGORY_LABELS: Record<string, string> = {
  PLUMBING: 'سباكة',
  ELECTRICAL: 'كهرباء',
  AC: 'تكييف',
  CARPENTRY: 'نجارة وأبواب',
  OTHER: 'أخرى',
}

export const MAINT_STATUS_META: Record<string, { label: string; badge: string }> = {
  OPEN: { label: 'جديد', badge: 'badge-danger' },
  IN_PROGRESS: { label: 'قيد التنفيذ', badge: 'badge-warning' },
  RESOLVED: { label: 'تم الإصلاح', badge: 'badge-success' },
}

export const ROLE_LABELS: Record<string, string> = {
  ADMIN: 'مدير المكتب',
  OWNER: 'مالك عقار',
  TENANT: 'مستأجر',
}
