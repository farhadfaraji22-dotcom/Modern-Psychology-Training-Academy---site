import { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'hero' | 'sidebar' | 'menu' | 'section';
  onAction?: () => void;
}

export function PWAInstallButton({
  variant = 'hero',
  onAction,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, isInAppBrowser, install } =
    usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) {
        onAction?.();
      }
      return;
    }
    setShowGuide(true);
  };

  const buttonClasses = (() => {
    switch (variant) {
      case 'sidebar':
        return 'w-full inline-flex items-center justify-center gap-gutter-sm px-4 py-2.5 rounded bg-gold text-on-gold hover:bg-gold-soft transition-colors duration-state-change whitespace-nowrap font-label text-label-md';
      case 'menu':
        return 'w-full flex items-center gap-2 py-2.5 text-right font-label text-label-lg text-navy border-b border-light-outline-variant/30';
      case 'section':
        return 'inline-flex items-center justify-center gap-gutter-sm bg-navy text-on-navy border border-gold/50 px-gutter-xl py-3.5 rounded shadow-sm hover:bg-navy-soft transition-colors duration-state-change whitespace-nowrap font-label text-label-lg';
      case 'hero':
      default:
        return 'inline-flex items-center justify-center gap-gutter-sm bg-navy-soft text-gold-soft border border-gold/50 px-gutter-lg py-3.5 rounded hover:bg-navy transition-colors duration-state-change whitespace-nowrap font-label text-label-lg';
    }
  })();

  const label = isInstallable
    ? 'نصب مستقیم اپلیکیشن'
    : 'نصب روی گوشی (بدون گوگل پلی)';

  return (
    <>
      <button type="button" onClick={handleClick} className={buttonClasses}>
        <span
          className="material-symbols-outlined text-title-md shrink-0"
          aria-hidden="true"
        >
          download_for_offline
        </span>
        <span>{variant === 'sidebar' ? 'نصب اپلیکیشن مدیریت' : label}</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/70 p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-light-surface-container-lowest border-2 border-gold/50 p-gutter-xl shadow-xl text-right flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  id="pwa-guide-title"
                  className="font-headline text-title-lg text-navy"
                >
                  نصب مستقیم روی گوشی
                </h3>
                <p className="font-label text-label-sm text-light-primary mt-0.5">
                  سبک، سریع و سازگار با اندروید ۷ و مدل‌های قدیمی — بدون نیاز به گوگل پلی
                </p>
              </div>
              <button
                type="button"
                aria-label="بستن راهنما"
                onClick={() => setShowGuide(false)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-navy hover:bg-light-surface-container-high shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {isInAppBrowser && (
              <div className="rounded-md bg-gold-soft border border-gold/50 p-3 text-body-md text-navy">
                <strong className="font-title">نکته مهم:</strong> اگر این صفحه را
                از داخل تلگرام، واتساپ یا اینستاگرام باز کرده‌اید، ابتدا از منوی
                بالا گزینه{' '}
                <span dir="ltr" className="font-mono text-label-md">
                  Open in Chrome
                </span>{' '}
                (باز کردن در کروم) را بزنید.
              </div>
            )}

            {isIOS ? (
              <ol className="flex flex-col gap-3 font-body text-body-md text-light-on-surface">
                <li className="flex items-start gap-2.5 bg-light-surface-container-low p-3 rounded-md">
                  <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-sm shrink-0">
                    ۱
                  </span>
                  <span>
                    در پایین مرورگر Safari روی دکمه{' '}
                    <strong>اشتراک‌گذاری (Share)</strong> بزنید.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 bg-light-surface-container-low p-3 rounded-md">
                  <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-sm shrink-0">
                    ۲
                  </span>
                  <span>
                    گزینه <strong>Add to Home Screen</strong> (افزودن به صفحه
                    اصلی) را انتخاب کنید.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 bg-light-surface-container-low p-3 rounded-md">
                  <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-sm shrink-0">
                    ۳
                  </span>
                  <span>
                    در بالا روی <strong>Add</strong> بزنید تا آیکون{' '}
                    <strong>نوین فارما</strong> روی گوشی نصب شود.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="flex flex-col gap-3 font-body text-body-md text-light-on-surface">
                <li className="flex items-start gap-2.5 bg-light-surface-container-low p-3 rounded-md">
                  <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-sm shrink-0">
                    ۱
                  </span>
                  <span>
                    در مرورگر <strong>Chrome</strong> یا مرورگر سامسونگ، روی
                    دکمه <strong>منو (⋮)</strong> در گوشه بالا بزنید.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 bg-light-surface-container-low p-3 rounded-md">
                  <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-sm shrink-0">
                    ۲
                  </span>
                  <span>
                    گزینه <strong>«نصب اپلیکیشن»</strong> یا{' '}
                    <strong>«افزودن به صفحه اصلی» (Add to Home screen)</strong>{' '}
                    را لمس کنید.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 bg-light-surface-container-low p-3 rounded-md">
                  <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-sm shrink-0">
                    ۳
                  </span>
                  <span>
                    روی <strong>نصب / افزودن</strong> بزنید؛ اپلیکیشن با حجم
                    بسیار کم (کمتر از ۱ مگابایت) بدون نیاز به فروشگاه پلی روی
                    اندروید ۷ و گوشی‌های قدیمی‌تر هم روان اجرا می‌شود.
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-pharmacy-green transition-colors"
            >
              متوجه شدم
            </button>
          </div>
        </div>
      )}
    </>
  );
}
