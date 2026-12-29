/** 08a-Register-Verify — Figma 449:25935 */
import { useState } from 'react';
import { cx } from '../lib/cx';
import { CodeBoxes, sampleCode } from '../ui/CodeBoxes';
import { Resend } from '../ui/Resend';
import { usePerson } from '../app/people';
import { Screen } from '../ui';
import { call, go } from '../lib/actions';
import { MButton, MTopBar } from '../design-system/components';

export default function Screen08aRegisterVerify() {
  const [code, setCode] = useState('');
  const [wrong, setWrong] = useState(false);
  const { phone } = usePerson('dima');
  return (
    <Screen name="08a-register-verify" minHeight={419} className="bg-surface-canvas">
      <MTopBar
        v="none-2"
        className="absolute inset-x-0 top-[calc(54px+var(--dt))] min-h-[60px]"
        t={['تأكيد الجوال']}
        a={[[go('08-register-details', 'back')]]}
      />
      <div className="absolute inset-x-0 top-[calc(126px+var(--dt))] flex flex-col gap-[14px] items-start pr-[22px] pl-[22px] overflow-hidden">
        <div className="relative w-full h-[6px] shrink-0 flex gap-[6px] justify-end items-center">
          <div className="relative flex-1 min-w-0 h-[6px] bg-action-primary rounded-full" />
          <div className="relative flex-1 min-w-0 h-[6px] bg-action-primary rounded-full" />
          <div className="relative flex-1 min-w-0 h-[6px] bg-surface-disabled rounded-full" />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[6px] items-start overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">الخطوة 2 من 3</p>
          <p className="shrink-0 text-right whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-primary">أدخل رمز التحقق</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            <span className="text-[14px] font-normal leading-[20px] text-text-secondary">{'أرسلنا رمزًا من '}</span>
            <span className="font-plex text-[14px] font-normal leading-[20px] text-text-secondary">4</span>
            <span className="text-[14px] font-normal leading-[20px] text-text-secondary">{' أرقام إلى جوالك المنتهي بـ '}</span>
            <span className="font-plex text-[14px] font-normal leading-[20px] text-text-secondary">{phone.slice(-4)}.</span>
          </p>
        </div>
        <div className="relative w-[10px] h-[8px] shrink-0 overflow-hidden" />
        <CodeBoxes
          value={code}
          error={wrong}
          onChange={(v) => {
            setCode(v);
            setWrong(false);
          }}
        />
        {wrong && (
          <p role="alert" className="w-full text-center text-[14px] font-normal leading-[20px] text-text-error">
            الرمز غير صحيح. تحقق منه أو اطلب رمزًا جديدًا.
          </p>
        )}
        <div className="relative w-full shrink-0 flex gap-[6px] justify-center items-start overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">ما وصلك الرمز؟</p>
          <Resend />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 bleed-bar flex flex-col gap-[10px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-canvas overflow-hidden">
        <MButton
          v="primary"
          className={cx('relative w-full min-h-[48px] shrink-0', code.length < 4 && 'is-off')}
          t={['تأكيد']}
          a={[
            code.length < 4
              ? []
              : [
                  call(() => {
                    if (code === sampleCode) return;
                    setCode('');
                    setWrong(true);
                    return false;
                  }),
                  go('08b-register-password', 'fade'),
                ],
          ]}
        />
      </div>
    </Screen>
  );
}
