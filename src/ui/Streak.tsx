import { motion } from 'motion/react';
import { useStreak } from '../app/streak';

export const daysText = (n: number) =>
  n === 0 ? 'ابدأ سلسلتك اليوم' : n === 1 ? 'يوم واحد' : n === 2 ? 'يومان متتاليان' : n <= 10 ? `${n} أيام متتالية` : `${n} يومًا متتاليًا`;

type Part = 'title' | 'hint' | 'question' | 'questionHint' | 'cta' | 'count' | 'reached' | 'celebrate' | 'daysWord';

/** نصوص السلسلة اليومية حسب ما أنجزه المستخدم فعلًا */
export function StreakText({ part }: { part: Part }) {
  const { count, done } = useStreak();
  const next = done ? count : count + 1;
  const text: Record<Part, string> = {
    title: daysText(count),
    hint: done ? 'جاوبت سؤال اليوم، نشوفك بكرة' : count === 6 ? 'لا تقطع السلسلة، كمّل يومك السابع' : 'لا تقطع السلسلة، كمّل يومك',
    question: done ? 'أجبت سؤال اليوم' : 'سؤال اليوم جاهز',
    questionHint: done ? 'سؤال جديد ينتظرك غدًا' : 'دقيقة وحدة وتكمّل سلسلتك',
    cta: done ? 'تم' : 'ابدأ',
    count: String(next),
    reached: `سلسلتك وصلت إلى ${next <= 10 && next > 2 ? `${next} أيام` : `${next} يوم`}`,
    celebrate: next % 7 === 0 ? 'أكملت أسبوعًا كاملًا\nعُد غدًا لسؤال جديد' : 'سلسلتك مستمرة\nعُد غدًا لسؤال جديد',
    daysWord: next <= 10 ? 'أيام متتالية' : 'يومًا متتاليًا',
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
