export type OrderStatus = 'success' | 'failed' | 'pending';

export interface Order {
  id: string;
  studentName: string;
  courseName: string;
  phone: string;
  amount: number;
  date: string;
  status: OrderStatus;
  certificateIssued: boolean;
  certificateCode?: string;
}

export interface AcademySettings {
  name: string;
  courseTitle: string;
  coursePriceToman: number;
  telegramBotUrl: string;
  telegramBotHandle: string;
  managerPhone: string;
  whatsappUrl: string;
  telegramManagerUrl: string;
  email: string;
  instagram: string;
  instructorName: string;
  inPersonDuration: string;
  onlineDuration: string;
  baseStudentCount: number;
}

export const COURSE_IMAGES = {
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrDmeVgdZrVWijo-wTg8-pY3JNKhdZ03VEoY16_QlrikDchN0DKsufqROdw2qVUm1GGIiDWApt4pm1cghYeWYM00wLHI9oHaOMA3kDuFpdrpNLSdeV4EsTbS3CmmCFWAxmlhBNKfF8iuo-Vyhx5KOrQ5fsxp2FYQc3Nzcpt3TWEhPnsUvG8zMn92tm2nRLn-i-KyPvd6uKU5iFmVVNovE0nckNajaEWf_R04cexS1oAolaR68TtrYtOKC0vSW0prBw',
  shelving: 'https://lh3.googleusercontent.com/aida/ALJJyrCiY683rNBdnRUDZhzvQkTu1qYb1wwXuCiANuThukx4Rj-1Vhg_QjBgGaY5lRzZnYWXojPZjRV3dhoBSpm9HXbBLXHrAmE3t1AD9CA0KmFCpZOBd02hILyc1rw8g4mo6zuyiZvdiL3Sk9RvLNaQOL_Mj08amvyll1rypE6-T3YDv4VQsLogsRxbgLPQ6F0lpQa56Q-fPE9nJz9FNTcus4BXUAGt2Doca0pdTSnCBo2TMOCAgdf-d2DH-0Yo5_3LjOSZBrLi',
  prescription: 'https://lh3.googleusercontent.com/aida/ALJJyrDCXyKW_RWnSqo0oW1gneG7mYkbzrKnNQ_Y_WqW0o7eToW2CZep37g_IN207aE46QAa_ScXk4WiMIBB2MdHwMov__Y2GrD9t4X6Fw1SNPt5Y5F4dpfp4nvHKdNeVRkrGPaT2x8ivrVX9AuA7VuzJQDFoRAEB9yKgajer0my2E7zxTzJoksI3443nx1EOrcInvbEXE1PRjlfirP5ZXVJMbbJZBf6goTEfVcceEK1Fr4xPk_FrPu4XYa7YLMD9SNS9JsGmd8f',
  instructor: 'https://lh3.googleusercontent.com/aida/ALJJyrAHCdoS9OX1DevoHiljKAORV3Wxwxk7d2IE7av0XciH6UIfPb0G4rxrenxFiupEUg98AA0V-xK9UtGksRad12rUxR08PJun38x2Abkdl8YouObEBbvFojQDTgqCz8lPkqD9YzY8AAFNp0_fJ1KYRY9BBwRSemmWTAnVQMw4EMQnyVJedjrLRgutZ6n7bYsK3ZuUulZX1H5sYBxElQZp1Ng2HRbrnXSd_2vs2C36VWYg8ZuwdId1ZVbDRg',
} as const;

export const WHATSAPP_PREFILLED_QUERY =
  '?text=%D8%B3%D9%84%D8%A7%D9%85%D8%8C%20%D9%88%D9%82%D8%AA%20%D8%A8%D8%AE%DB%8C%D8%B1.%20%D8%A8%D8%B1%D8%A7%DB%8C%20%D8%AF%D8%B1%DB%8C%D8%A7%D9%81%D8%AA%20%D8%A7%D8%B7%D9%84%D8%A7%D8%B9%D8%A7%D8%AA%20%D8%A8%DB%8C%D8%B4%D8%AA%D8%B1%20%D8%AF%D8%B1%D8%A8%D8%A7%D8%B1%D9%87%20%D8%AF%D9%88%D8%B1%D9%87%20%D8%A2%D9%85%D9%88%D8%B2%D8%B4%20%D8%AA%DA%A9%D9%86%D8%B3%DB%8C%D9%86%20%D8%AF%D8%A7%D8%B1%D9%88%D8%AE%D8%A7%D9%86%D9%87%20%D9%BE%DB%8C%D8%A7%D9%85%20%D9%85%DB%8C%E2%80%8C%D8%AF%D9%87%D9%85.';

