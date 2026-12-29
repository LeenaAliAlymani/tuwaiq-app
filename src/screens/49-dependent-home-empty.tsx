/** 49-Dependent-Home-Empty — Figma 192:15829 */
import { Art, Screen, StatusBarSpace, Swap, Tap, img } from '../ui';
import { back } from '../lib/actions';
import { ArtDone, Button } from '../design-system/components';

export default function Screen49DependentHomeEmpty() {
  return (
    <Screen name="49-dependent-home-empty" camp="tuwaiq" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center pt-[4px] pb-[16px] pr-[12px] pl-[12px]">
          <Tap className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center" on={[back()]} label="رجوع">
            <Art name="chevron-right-24" className="relative text-icon-default" />
          </Tap>
          <div className="relative w-[40px] shrink-0 h-[40px] bg-surface-motif rounded-full overflow-hidden">
            <Swap
              id={'49-dependent-home-empty/I733:22651;626:2462'}
              scale={[160, 160, 0.315, 0.315]}
              set="avatar-hair-male"
              init="الخيار=2"
              bind={{ الخيار: 'avatar2/hair-m' }}
              className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
            >
              <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                <div
                  className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]"
                  style={{ background: `url(${img('hair-m-2')}) center / contain no-repeat` }}
                />
              </div>
            </Swap>
            <Swap
              id={'49-dependent-home-empty/I733:22651;675:3676'}
              scale={[160, 160, 0.315, 0.315]}
              set="avatar-eyes-plain"
              init="الخيار=5"
              bind={{ الخيار: 'avatar2/eyes' }}
              className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
            >
              <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]">
                  <div className="absolute left-[27.5px] w-[3.31px] top-[30.8px] h-[1.84px] bg-[#ffffff] rounded-full" />
                  <div className="absolute left-[20.11px] w-[2.98px] top-[30.8px] h-[1.84px] bg-[#ffffff] rounded-full" />
                  <div
                    className="absolute left-[16.38px] w-[17.64px] top-[26.41px] h-[7.2px]"
                    style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'49-dependent-home-empty/I733:22651;626:2466'}
              scale={[160, 160, 0.315, 0.315]}
              set="avatar-mouth"
              init="الخيار=1"
              bind={{ الخيار: 'avatar2/mouth' }}
              className="absolute left-[-5.2px] w-[50.4px] top-[-5.18px] h-[50.4px]"
            >
              <div className="absolute left-[-5.2px] w-[50.4px] top-[-5.18px] h-[50.4px]">
                <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]">
                  <div
                    className="absolute left-[19.85px] w-[10.71px] top-[32.04px] h-[3.97px]"
                    style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'49-dependent-home-empty/I733:22651;626:2468'}
              scale={[160, 160, 0.315, 0.315]}
              set="avatar-accessory"
              init="الخيار=0"
              bind={{ الخيار: 'avatar2/accessory' }}
              className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
            >
              <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]" />
              </div>
            </Swap>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-start pr-[8px]">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">مرحبًا فهد</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">الأحد 20 ديسمبر</p>
          </div>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] justify-center items-center pt-[20px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-[310px] shrink-0 flex flex-col gap-[16px] items-center">
          <ArtDone v="default" className="relative w-[267px] h-[210px] shrink-0" />
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">لا مهام اليوم</p>
            <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
              ننبهك أول ما يضيف المدرب مهمة جديدة.
            </p>
          </div>
        </div>
        <Button v="primary-default-full-2" className="relative w-[310px] min-h-[48px] shrink-0" t={['عرض معسكري']} />
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
