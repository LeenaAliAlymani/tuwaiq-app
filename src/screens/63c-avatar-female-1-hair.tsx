/** 63c-Avatar-Female-1-Hair — Figma 627:28592 */
import { Art, Screen, StatusBarSpace, Swap, Tap, img } from '../ui';
import { go, set } from '../lib/actions';
import { AvatarCharacter, Button, TopBar } from '../design-system/components';

export default function Screen63cAvatarFemale1Hair() {
  return (
    <Screen name="63c-avatar-female-1-hair" layout="flex flex-col items-start" className="bg-surface-base">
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
          v="default-6"
          className="relative w-[192px] h-[192px] shrink-0"
          t={[
            '63c-avatar-female-1-hair/I627:28685;626:2451',
            '63c-avatar-female-1-hair/I627:28685;626:2453',
            '63c-avatar-female-1-hair/I627:28685;626:2455',
            '63c-avatar-female-1-hair/I627:28685;626:2457',
          ]}
        />
        <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">اختر الشعر</p>
        <div className="relative w-full wide-row h-[230px] shrink-0">
          <Swap
            id={'63c-avatar-female-1-hair/627:28722'}
            set="picker-option"
            init="المختار=1"
            bind={{ المختار: 'avatar2/hair-f' }}
            className="absolute inset-x-0 top-[0px] bottom-[0px]"
          >
            <div className="absolute inset-x-0 top-[0px] bottom-[0px]">
              <div className="absolute right-[0px] w-[109px] top-[0px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
            </div>
          </Swap>
          <Tap
            className="absolute right-[0px] w-[109px] top-[0px] h-[109px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/hair-f', '1')]}
            label="خيار 1"
          >
            <div className="absolute left-[0px] w-[109px] top-[0px] bottom-[0px]">
              <div
                className="absolute left-[0px] w-[109px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-f-1')}) center / contain no-repeat` }}
              />
            </div>
          </Tap>
          <Tap
            className="absolute left-[calc(50%-54.5px)] w-[109px] top-[0px] h-[109px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/hair-f', '2')]}
            label="خيار 2"
          >
            <div className="absolute left-[0px] w-[109px] top-[0px] bottom-[0px]">
              <div
                className="absolute left-[0px] w-[109px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-f-2')}) center / contain no-repeat` }}
              />
            </div>
          </Tap>
          <Tap
            className="absolute left-[0px] w-[109px] top-[0px] h-[109px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/hair-f', '3')]}
            label="خيار 3"
          >
            <div className="absolute left-[0px] w-[109px] top-[0px] bottom-[0px]">
              <div
                className="absolute left-[0px] w-[109px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-f-3')}) center / contain no-repeat` }}
              />
            </div>
          </Tap>
          <Tap
            className="absolute right-[0px] w-[109px] top-[121px] h-[109px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/hair-f', '4')]}
            label="خيار 4"
          >
            <div className="absolute left-[0px] w-[109px] top-[0px] bottom-[0px]">
              <div
                className="absolute left-[0px] w-[109px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-f-4')}) center / contain no-repeat` }}
              />
            </div>
          </Tap>
          <Tap
            className="absolute left-[calc(50%-54.5px)] w-[109px] top-[121px] h-[109px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/hair-f', '5')]}
            label="خيار 5"
          >
            <div className="absolute left-[0px] w-[109px] top-[0px] bottom-[0px]">
              <div
                className="absolute left-[0px] w-[109px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-f-5')}) center / contain no-repeat` }}
              />
            </div>
          </Tap>
          <Tap
            className="absolute left-[0px] w-[109px] top-[121px] h-[109px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/hair-f', '6')]}
            label="خيار 6"
          >
            <div className="absolute left-[0px] w-[109px] top-[0px] bottom-[0px]">
              <div
                className="absolute left-[0px] w-[109px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-f-6')}) center / contain no-repeat` }}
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
            a={[[go('63c-avatar-female-2-eyes', 'fade')]]}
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
