import { Button, StatusTag } from '../design-system/components';
import type { Action } from '../lib/actions';
import { img } from './images';
import { Tap } from './Tap';

const expos = [
  {
    photo: 'saif-expo',
    kind: 'معرض',
    status: 'متاح التسجيل',
    title: 'معرض سيف',
    text: 'معرض ومسابقة الأمن والابتكار، حضوري في الرياض',
    cta: 'سجّل حضورك',
  },
  {
    photo: 'act-code',
    kind: 'هاكاثون',
    status: 'قريبًا',
    title: 'هاكاثون الذكاء الاصطناعي',
    text: 'تحدٍّ لمدة 48 ساعة لبناء حلول بالذكاء الاصطناعي',
    cta: 'ذكّرني عند فتح التسجيل',
  },
  {
    photo: 'expo-madar',
    kind: 'فعالية',
    status: 'قريبًا',
    title: 'مدار',
    text: 'فعالية تقنية على مدى ثلاثة أيام',
    cta: 'ذكّرني عند فتح التسجيل',
  },
];

/** بطاقات المعارض القادمة بالسحب الأفقي (إضافة / بطاقة معرض) */
export function ExpoRail({ on }: { on: Action[] }) {
  return (
    <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[8px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
      {expos.map((e) => (
        <Tap
          key={e.title}
          className="relative w-[296px] h-[400px] shrink-0 flex flex-col bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
          on={on}
        >
          <div className="relative w-full h-[198px] shrink-0" style={{ background: `url(${img(e.photo)}) center / cover no-repeat` }} />
          <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[8px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px]">
            <div className="relative w-full shrink-0 flex gap-[8px] items-start">
              <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={[e.kind]} />
              <StatusTag v="success" className="relative shrink-0 h-[24px]" t={[e.status]} />
            </div>
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{e.title}</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{e.text}</p>
            <div className="flex-1 min-h-0" />
            <Button v="primary-default-full-2" className="relative w-full min-h-[48px] shrink-0" t={[e.cta]} />
          </div>
        </Tap>
      ))}
    </div>
  );
}
