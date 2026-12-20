import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-6 right-6 sm:right-auto z-50 flex items-center justify-center gap-2 rounded-lg bg-warning text-on-warning px-4 py-2.5 font-label text-label-sm shadow-lg"
    >
      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
        wifi_off
      </span>
      <span>حالت آفلاین — نسخه ذخیره‌شده اپلیکیشن نمایش داده می‌شود.</span>
    </div>
  );
}
