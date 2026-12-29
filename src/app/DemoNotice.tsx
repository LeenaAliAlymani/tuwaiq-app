import { useLayoutEffect, useState } from 'react';
import { HOME } from './navigation';

/** الشاشات التي تطلب بيانات شخصية: يظهر فوقها تنبيه ثابت */
const asksForData = /^(07|08|09[a-d]?-forgot|16|17|45|63d)/;
const KEY = 'tuwaiq-demo-notice';
const seenBefore = () => {
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
};

/** يوضح للزائر أن هذا مشروع تخرج وليس التطبيق الرسمي، حتى لا يكتب بياناته الحقيقية */
export function DemoNotice({ slug }: { slug: string }) {
  const [seen, setSeen] = useState(seenBefore);
  const strip = asksForData.test(slug);
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('demo-strip', strip);
  }, [strip]);

  const accept = () => {
    setSeen(true);
    try {
      localStorage.setItem(KEY, '1');
    } catch {
      /* التخزين معطّل: يظهر التنبيه في الزيارة القادمة */
    }
  };

  return (
    <>
      {strip && (
        <p className="demo-bar" dir="rtl" role="note">
          نموذج طلابي غير رسمي، لا تكتب بياناتك الحقيقية
        </p>
      )}
      {!seen && slug !== HOME && (
        <div className="absolute inset-0 z-[80] flex items-center justify-center bg-[#00000080] p-[20px]" dir="rtl">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-title"
            className="w-full max-w-[353px] rounded-[24px] bg-surface-elevated p-[24px] flex flex-col gap-[12px]"
          >
            <h2 id="demo-title" className="text-[20px] font-bold leading-[32px] text-text-primary">
              هذا نموذج لمشروع تخرج
            </h2>
            <p className="text-[14px] leading-[24px] text-text-secondary">
              صمّمته طالبات للتجربة، وليس التطبيق الرسمي لأكاديمية طويق. الأسماء والمواعيد فيه تجريبية.
            </p>
            <p className="text-[14px] font-semibold leading-[24px] text-text-primary">
              لا تكتب رقم هويتك أو كلمة مرورك الحقيقية. أي رقم يكفي للتجربة.
            </p>
            <button
              type="button"
              autoFocus
              onClick={accept}
              className="mt-[8px] min-h-[48px] rounded-[16px] bg-action-primary text-[16px] font-semibold text-text-on-action"
            >
              فهمت، ابدأ التجربة
            </button>
          </div>
        </div>
      )}
    </>
  );
}
