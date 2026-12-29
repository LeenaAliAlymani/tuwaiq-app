/** 63c-Avatar-Male-2-Eyes — Figma 627:29268 */
import { Art, Screen, StatusBarSpace, Swap, Tap, img } from '../ui';
import { go, set } from '../lib/actions';
import { AvatarCharacter, Button, TopBar } from '../design-system/components';

export default function Screen63cAvatarMale2Eyes() {
  return (
    <Screen name="63c-avatar-male-2-eyes" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar v="none" className="relative w-full min-h-[56px] shrink-0" t={['شخصيتي']} a={[[go('63c-avatar-male-1-hair', 'back')]]} />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-center pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
          <div className="relative flex-1 min-w-0 h-[4px] bg-action-primary rounded-full" />
          <div className="relative flex-1 min-w-0 h-[4px] bg-action-primary rounded-full" />
          <div className="relative flex-1 min-w-0 h-[4px] bg-surface-motif rounded-full" />
          <div className="relative flex-1 min-w-0 h-[4px] bg-surface-motif rounded-full" />
        </div>
        <AvatarCharacter
          v="default-7"
          className="relative w-[192px] h-[192px] shrink-0"
          t={[
            '63c-avatar-male-2-eyes/I627:29361;626:2462',
            '63c-avatar-male-2-eyes/I627:29361;675:3676',
            '63c-avatar-male-2-eyes/I627:29361;626:2466',
            '63c-avatar-male-2-eyes/I627:29361;626:2468',
          ]}
        />
        <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">اختر العيون والحواجب</p>
        <div className="relative w-full wide-row h-[230px] shrink-0">
          <Swap
            id={'63c-avatar-male-2-eyes/627:29398'}
            set="picker-option"
            init="المختار=5"
            bind={{ المختار: 'avatar2/eyes' }}
            className="absolute inset-x-0 top-[0px] bottom-[0px]"
          >
            <div className="absolute inset-x-0 top-[0px] bottom-[0px]">
              <div className="absolute left-[calc(50%-54.5px)] w-[109px] top-[121px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
            </div>
          </Swap>
          <Tap
            className="absolute right-[0px] w-[109px] top-[0px] h-[109px] bg-surface-avatar-plate rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/eyes', '1')]}
            label="خيار 1"
          >
            <div className="absolute left-[-76.5px] w-[262px] top-[-102.7px] h-[262px]">
              <div className="absolute left-[0px] w-[262px] top-[0px] bottom-[0px]">
                <div className="absolute left-[142.15px] w-[19.8px] top-[156.22px] h-[7.95px] bg-[#ffffff] rounded-full" />
                <div className="absolute left-[99.58px] w-[19.8px] top-[156.22px] h-[7.95px] bg-[#ffffff] rounded-full" />
                <div
                  className="absolute left-[85.15px] w-[91.7px] top-[137.27px] h-[37.43px]"
                  style={{ background: `url(${img('face-eyes')}) 0% 30.81% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                />
              </div>
            </div>
          </Tap>
          <Tap
            className="absolute left-[calc(50%-54.5px)] w-[109px] top-[0px] h-[109px] bg-surface-avatar-plate rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/eyes', '2')]}
            label="خيار 2"
          >
            <div className="absolute left-[-76.5px] w-[262px] top-[-102.7px] h-[262px]">
              <div className="absolute left-[0px] w-[262px] top-[0px] bottom-[0px]">
                <div className="absolute left-[142.08px] w-[18.08px] top-[153.62px] h-[10.34px] bg-[#ffffff] rounded-full" />
                <div className="absolute left-[102.82px] w-[18.94px] top-[153.62px] h-[10.34px] bg-[#ffffff] rounded-full" />
                <div
                  className="absolute left-[85.15px] w-[91.7px] top-[137.27px] h-[37.43px]"
                  style={{ background: `url(${img('face-eyes')}) 49.99% 30.81% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                />
              </div>
            </div>
          </Tap>
          <Tap
            className="absolute left-[0px] w-[109px] top-[0px] h-[109px] bg-surface-avatar-plate rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/eyes', '3')]}
            label="خيار 3"
          >
            <div className="absolute left-[-76.5px] w-[262px] top-[-102.7px] h-[262px]">
              <div className="absolute left-[0px] w-[262px] top-[0px] bottom-[0px]">
                <div className="absolute left-[144.03px] w-[19.8px] top-[157.08px] h-[7.16px] bg-[#ffffff] rounded-full" />
                <div className="absolute left-[100.98px] w-[19.8px] top-[157.08px] h-[7.16px] bg-[#ffffff] rounded-full" />
                <div
                  className="absolute left-[85.15px] w-[91.7px] top-[137.27px] h-[37.43px]"
                  style={{ background: `url(${img('face-eyes')}) 100% 30.81% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                />
              </div>
            </div>
          </Tap>
          <Tap
            className="absolute right-[0px] w-[109px] top-[121px] h-[109px] bg-surface-avatar-plate rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/eyes', '4')]}
            label="خيار 4"
          >
            <div className="absolute left-[-76.5px] w-[262px] top-[-102.7px] h-[262px]">
              <div className="absolute left-[0px] w-[262px] top-[0px] bottom-[0px]">
                <div
                  className="absolute left-[85.15px] w-[91.7px] top-[137.27px] h-[37.43px]"
                  style={{ background: `url(${img('face-eyes')}) 0% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                />
              </div>
            </div>
          </Tap>
          <Tap
            className="absolute left-[calc(50%-54.5px)] w-[109px] top-[121px] h-[109px] bg-surface-avatar-plate rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/eyes', '5')]}
            label="خيار 5"
          >
            <div className="absolute left-[-76.5px] w-[262px] top-[-102.7px] h-[262px]">
              <div className="absolute left-[0px] w-[262px] top-[0px] bottom-[0px]">
                <div className="absolute left-[142.98px] w-[17.22px] top-[160.1px] h-[9.54px] bg-[#ffffff] rounded-full" />
                <div className="absolute left-[104.54px] w-[15.5px] top-[160.1px] h-[9.54px] bg-[#ffffff] rounded-full" />
                <div
                  className="absolute left-[85.15px] w-[91.7px] top-[137.27px] h-[37.43px]"
                  style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                />
              </div>
            </div>
          </Tap>
          <Tap
            className="absolute left-[0px] w-[109px] top-[121px] h-[109px] bg-surface-avatar-plate rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('avatar2/eyes', '6')]}
            label="خيار 6"
          >
            <div className="absolute left-[-76.5px] w-[262px] top-[-102.7px] h-[262px]">
              <div className="absolute left-[0px] w-[262px] top-[0px] bottom-[0px]">
                <div className="absolute left-[143.09px] w-[19.8px] top-[158.77px] h-[10.34px] bg-[#ffffff] rounded-full" />
                <div className="absolute left-[101.92px] w-[19.8px] top-[158.77px] h-[10.34px] bg-[#ffffff] rounded-full" />
                <div
                  className="absolute left-[85.15px] w-[91.7px] top-[137.27px] h-[37.43px]"
                  style={{ background: `url(${img('face-eyes')}) 100% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                />
              </div>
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
            a={[[go('63c-avatar-male-3-mouth', 'fade')]]}
          />
          <Button
            v="secondary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['السابق']}
            a={[[go('63c-avatar-male-1-hair', 'fade')]]}
          />
        </div>
      </div>
    </Screen>
  );
}
