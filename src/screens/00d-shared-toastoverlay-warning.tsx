/** 00d-Shared-ToastOverlay-Warning — Figma 768:18870 */
import { Art, After, Screen } from '../ui';
import { close } from '../lib/actions';
import { useVar } from '../lib/store';

export default function Screen00dSharedToastoverlayWarning() {
  const title = String(useVar('toast/title'));
  const body = String(useVar('toast/body'));
  return (
    <Screen name="00d-shared-toastoverlay-warning" minHeight={83} overlay className="" on={[close()]}>
      <After seconds={2} on={[close()]} />
      <div
        className="absolute left-[20px] right-[20px] top-[calc(62px+var(--dt))] min-h-[60px] toast-in flex gap-[12px] justify-end items-center pt-[10px] pb-[10px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
        style={{ boxShadow: '0px 8px 24px -6px #291c6b2e' }}
      >
        <Art name="alert" className="relative" />
        <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{title}</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{body}</p>
        </div>
      </div>
    </Screen>
  );
}
