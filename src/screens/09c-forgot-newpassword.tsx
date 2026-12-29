import { cx } from '../lib/cx';
/** 09c-Forgot-NewPassword — Figma 449:26028 */
import { useNewPassword } from '../ui/Password';
import { Screen } from '../ui';
import { go } from '../lib/actions';
import { MButton, MTopBar } from '../design-system/components';

export default function Screen09cForgotNewpassword() {
  const pass = useNewPassword();
  return (
    <Screen name="09c-forgot-newpassword" minHeight={537} className="bg-surface-canvas">
      <MTopBar
        v="none-2"
        className="absolute inset-x-0 top-[calc(54px+var(--dt))] min-h-[60px]"
        t={['كلمة مرور جديدة']}
        a={[[go('09a-forgot-verify', 'back')]]}
      />
      <div className="absolute inset-x-0 top-[calc(126px+var(--dt))] flex flex-col gap-[14px] items-start pr-[22px] pl-[22px] overflow-hidden">
        <div className="relative w-full shrink-0 flex flex-col gap-[6px] items-start overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-primary">
            اختر كلمة مرور جديدة
          </p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            <span className="text-[14px] font-normal leading-[20px] text-text-secondary">لا تستخدم كلمة مرور سابقة</span>
            <span className="font-plex text-[14px] font-normal leading-[20px] text-text-secondary">.</span>
          </p>
        </div>
        {pass.fields('كلمة المرور الجديدة')}
      </div>
      <div className="absolute inset-x-0 bottom-0 bleed-bar flex flex-col gap-[10px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-canvas overflow-hidden">
        <MButton
          v="primary"
          className={cx('relative w-full min-h-[48px] shrink-0', !pass.ok && 'is-off')}
          t={['حفظ كلمة المرور']}
          a={[pass.ok ? [go('09d-forgot-success', 'fade')] : []]}
        />
      </div>
    </Screen>
  );
}
