import type { ReactNode } from 'react';
import { Button } from '../design-system/components';
import { close, type Action } from '../lib/actions';
import { Art } from './Art';
import { Screen } from './Screen';
import { Tap } from './Tap';

/** ورقة تأكيد من أسفل الشاشة: إرسال (item) أو قرار ما يُتراجع عنه (question) */
export function ConfirmSheet({
  name,
  title,
  item,
  question,
  text,
  yes,
  on,
}: {
  name: string;
  title: string;
  item?: { icon: string; title: ReactNode; text: ReactNode };
  question?: string;
  text: ReactNode;
  yes: string;
  on: Action[];
}) {
  return (
    <Screen name={name} overlay className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-[#00000040]" on={[close()]} label="تعتيم — يغلق الورقة"></Tap>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] px-[22px] bg-surface-elevated rounded-t-[32px] max-h-[calc(100dvh-40px)] overflow-y-auto scrollbar-none"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
        data-sheet
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center">
          <p className="text-right text-[20px] font-bold leading-[28px] text-text-primary">{title}</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-canvas rounded-[14px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
            on={[close()]}
            label="إغلاق"
          >
            <Art name="x" className="relative text-icon-default" />
          </Tap>
        </div>
        {item && (
          <div className="w-full shrink-0 flex gap-[12px] items-center p-[12px_16px] bg-surface-base rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <span className="w-[44px] h-[44px] shrink-0 grid place-items-center text-text-action">
              <Art name={item.icon} className="relative" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-right text-[16px] font-semibold leading-[24px] text-text-primary">{item.title}</p>
              <p className="text-right text-[14px] font-normal leading-[20px] text-text-secondary">{item.text}</p>
            </div>
          </div>
        )}
        {question && (
          <>
            <span className="w-[56px] h-[56px] shrink-0 grid place-items-center rounded-[16px] bg-surface-error text-text-error outline-[1px] outline-solid -outline-offset-[1px] outline-text-error">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                <path d="M12 9v4M12 17h.01" />
              </svg>
            </span>
            <p className="w-full text-center text-[16px] font-semibold leading-[24px] text-text-primary">{question}</p>
          </>
        )}
        <p
          className={
            question
              ? 'w-full text-center text-[14px] font-normal leading-[20px] text-text-secondary'
              : 'w-full text-right text-[16px] font-normal leading-[24px] text-text-secondary'
          }
        >
          {text}
        </p>
        <div className="w-full shrink-0 flex flex-col gap-[8px]">
          <Button
            v={question ? 'danger-default-full' : 'primary-default-full'}
            className="relative w-full min-h-[48px] shrink-0"
            t={[yes]}
            a={[on]}
          />
          <Button
            v={question ? 'primary-default-full' : 'secondary-default-full'}
            className="relative w-full min-h-[48px] shrink-0"
            t={[question ? 'إلغاء' : 'مراجعة']}
            a={[[close()]]}
          />
        </div>
      </div>
    </Screen>
  );
}