export const DEFAULT_SETTINGS: AcademySettings = {
  name: 'آموزشگاه روانشناسی نوین',
  courseTitle: 'دوره جامع تکنسین داروخانه',
  coursePriceToman: 3500000,
  telegramBotUrl: 'https://t.me/Packigmedicalbot',
  telegramBotHandle: '@Packigmedicalbot',
  managerPhone: '+98 939 780 9837',
  whatsappUrl: 'https://wa.me/989397809837',
  telegramManagerUrl: 'https://t.me/+989397809837',
  email: '',
  instagram: '',
  instructorName: 'آقای نعمتی',
  inPersonDuration: '۷ روز',
  onlineDuration: '۳۰ ساعت',
  baseStudentCount: 2042,
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'TG-10421',
    studentName: 'سارا محمدی',
    courseName: 'دوره جامع تکنسین داروخانه',
    phone: '09123456789',
    amount: 3500000,
    date: '۱۴۰۵/۰۹/۲۸',
    status: 'success',
    certificateIssued: false,
  },
  {
    id: 'TG-10422',
    studentName: 'امیرحسین رضایی',
    courseName: 'دوره جامع تکنسین داروخانه',
    phone: '09351122334',
    amount: 3500000,
    date: '۱۴۰۵/۰۹/۲۹',
    status: 'success',
    certificateIssued: false,
  },
  {
    id: 'TG-10423',
    studentName: 'مریم کریمی',
    courseName: 'دوره جامع تکنسین داروخانه',
    phone: '09197788990',
    amount: 3500000,
    date: '۱۴۰۵/۰۹/۳۰',
    status: 'failed',
    certificateIssued: false,
  },
  {
    id: 'TG-10424',
    studentName: 'محمدجواد حسینی',
    courseName: 'دوره جامع تکنسین داروخانه',
    phone: '09105544332',
    amount: 3500000,
    date: '۱۴۰۵/۰۹/۳۰',
    status: 'success',
    certificateIssued: true,
    certificateCode: 'NPA-1405-0842',
  },
];

export const SYLLABUS_ITEMS = [
  { icon: 'inventory_2', title: 'آموزش تخصصی قفسه‌چینی داروخانه' },
  { icon: 'prescriptions', title: 'آموزش نسخه‌خوانی' },
  { icon: 'medical_services', title: 'آموزش تکنسین داروخانه' },
  { icon: 'category', title: 'آشنایی با گروه‌های دارویی' },
  { icon: 'view_quilt', title: 'شناخت اصول چیدمان و دسته‌بندی داروها' },
  { icon: 'storefront', title: 'آشنایی با محیط کاری داروخانه' },
  { icon: 'support_agent', title: 'مهارت‌های ارتباط با مراجعه‌کنندگان' },
  { icon: 'warehouse', title: 'آشنایی با اصول نگهداری و انبارش دارو' },
];

export const IN_PERSON_FEATURES = [
  'آموزش نسخه‌خوانی',
  'آموزش تخصصی تکنسین داروخانه',
  'آموزش قفسه‌چینی داروخانه',
  'آموزش عملی و کاربردی',
  'آشنایی با مهارت‌های محیط داروخانه',
];

export const ONLINE_FEATURES = [
  'آموزش غیرحضوری',
  'محتوای آموزشی تکمیلی',
  'امکان مرور مجدد آموزش‌ها',
  'یادگیری در زمان مناسب',
];

export const INSTRUCTOR_HIGHLIGHTS = [
  { icon: 'school', title: 'مدرس تخصصی دوره تکنسین داروخانه' },
  { icon: 'diversity_3', title: 'تجربه آموزش بیش از ۲۰۰۰ دانشجو' },
  { icon: 'biotech', title: 'آموزش علمی و کاربردی' },
  { icon: 'clinical_notes', title: 'انتقال تجربیات و مهارت‌های موردنیاز محیط داروخانه' },
];

export const BENEFITS_ITEMS = [
  { icon: 'local_hospital', title: 'یادگیری مهارت‌های تخصصی داروخانه' },
  { icon: 'work_outline', title: 'افزایش آمادگی برای ورود به بازار کار' },
  { icon: 'fact_check', title: 'آشنایی با اصول نسخه‌خوانی' },
  { icon: 'shelves', title: 'یادگیری تخصصی قفسه‌چینی' },
  { icon: 'devices', title: 'آموزش حضوری و غیرحضوری' },
  { icon: 'psychology', title: 'بهره‌مندی از تجربه مدرس' },
];

export const STORAGE_KEYS = {
  orders: 'novin_academy_orders_v1',
  settings: 'novin_academy_settings_v1',
} as const;

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function formatToman(amount: number): string {
  const formatted = new Intl.NumberFormat('en-US').format(Math.max(0, Math.round(amount)));
  return `${toPersianDigits(formatted)} تومان`;
}

export function formatNumberFa(num: number): string {
  const formatted = new Intl.NumberFormat('en-US').format(Math.max(0, Math.round(num)));
  return toPersianDigits(formatted);
}

export function normalizeDigitsToEnglish(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
    .replace(/[^\d]/g, '');
}

export function getTelegramBotDeepLink(baseUrl: string): string {
  const trimmed = baseUrl.trim().replace(/\/+$/, '');
  if (!trimmed) return 'https://t.me/Packigmedicalbot?start=pharmacy_course';
  return trimmed.includes('?') ? trimmed : `${trimmed}?start=pharmacy_course`;
}

export function getWhatsappLink(baseUrl: string): string {
  const trimmed = baseUrl.trim();
  if (!trimmed) return `https://wa.me/989397809837${WHATSAPP_PREFILLED_QUERY}`;
  return trimmed.includes('?') ? trimmed : `${trimmed}${WHATSAPP_PREFILLED_QUERY}`;
}

export function getTelHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '');
  return `tel:${digits || '+989397809837'}`;
}

export function generateCertificateCode(): string {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `NPA-1405-${random}`;
}

export function loadOrders(): Order[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.orders);
    if (!raw) return INITIAL_ORDERS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed as Order[];
    return INITIAL_ORDERS;
  } catch {
    return INITIAL_ORDERS;
  }
}

export function loadSettings(): AcademySettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.settings);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return { ...DEFAULT_SETTINGS, ...parsed };
    }
    return DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}
