import { FormEvent, useMemo, useState } from 'react';
import {
  AcademySettings,
  DEFAULT_SETTINGS,
  Order,
  OrderStatus,
  formatNumberFa,
  formatToman,
  generateCertificateCode,
  normalizeDigitsToEnglish,
  toPersianDigits,
} from '../data/academyData';
import { PWAInstallButton } from './PWAInstallButton';

type AdminTab = 'orders' | 'certificates' | 'settings';

interface AdminDashboardProps {
  settings: AcademySettings;
  orders: Order[];
  onSaveSettings: (next: AcademySettings) => void;
  onAddOrder: (order: Omit<Order, 'id' | 'certificateIssued'>) => Order;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onMarkCertificateIssued: (orderId: string, certificateCode: string) => void;
  onDeleteOrder: (orderId: string) => void;
  onBackToSite: () => void;
}

const STATUS_META: Record<
  OrderStatus,
  { label: string; badgeClass: string }
> = {
  success: {
    label: 'پرداخت موفق',
    badgeClass: 'bg-light-surface-variant text-light-primary',
  },
  pending: {
    label: 'در انتظار بررسی',
    badgeClass: 'bg-gold-soft text-light-tertiary',
  },
  failed: {
    label: 'پرداخت ناموفق',
    badgeClass: 'bg-light-error-container text-light-on-error-container',
  },
};

