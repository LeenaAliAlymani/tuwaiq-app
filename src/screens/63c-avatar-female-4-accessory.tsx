/** 63c-Avatar-Female-4-Accessory — Figma 627:28996 */
import { saveLook } from '../app/people';
import { savedLook } from '../ui/PhotoPick';
import { Art, Screen, StatusBarSpace, Swap, Tap, img } from '../ui';
import { call, go, set } from '../lib/actions';
import { AvatarAccessory, AvatarCharacter, Button, TopBar } from '../design-system/components';

export default function Screen63cAvatarFemale4Accessory() {
  return (
    <Screen name="63c-avatar-female-4-accessory" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar v="none" className="relative w-full min-h-[56px] shrink-0" t={['شخصيتي']} a={[[go('63c-avatar-female-3-mouth', 'back')]]} />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-center pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
          <div className="relative flex-1 min-w-0 h-[4px] bg-action-primary rounded-full" />
          <div className="relative flex-1 min-w-0 h-[4px] bg-action-primary rounded-full" />
          <div className="relative flex-1 min-w-0 h-[4px] bg-action-primary rounded-full" />
          <div className="relative flex-1 min-w-0 h-[4px] bg-action-primary rounded-full" />
        </div>
        <AvatarCharacter
          v="default-6"
          className="relative w-[192px] h-[192px] shrink-0"
          t={[
            '63c-avatar-female-4-accessory/I627:29089;626:2451',
            '63c-avatar-female-4-accessory/I627:29089;626:2453',
            '63c-avatar-female-4-accessory/I627:29089;626:2455',
            '63c-avatar-female-4-accessory/I627:29089;626:2457',
          ]}
        />
        <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">أضف إكسسوار (اختياري)</p>
        <div className="relative w-full wide-row h-[230px] shrink-0">
          <Swap
            id={'63c-avatar-female-4-accessory/627:29125'}
            set="picker-accessory"
            init="المختار=0"
            bind={{ المختار: 'avatar2/accessory' }}
            className="absolute inset-x-0 top-[0px] bottom-[0px]"
          >
            <div className="absolute inset-x-0 top-[0px] bottom-[0px]">
              <div className="absolute right-[0px] w-[109px] top-[0px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
            </div>
          </Swap>
          <Tap
            className="absolute right-[0px] w-[109px] top-[0px] h-[109px] bg-surface-avatar-plate rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/accessory', '0')]}
          >
            <p className="absolute left-[0px] w-[109px] top-[44px] h-[20px] text-center text-[14px] font-semibold leading-[20px] text-text-on-inverse">
              بدون
            </p>
          </Tap>
          <Tap
            className="absolute left-[calc(50%-54.5px)] w-[109px] top-[0px] h-[109px] bg-surface-avatar-plate rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/accessory', '1')]}
            label="خيار 2"
          >
            <AvatarAccessory v="1" className="absolute left-[-70.5px] w-[250px] top-[-97.75px] h-[250px]" />
          </Tap>
          <Tap
            className="absolute left-[0px] w-[109px] top-[0px] h-[109px] bg-surface-avatar-plate rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/accessory', '2')]}
            label="خيار 3"
          >
            <AvatarAccessory v="2" className="absolute left-[-70.5px] w-[250px] top-[-97.75px] h-[250px]" />
          </Tap>
          <Tap
            className="absolute right-[0px] w-[109px] top-[121px] h-[109px] bg-surface-avatar-plate rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/accessory', '6')]}
            label="خيار 4"
          >
            <AvatarAccessory v="6" className="absolute left-[-70.5px] w-[250px] top-[-97.75px] h-[250px]" />
          </Tap>
          <Tap
            className="absolute left-[calc(50%-54.5px)] w-[109px] top-[121px] h-[109px] bg-surface-avatar-plate rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/accessory', '3')]}
            label="خيار 5"
          >
            <div className="absolute left-[-163.2px] w-[700px] top-[-415.9px] h-[700px]">
              <div
                className="absolute left-[0px] w-[700px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('earrings-gold')}) center / contain no-repeat` }}
              />
            </div>
          </Tap>
          <Tap
            className="absolute left-[0px] w-[109px] top-[121px] h-[109px] bg-surface-avatar-plate rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/accessory', '4')]}
            label="خيار 6"
          >
            <div className="absolute left-[-163.2px] w-[700px] top-[-410.3px] h-[700px]">
              <div
                className="absolute left-[0px] w-[700px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('earrings-pearl')}) center / contain no-repeat` }}
              />
            </div>
          </Tap>
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <Button
            v="primary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['حفظ']}
            a={[[call(() => saveLook(true)), ...savedLook]]}
          />
          <Button
            v="secondary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['السابق']}
            a={[[go('63c-avatar-female-3-mouth', 'fade')]]}
          />
        </div>
      </div>
    </Screen>
  );
}
