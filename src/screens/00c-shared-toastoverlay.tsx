/** 00c-Shared-ToastOverlay — Figma 630:29250 */
import { After, Screen } from '../ui';
import { close } from '../lib/actions';
import { useVar } from '../lib/store';
import { ConfirmationToast } from '../design-system/components';

export default function Screen00cSharedToastoverlay() {
  const title = String(useVar('toast/title'));
  const body = String(useVar('toast/body'));
  return (
    <Screen name="00c-shared-toastoverlay" minHeight={83} overlay className="" on={[close()]}>
      <After seconds={2} on={[close()]} />
      <ConfirmationToast
        v="default"
        className="absolute left-[20px] right-[20px] top-[calc(62px+var(--dt))] min-h-[60px]"
        t={[title, body]}
      />
    </Screen>
  );
}
