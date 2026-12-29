/** 63c-Avatar-Male-1-Hair — Figma 627:29129 */
import { Art, Screen, StatusBarSpace, Swap, Tap, img } from '../ui';
import { go, set } from '../lib/actions';
import { AvatarCharacter, Button, TopBar } from '../design-system/components';

export default function Screen63cAvatarMale1Hair() {
  return (
    <Screen name="63c-avatar-male-1-hair" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar v="none" className="relative w-full min-h-[56px] shrink-0" t={['شخصيتي']} a={[[go('63c-avatar-0-start', 'back')]]} />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-center pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
          <div className="relative flex-1 min-w-0 h-[4px] bg-action-primary rounded-full" />
          <div className="relative flex-1 min-w-0 h-[4px] bg-surface-motif rounded-full" />
          <div className="relative flex-1 min-w-0 h-[4px] bg-surface-motif rounded-full" />
          <div className="relative flex-1 min-w-0 h-[4px] bg-surface-motif rounded-full" />
        </div>
        <AvatarCharacter
          v="default-7"
          className="relative w-[192px] h-[192px] shrink-0"
          t={[
            '63c-avatar-male-1-hair/I627:29222;626:2462',
            '63c-avatar-male-1-hair/I627:29222;675:3676',
            '63c-avatar-male-1-hair/I627:29222;626:2466',
            '63c-avatar-male-1-hair/I627:29222;626:2468',
          ]}
        />
        <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">اختر الشعر</p>
        <div className="relative w-full wide-row h-[230px] shrink-0">
          <Swap
            id={'63c-avatar-male-1-hair/627:29263'}
            set="picker-option"
            init="المختار=2"
            bind={{ المختار: 'avatar2/hair-m' }}
            className="absolute inset-x-0 top-[0px] bottom-[0px]"
          >
            <div className="absolute inset-x-0 top-[0px] bottom-[0px]">
              <div className="absolute left-[calc(50%-54.5px)] w-[109px] top-[0px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
            </div>
          </Swap>
          <Tap
            className="absolute right-[0px] w-[109px] top-[0px] h-[109px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/hair-m', '1')]}
            label="خيار 1"
          >
            <div className="absolute left-[-20.5px] w-[150px] top-[-34px] h-[150px]">
              <div
                className="absolute left-[0px] w-[150px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-m-1')}) center / contain no-repeat` }}
              />
            </div>
          </Tap>
          <Tap
            className="absolute left-[calc(50%-54.5px)] w-[109px] top-[0px] h-[109px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/hair-m', '2')]}
            label="خيار 2"
          >
            <div className="absolute left-[-20.5px] w-[150px] top-[-34px] h-[150px]">
              <div
                className="absolute left-[0px] w-[150px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-m-2')}) center / contain no-repeat` }}
              />
            </div>
          </Tap>
          <Tap
            className="absolute left-[0px] w-[109px] top-[0px] h-[109px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/hair-m', '3')]}
            label="خيار 3"
          >
            <div className="absolute left-[-20.5px] w-[150px] top-[-34px] h-[150px]">
              <div
                className="absolute left-[0px] w-[150px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-m-3')}) center / contain no-repeat` }}
              />
            </div>
          </Tap>
          <Tap
            className="absolute right-[0px] w-[109px] top-[121px] h-[109px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/hair-m', '4')]}
            label="خيار 4"
          >
            <div className="absolute left-[-20.5px] w-[150px] top-[-34px] h-[150px]">
              <div
                className="absolute left-[0px] w-[150px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-m-4')}) center / contain no-repeat` }}
              />
            </div>
          </Tap>
          <Tap
            className="absolute left-[calc(50%-54.5px)] w-[109px] top-[121px] h-[109px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/hair-m', '5')]}
            label="خيار 5"
          >
            <div className="absolute left-[-20.5px] w-[150px] top-[-34px] h-[150px]">
              <div
                className="absolute left-[0px] w-[150px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-m-5')}) center / contain no-repeat` }}
              />
            </div>
          </Tap>
          <Tap
            className="absolute left-[0px] w-[109px] top-[121px] h-[109px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/hair-m', '6')]}
            label="خيار 6"
          >
            <div className="absolute left-[-20.5px] w-[150px] top-[-34px] h-[150px]">
              <div
                className="absolute left-[0px] w-[150px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-m-6')}) center / contain no-repeat` }}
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
            t={['التالي']}
            a={[[go('63c-avatar-male-2-eyes', 'fade')]]}
          />
          <Button
            v="secondary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['إلغاء']}
            a={[[go('63c-avatar-0-start', 'fade')]]}
          />
        </div>
      </div>
    </Screen>
  );
}
