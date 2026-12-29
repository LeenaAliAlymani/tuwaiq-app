import { useEffect, useState } from 'react';
import { run } from '../app/runner';
import { open, set } from '../lib/actions';

/** عدّاد إعادة إرسال الرمز: يصير زرًا لما يوصل صفر */
export function Resend() {
  const [left, setLeft] = useState(45);
  useEffect(() => {
    if (!left) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  if (left)
    return (
      <p className="whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">
        إعادة الإرسال بعد <span className="font-plex font-normal tabular-nums">0:{String(left).padStart(2, '0')}</span>
      </p>
    );
  return (
    <button
      type="button"
      className="tap -my-[12px] min-h-[44px] whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action"
      onClick={() => {
        setLeft(45);
        run([
          set('toast/title', 'أرسلنا رمزًا جديدًا'),
          set('toast/body', 'يوصلك برسالة نصية خلال لحظات.'),
          open('00c-shared-toastoverlay', 'fade'),
        ]);
      }}
    >
      أعد الإرسال
    </button>
  );
}