export function AdminDashboard({
  settings,
  orders,
  onSaveSettings,
  onAddOrder,
  onUpdateOrderStatus,
  onMarkCertificateIssued,
  onDeleteOrder,
  onBackToSite,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('orders');

  // Orders tab state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newAmount, setNewAmount] = useState(String(settings.coursePriceToman));
  const [newStatus, setNewStatus] = useState<OrderStatus>('success');
  const [newOrderError, setNewOrderError] = useState('');

  // Certificate tab state
  const paidOrders = useMemo(
    () => orders.filter((o) => o.status === 'success'),
    [orders]
  );
  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    paidOrders[0]?.id ?? ''
  );
  const [certStudentName, setCertStudentName] = useState(
    paidOrders[0]?.studentName ?? 'سارا محمدی'
  );
  const [certCode, setCertCode] = useState(
    paidOrders[0]?.certificateCode ?? 'NPA-1405-0843'
  );
  const [certDate, setCertDate] = useState('۱۴۰۵/۰۹/۳۰');
  const [certApproved, setCertApproved] = useState(true);
  const [certFeedback, setCertFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Settings tab state
  const [draftSettings, setDraftSettings] = useState<AcademySettings>(settings);
  const [priceInput, setPriceInput] = useState(
    toPersianDigits(
      new Intl.NumberFormat('en-US').format(settings.coursePriceToman)
    )
  );
  const [settingsSavedMsg, setSettingsSavedMsg] = useState<string | null>(null);

  // Dynamic KPIs
  const totalRevenue = useMemo(
    () =>
      orders
        .filter((o) => o.status === 'success')
        .reduce((sum, o) => sum + o.amount, 0),
    [orders]
  );
  const successfulCount = paidOrders.length;
  const totalStudents = settings.baseStudentCount + successfulCount;
  const readyCertificatesCount = useMemo(
    () =>
      orders.filter((o) => o.status === 'success' && !o.certificateIssued)
        .length,
    [orders]
  );

  // Filtered Orders
  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const matchStatus =
        statusFilter === 'all' || order.status === statusFilter;
      const matchQuery =
        !q ||
        order.studentName.toLowerCase().includes(q) ||
        order.id.toLowerCase().includes(q) ||
        order.phone.includes(q) ||
        order.courseName.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [orders, searchQuery, statusFilter]);

  const handleOpenCertificateForOrder = (order: Order) => {
    setSelectedOrderId(order.id);
    setCertStudentName(order.studentName);
    setCertCode(order.certificateCode || generateCertificateCode());
    setCertApproved(true);
    setCertFeedback(null);
    setActiveTab('certificates');
  };

  const handleSelectOrderInCertTab = (orderId: string) => {
    setSelectedOrderId(orderId);
    setCertFeedback(null);
    const found = orders.find((o) => o.id === orderId);
    if (found) {
      setCertStudentName(found.studentName);
      setCertCode(found.certificateCode || generateCertificateCode());
    }
  };

  const handleAddOrderSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = newStudentName.trim();
    if (!cleanName) {
      setNewOrderError('لطفاً نام و نام خانوادگی هنرجو را وارد کنید.');
      return;
    }
    const numericAmount = Number(normalizeDigitsToEnglish(newAmount)) || settings.coursePriceToman;
    const created = onAddOrder({
      studentName: cleanName,
      courseName: settings.courseTitle,
      phone: newPhone.trim() || '09000000000',
      amount: numericAmount,
      date: '۱۴۰۵/۰۹/۳۰',
      status: newStatus,
    });
    setNewStudentName('');
    setNewPhone('');
    setNewAmount(String(settings.coursePriceToman));
    setNewStatus('success');
    setNewOrderError('');
    setShowNewOrderModal(false);
    if (created.status === 'success' && !selectedOrderId) {
      setSelectedOrderId(created.id);
      setCertStudentName(created.studentName);
    }
  };

  const handleIssueAndPrint = (shouldPrint: boolean) => {
    if (!certApproved) {
      setCertFeedback({
        type: 'error',
        text: 'ابتدا تکمیل دوره حضوری و غیرحضوری هنرجو را تأیید کنید.',
      });
      return;
    }
    if (!certStudentName.trim()) {
      setCertFeedback({
        type: 'error',
        text: 'لطفاً نام و نام خانوادگی دانشجو را وارد کنید.',
      });
      return;
    }
    const finalCode = certCode.trim() || generateCertificateCode();
    setCertCode(finalCode);

    if (selectedOrderId) {
      onMarkCertificateIssued(selectedOrderId, finalCode);
    }

    setCertFeedback({
      type: 'success',
      text: shouldPrint
        ? 'گواهینامه ثبت شد. پنجره چاپ و ذخیره PDF در حال باز شدن است.'
        : 'صدور گواهینامه در سابقه هنرجو با موفقیت ثبت شد.',
    });

    if (shouldPrint) {
      setTimeout(() => window.print(), 120);
    }
  };

  const handleSettingsSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(normalizeDigitsToEnglish(priceInput));
    const finalSettings: AcademySettings = {
      ...draftSettings,
      name: draftSettings.name.trim() || DEFAULT_SETTINGS.name,
      coursePriceToman:
        parsedPrice > 0 ? parsedPrice : DEFAULT_SETTINGS.coursePriceToman,
      telegramBotHandle: (() => {
        const match = draftSettings.telegramBotUrl.match(/t\.me\/([A-Za-z0-9_]+)/i);
        return match ? `@${match[1]}` : draftSettings.telegramBotHandle;
      })(),
    };
    onSaveSettings(finalSettings);
    setDraftSettings(finalSettings);
    setPriceInput(
      toPersianDigits(
        new Intl.NumberFormat('en-US').format(finalSettings.coursePriceToman)
      )
    );
    setSettingsSavedMsg('تنظیمات با موفقیت ذخیره شد و در صفحه اصلی وب‌سایت اعمال گردید.');
    setTimeout(() => setSettingsSavedMsg(null), 4000);
  };

  const handleResetSettings = () => {
    setDraftSettings(DEFAULT_SETTINGS);
    setPriceInput(
      toPersianDigits(
        new Intl.NumberFormat('en-US').format(DEFAULT_SETTINGS.coursePriceToman)
      )
    );
    onSaveSettings(DEFAULT_SETTINGS);
    setSettingsSavedMsg('تنظیمات به مقادیر پیش‌فرض بازگردانده شد.');
    setTimeout(() => setSettingsSavedMsg(null), 3500);
  };

  const navItems: { id: AdminTab; icon: string; label: string }[] = [
    { id: 'orders', icon: 'receipt_long', label: 'سفارش‌ها و پرداخت‌ها' },
    { id: 'certificates', icon: 'workspace_premium', label: 'هنرجویان و صدور مدرک' },
    { id: 'settings', icon: 'tune', label: 'تنظیمات ربات و آموزشگاه' },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-background text-light-on-background">
      {/* Persistent Admin Sidebar */}
      <aside className="w-full lg:w-72 bg-navy text-on-navy shrink-0 flex flex-col justify-between p-gutter-lg border-l border-gold/20">
        <div className="flex flex-col gap-gutter-xl">
          <div className="flex items-center gap-gutter-sm pb-gutter-md border-b border-light-outline/30">
            <div className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                admin_panel_settings
              </span>
            </div>
            <div className="min-w-0">
              <p className="font-title text-title-md text-on-navy truncate">پنل مدیریت</p>
              <p className="font-label text-label-sm text-gold truncate">{settings.name}</p>
            </div>
          </div>

          <nav aria-label="منوی پنل مدیریت" className="flex flex-col gap-2">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-gutter-sm px-4 py-3 rounded text-right transition-colors duration-state-change whitespace-nowrap ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-surface-container-high hover:bg-navy-soft'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="font-label text-label-lg">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-gutter-lg mt-6 lg:mt-0 border-t border-light-outline/30 flex flex-col gap-gutter-sm">
          <PWAInstallButton variant="sidebar" />
          <button
            type="button"
            onClick={onBackToSite}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-4 py-2.5 rounded border border-gold/40 text-gold-soft hover:bg-navy-soft transition-colors duration-state-change whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
            <span className="font-label text-label-md">بازگشت به وب‌سایت</span>
          </button>
        </div>
      </aside>

      {/* Main Dashboard Content */}
      <main className="flex-1 min-w-0 p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-xl">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-gutter-md bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-md">
          <div>
            <h1 className="font-headline text-headline-md text-navy">
              داشبورد مدیریت {settings.name}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              مدیریت سفارش‌های ربات تلگرام، وضعیت پرداخت، هنرجویان و صدور مدرک پایان دوره
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm whitespace-nowrap">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                lock
              </span>
              <span>ذخیره‌سازی محلی پنل (پیش‌نمایش تعاملی)</span>
            </span>
          </div>
        </header>

        {/* Security Notice Banner */}
        <div className="bg-gold-soft border border-gold/50 rounded-lg p-gutter-md flex items-start gap-gutter-md">
          <span className="material-symbols-outlined text-light-tertiary text-title-lg shrink-0 mt-0.5" aria-hidden="true">
            shield
          </span>
          <div>
            <p className="font-title text-title-md text-navy">
              معماری امن بک‌اند و اتصال به ربات تلگرام
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              توکن ربات تلگرام (
              <span dir="ltr" className="font-mono text-navy">
                {settings.telegramBotHandle}
              </span>
              )، کلیدهای سرویس و تأیید اعتبار تراکنش‌های درگاه پرداخت در سمت سرور نگهداری می‌شوند و هرگز در کد فرانت‌اند قرار نمی‌گیرند. تغییرات این پنل در حافظه مرورگر ذخیره می‌شود و بلافاصله روی وب‌سایت اعمال می‌گردد.
            </p>
          </div>
        </div>

        {/* KPI Summary Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">
              فروش تاییدشده دوره
            </span>
            <p className="font-headline text-headline-md text-light-primary tabular-nums">
              {formatToman(totalRevenue)}
            </p>
          </article>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">
              سفارش‌های موفق
            </span>
            <p className="font-headline text-headline-md text-navy tabular-nums">
              {toPersianDigits(successfulCount)} سفارش
            </p>
          </article>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">
              تعداد کل هنرجویان
            </span>
            <p className="font-headline text-headline-md text-navy tabular-nums">
              {formatNumberFa(totalStudents)} هنرجو
            </p>
          </article>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">
              مدارک آماده صدور
            </span>
            <p className="font-headline text-headline-md text-light-tertiary tabular-nums">
              {toPersianDigits(readyCertificatesCount)} مدرک
            </p>
          </article>
        </section>

        {/* TAB 1: Orders & Payments */}
        {activeTab === 'orders' && (
          <section className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <h2 className="font-title text-title-lg text-navy">
                مدیریت سفارش‌ها و سوابق پرداخت ربات تلگرام
              </h2>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجوی نام هنرجو یا شناسه..."
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md px-3 py-2 focus:border-light-primary focus:outline-none"
                />
                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as 'all' | OrderStatus)
                  }
                  aria-label="فیلتر وضعیت سفارش"
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md px-3 py-2 focus:border-light-primary focus:outline-none"
                >
                  <option value="all">همه سفارش‌ها</option>
                  <option value="success">پرداخت موفق</option>
                  <option value="pending">در انتظار بررسی</option>
                  <option value="failed">پرداخت ناموفق</option>
                </select>
                <button
                  type="button"
                  onClick={() => setShowNewOrderModal((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 bg-light-primary text-light-on-primary px-4 py-2 rounded font-label text-label-md hover:bg-pharmacy-green transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {showNewOrderModal ? 'close' : 'add'}
                  </span>
                  <span>{showNewOrderModal ? 'بستن فرم' : 'ثبت سفارش جدید'}</span>
                </button>
              </div>
            </div>

            {/* Inline New Order Form */}
            {showNewOrderModal && (
              <form
                onSubmit={handleAddOrderSubmit}
                className="bg-light-surface-container-lowest border border-gold/60 rounded-lg p-gutter-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-end"
              >
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-navy">نام هنرجو *</span>
                  <input
                    type="text"
                    value={newStudentName}
                    onChange={(e) => {
                      setNewStudentName(e.target.value);
                      if (newOrderError) setNewOrderError('');
                    }}
                    placeholder="مثلاً: رضا کریمی"
                    className="rounded border border-light-outline-variant bg-light-background px-3 py-2 text-body-md focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-navy">شماره تماس</span>
                  <input
                    type="tel"
                    dir="ltr"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="0912..."
                    className="rounded border border-light-outline-variant bg-light-background px-3 py-2 font-mono text-mono-md focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-navy">مبلغ (تومان)</span>
                  <input
                    type="text"
                    dir="ltr"
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    className="rounded border border-light-outline-variant bg-light-background px-3 py-2 font-mono text-mono-md focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-navy">وضعیت پرداخت</span>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as OrderStatus)}
                    className="rounded border border-light-outline-variant bg-light-background px-3 py-2 text-body-md focus:border-light-primary focus:outline-none"
                  >
                    <option value="success">پرداخت موفق</option>
                    <option value="pending">در انتظار بررسی</option>
                    <option value="failed">پرداخت ناموفق</option>
                  </select>
                </label>
                <button
                  type="submit"
                  className="bg-navy text-on-navy px-4 py-2 rounded font-label text-label-md hover:bg-navy-soft transition-colors duration-state-change whitespace-nowrap h-[42px]"
                >
                  افزودن سفارش
                </button>
                {newOrderError && (
                  <p className="sm:col-span-2 lg:col-span-5 font-label text-label-sm text-light-error">
                    {newOrderError}
                  </p>
                )}
              </form>
            )}

            {/* Orders Table */}
            <div className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant/60">
                  <tr>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-navy whitespace-nowrap">
                      شناسه سفارش
                    </th>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-navy whitespace-nowrap">
                      نام هنرجو
                    </th>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-navy whitespace-nowrap">
                      دوره خریداری‌شده
                    </th>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-navy whitespace-nowrap">
                      مبلغ
                    </th>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-navy whitespace-nowrap">
                      تاریخ ثبت
                    </th>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-navy whitespace-nowrap">
                      وضعیت پرداخت
                    </th>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-navy whitespace-nowrap">
                      عملیات
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant/40">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-gutter-md py-10 text-center">
                        <div className="flex flex-col items-center gap-3">
                          <span className="material-symbols-outlined text-[36px] text-light-outline" aria-hidden="true">
                            search_off
                          </span>
                          <p className="font-body text-body-md text-light-on-surface-variant">
                            هیچ سفارشی با فیلتر فعلی پیدا نشد.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setSearchQuery('');
                              setStatusFilter('all');
                            }}
                            className="px-4 py-1.5 rounded border border-light-outline-variant font-label text-label-sm text-navy hover:bg-light-surface-container-low"
                          >
                            پاک کردن فیلترها
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => {
                      const meta = STATUS_META[order.status];
                      return (
                        <tr
                          key={order.id}
                          className="hover:bg-light-surface-container-low/60 transition-colors duration-state-change"
                        >
                          <td className="px-gutter-md py-3 font-mono text-mono-md text-navy whitespace-nowrap" dir="ltr">
                            {order.id}
                          </td>
                          <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface whitespace-nowrap">
                            <div>{order.studentName}</div>
                            <div dir="ltr" className="font-mono text-label-sm text-light-on-surface-variant text-right">
                              {order.phone}
                            </div>
                          </td>
                          <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface whitespace-nowrap">
                            {order.courseName}
                          </td>
                          <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface tabular-nums whitespace-nowrap">
                            {formatToman(order.amount)}
                          </td>
                          <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
                            {order.date}
                          </td>
                          <td className="px-gutter-md py-3 whitespace-nowrap">
                            <select
                              aria-label={`تغییر وضعیت سفارش ${order.id}`}
                              value={order.status}
                              onChange={(e) =>
                                onUpdateOrderStatus(
                                  order.id,
                                  e.target.value as OrderStatus
                                )
                              }
                              className={`px-2.5 py-1 rounded-full font-label text-label-sm border-0 cursor-pointer focus:outline-none ${meta.badgeClass}`}
                            >
                              <option value="success">پرداخت موفق</option>
                              <option value="pending">در انتظار بررسی</option>
                              <option value="failed">پرداخت ناموفق</option>
                            </select>
                          </td>
                          <td className="px-gutter-md py-3 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              {order.status === 'success' && (
                                <button
                                  type="button"
                                  onClick={() => handleOpenCertificateForOrder(order)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-light-primary/30 text-light-primary hover:bg-light-surface-variant font-label text-label-sm transition-colors"
                                >
                                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                                    workspace_premium
                                  </span>
                                  <span>{order.certificateIssued ? 'مشاهده مدرک' : 'صدور مدرک'}</span>
                                </button>
                              )}
                              <button
                                type="button"
                                aria-label={`حذف سفارش ${order.id}`}
                                onClick={() => onDeleteOrder(order.id)}
                                className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant hover:bg-light-error-container hover:text-light-on-error-container transition-colors"
                              >
                                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                                  delete
                                </span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 2: Students & PDF Certificate Issuance */}
        {activeTab === 'certificates' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-navy">صدور مدرک پایان دوره</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                صدور مدرک فقط پس از تأیید تکمیل دوره توسط مدیر انجام می‌شود.
              </p>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-navy">انتخاب از هنرجویان تاییدشده</span>
                <select
                  value={selectedOrderId}
                  onChange={(e) => handleSelectOrderInCertTab(e.target.value)}
                  className="rounded border border-light-outline-variant bg-light-background text-body-md px-3 py-2 focus:border-light-primary focus:outline-none"
                >
                  <option value="">ورود دستی نام دانشجو</option>
                  {paidOrders.map((order) => (
                    <option key={order.id} value={order.id}>
                      {order.studentName} ({order.id}){order.certificateIssued ? ' — صادرشده' : ''}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-navy">نام و نام خانوادگی دانشجو</span>
                <input
                  type="text"
                  value={certStudentName}
                  onChange={(e) => setCertStudentName(e.target.value)}
                  className="rounded border border-light-outline-variant bg-light-background text-body-md px-3 py-2 focus:border-light-primary focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-navy">شماره گواهینامه</span>
                  <input
                    type="text"
                    dir="ltr"
                    value={certCode}
                    onChange={(e) => setCertCode(e.target.value)}
                    className="rounded border border-light-outline-variant bg-light-background font-mono text-mono-md px-3 py-2 focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-navy">تاریخ صدور</span>
                  <input
                    type="text"
                    value={certDate}
                    onChange={(e) => setCertDate(e.target.value)}
                    className="rounded border border-light-outline-variant bg-light-background text-body-md tabular-nums px-3 py-2 focus:border-light-primary focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={certApproved}
                  onChange={(e) => setCertApproved(e.target.checked)}
                  className="rounded text-light-primary focus:ring-light-primary w-4 h-4"
                />
                <span className="font-label text-label-md text-navy">
                  تأیید تکمیل {settings.inPersonDuration} حضوری و {settings.onlineDuration} غیرحضوری
                </span>
              </label>

              <div className="flex flex-col sm:flex-row gap-gutter-sm pt-2">
                <button
                  type="button"
                  onClick={() => handleIssueAndPrint(true)}
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3 rounded hover:bg-pharmacy-green transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    picture_as_pdf
                  </span>
                  <span className="font-label text-label-lg">صدور و دانلود مدرک PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleIssueAndPrint(false)}
                  className="inline-flex items-center justify-center gap-1.5 border border-light-outline-variant bg-light-surface-container-low text-navy px-4 py-3 rounded hover:bg-light-surface-container-high transition-colors whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    check
                  </span>
                  <span className="font-label text-label-md">ثبت صدور</span>
                </button>
              </div>

              {certFeedback && (
                <p
                  className={`font-label text-label-sm ${
                    certFeedback.type === 'error'
                      ? 'text-light-error'
                      : 'text-light-primary'
                  }`}
                >
                  {certFeedback.text}
                </p>
              )}
            </div>

            {/* Live Printable Certificate Preview */}
            <div
              id="printable-certificate"
              className="lg:col-span-7 bg-light-surface-container-lowest border-4 border-gold/60 rounded-xl p-gutter-xl shadow-md flex flex-col justify-between gap-gutter-lg text-center min-h-[430px]"
            >
              <div className="flex flex-col items-center gap-2 border-b border-light-outline-variant/50 pb-gutter-md">
                <span className="material-symbols-outlined text-headline-lg text-light-primary" aria-hidden="true">
                  workspace_premium
                </span>
                <h3 className="font-headline text-headline-md text-navy">
                  گواهینامه پایان دوره تخصصی
                </h3>
                <p className="font-label text-label-lg text-light-primary">{settings.name}</p>
                <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  شماره گواهینامه:{' '}
                  <span dir="ltr" className="font-mono text-navy">
                    {certCode || '—'}
                  </span>
                  {' · '}
                  تاریخ صدور: {certDate}
                </p>
              </div>

              <div className="flex flex-col gap-3 py-6">
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  بدین‌وسیله گواهی می‌شود سرکار خانم / جناب آقای
                </p>
                <p className="font-headline text-headline-lg text-navy">
                  {certStudentName.trim() || 'نام دانشجو'}
                </p>
                <p className="font-body text-body-lg text-light-on-surface-variant max-w-xl mx-auto text-pretty">
                  دوره جامع{' '}
                  <strong className="text-navy">
                    آموزش تکنسین داروخانه، نسخه‌خوانی و قفسه‌چینی داروخانه
                  </strong>{' '}
                  ({settings.inPersonDuration} حضوری و {settings.onlineDuration} غیرحضوری) را با موفقیت به پایان رسانده‌اند.
                </p>
              </div>

              <div className="flex items-center justify-between pt-gutter-md border-t border-light-outline-variant/50">
                <div className="text-right">
                  <p className="font-label text-label-sm text-light-on-surface-variant">مدرس دوره</p>
                  <p className="font-title text-title-md text-navy">{settings.instructorName}</p>
                </div>
                <div className="w-32 h-16 rounded border border-dashed border-gold flex items-center justify-center text-center p-2">
                  <span className="font-label text-label-sm text-light-tertiary">
                    جایگاه مهر و امضای مدیر
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 3: Academy & Bot Settings */}
        {activeTab === 'settings' && (
          <section className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-xl">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-6">
              <div>
                <h2 className="font-title text-title-lg text-navy">
                  تنظیمات آموزشگاه، لینک ربات و راه‌های ارتباطی
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  هر تغییری پس از ذخیره، به‌صورت لحظه‌ای در صفحه اصلی وب‌سایت اعمال می‌شود.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSettingsSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md"
            >
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-navy">نام مجموعه</span>
                <input
                  type="text"
                  value={draftSettings.name}
                  onChange={(e) =>
                    setDraftSettings((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="rounded border border-light-outline-variant bg-light-background text-body-md px-3 py-2 focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-navy">قیمت دوره (تومان)</span>
                <input
                  type="text"
                  value={priceInput}
                  onChange={(e) => setPriceInput(e.target.value)}
                  className="rounded border border-light-outline-variant bg-light-background text-body-md tabular-nums px-3 py-2 focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-navy">لینک ربات ثبت‌نام تلگرام</span>
                <input
                  type="url"
                  dir="ltr"
                  value={draftSettings.telegramBotUrl}
                  onChange={(e) =>
                    setDraftSettings((prev) => ({
                      ...prev,
                      telegramBotUrl: e.target.value,
                    }))
                  }
                  className="rounded border border-light-outline-variant bg-light-background font-mono text-mono-md px-3 py-2 focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-navy">شماره تماس مدیر</span>
                <input
                  type="tel"
                  dir="ltr"
                  value={draftSettings.managerPhone}
                  onChange={(e) =>
                    setDraftSettings((prev) => ({
                      ...prev,
                      managerPhone: e.target.value,
                    }))
                  }
                  className="rounded border border-light-outline-variant bg-light-background font-mono text-mono-md px-3 py-2 focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-navy">لینک واتساپ مدیر</span>
                <input
                  type="url"
                  dir="ltr"
                  value={draftSettings.whatsappUrl}
                  onChange={(e) =>
                    setDraftSettings((prev) => ({
                      ...prev,
                      whatsappUrl: e.target.value,
                    }))
                  }
                  className="rounded border border-light-outline-variant bg-light-background font-mono text-mono-md px-3 py-2 focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-navy">لینک تلگرام مدیر</span>
                <input
                  type="url"
                  dir="ltr"
                  value={draftSettings.telegramManagerUrl}
                  onChange={(e) =>
                    setDraftSettings((prev) => ({
                      ...prev,
                      telegramManagerUrl: e.target.value,
                    }))
                  }
                  className="rounded border border-light-outline-variant bg-light-background font-mono text-mono-md px-3 py-2 focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-navy">ایمیل آموزشگاه (قابل تنظیم)</span>
                <input
                  type="email"
                  dir="ltr"
                  placeholder="info@novin-academy.ir"
                  value={draftSettings.email}
                  onChange={(e) =>
                    setDraftSettings((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="rounded border border-light-outline-variant bg-light-background font-mono text-mono-md px-3 py-2 focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-navy">آدرس اینستاگرام (قابل تنظیم)</span>
                <input
                  type="text"
                  dir="ltr"
                  placeholder="@novin_pharmacy_academy"
                  value={draftSettings.instagram}
                  onChange={(e) =>
                    setDraftSettings((prev) => ({
                      ...prev,
                      instagram: e.target.value,
                    }))
                  }
                  className="rounded border border-light-outline-variant bg-light-background font-mono text-mono-md px-3 py-2 focus:border-light-primary focus:outline-none"
                />
              </label>

              <div className="md:col-span-2 pt-4 flex flex-wrap items-center gap-gutter-md">
                <button
                  type="submit"
                  className="inline-flex items-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-xl py-3 rounded hover:bg-pharmacy-green transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    save
                  </span>
                  <span className="font-label text-label-lg">ذخیره تغییرات</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetSettings}
                  className="inline-flex items-center gap-gutter-sm border border-light-outline-variant bg-light-surface-container-low text-navy px-gutter-lg py-3 rounded hover:bg-light-surface-container-high transition-colors whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    restart_alt
                  </span>
                  <span className="font-label text-label-md">بازگردانی پیش‌فرض</span>
                </button>
                {settingsSavedMsg && (
                  <p className="font-label text-label-md text-light-primary">
                    {settingsSavedMsg}
                  </p>
                )}
              </div>
            </form>
          </section>
        )}
      </main>
    </div>
  );
}
