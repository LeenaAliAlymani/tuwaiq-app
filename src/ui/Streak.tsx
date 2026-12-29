import { StreakDay } from '../design-system/components';
import { motion } from 'motion/react';
import { useStreak } from '../app/streak';

export const daysText = (n: number) =>
  n === 0 ? 'ابدأ سلسلتك اليوم' : n === 1 ? 'يوم واحد' : n === 2 ? 'يومان متتاليان' : n <= 10 ? `${n} أيام متتالية` : `${n} يومًا متتاليًا`;

type Part = 'title' | 'hint' | 'question' | 'questionHint' | 'cta' | 'count' | 'reached' | 'celebrate' | 'daysWord' | 'ask';

/** نصوص السلسلة اليومية حسب ما أنجزه المستخدم فعلًا */
export function StreakText({ part }: { part: Part }) {
  const { count, done, first } = useStreak();
  const next = done ? count : count + 1;
  const text: Record<Part, string> = {
    title: first && !done ? 'يومك الأول' : daysText(count),
    hint: first
      ? done
        ? 'بدأت سلسلتك، نشوفك بكرة'
        : 'جاوب سؤال اليوم وابدأ سلسلتك'
      : done
        ? 'جاوبت سؤال اليوم، نشوفك بكرة'
        : count === 6
          ? 'لا تقطع السلسلة، كمّل يومك السابع'
          : 'لا تقطع السلسلة، كمّل يومك',
    question: done ? 'أجبت سؤال اليوم' : 'سؤال اليوم جاهز',
    questionHint: done ? 'سؤال جديد ينتظرك غدًا' : 'دقيقة وحدة وتكمّل سلسلتك',
    cta: done ? 'تم' : 'ابدأ',
    count: String(next),
    ask:
      next === 1
        ? 'أجب عن السؤال وابدأ سلسلتك'
        : `أجب عن السؤال لتصل سلسلتك إلى ${next <= 10 && next > 2 ? `${next} أيام` : `${next} يوم`}`,
    reached: next === 1 ? 'بدأت سلسلتك، يومك الأول' : `سلسلتك وصلت إلى ${next <= 10 && next > 2 ? `${next} أيام` : `${next} يوم`}`,
    celebrate:
      next === 1
        ? 'بدأت سلسلتك\nعُد غدًا لسؤال جديد'
        : next % 7 === 0
          ? 'أكملت أسبوعًا كاملًا\nعُد غدًا لسؤال جديد'
          : 'سلسلتك مستمرة\nعُد غدًا لسؤال جديد',
    daysWord: next === 1 ? 'يومك الأول' : next <= 10 ? 'أيام متتالية' : 'يومًا متتاليًا',
  };
  return <>{text[part]}</>;
}

/** سبع خانات للأسبوع، تمتلئ خانة مع كل يوم */
export function StreakDots() {
  const { count } = useStreak();
  const filled = count === 0 ? 0 : ((count - 1) % 7) + 1;
  return (
    <span className="relative z-10 flex gap-[3px] shrink-0" aria-hidden>
      {Array.from({ length: 7 }, (_, i) =>
        i < filled ? (
          <motion.span
            key={i}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 + i * 0.07, type: 'spring', stiffness: 500, damping: 22 }}
            className="size-[12px] rounded-[2px] bg-action-primary"
          />
        ) : (
          <span
            key={i}
            className="size-[12px] rounded-[2px] outline-[1.5px] outline-dashed -outline-offset-[1.5px] outline-action-primary"
          />
        ),
      )}
    </span>
  );
}

/** أيام الأسبوع في شاشة الاحتفال: اليوم على اليسار، والأيام الجاية بإطار متقطع */
export function StreakWeek() {
  const { count } = useStreak();
  const filled = Math.min(count || 1, 7);
  return (
    <div className="relative w-full shrink-0 flex justify-between items-start p-[16px] bg-surface-motif-on-brand rounded-[16px]">
      {['ن', 'ث', 'ر', 'خ', 'ج', 'س', 'اليوم'].map((d, i) =>
        i >= 7 - filled ? (
          <StreakDay key={d} v="done" className="relative w-[38px] shrink-0" t={[d]} />
        ) : (
          <div key={d} className="w-[38px] flex flex-col gap-[4px] items-center">
            <span className="w-[32px] h-[32px] grid place-items-center rounded-[6px] outline-[2px] outline-dashed -outline-offset-[2px] outline-gradient-accent">
              <span className="w-[8px] h-[8px] bg-gradient-accent" />
            </span>
            <span className="text-[12px] font-medium leading-[18px] text-text-on-action">{d}</span>
          </div>
        ),
      )}
    </div>
  );
}
