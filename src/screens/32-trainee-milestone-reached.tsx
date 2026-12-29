/** 32-Trainee-Milestone-Reached — Figma 167:2375 */
import { Art, After, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { change, go, set } from '../lib/actions';
import { AchievementBadge } from '../design-system/components';

export default function Screen32TraineeMilestoneReached() {
  return (
    <Screen name="32-trainee-milestone-reached" minHeight={770} layout="flex flex-col items-start" className="bg-theme-strong">
      <Art name="shape-26" className="absolute left-[80px] top-[calc(506px+var(--dt))] text-text-on-action" />
      <Art name="shape-27" className="absolute left-[-290.36px] bottom-0 text-art-ridge-far" />
      <Art name="shape-28" className="absolute left-[-257.95px] bottom-0 text-art-ridge-mid" />
      <Art name="shape-29" className="absolute right-[-77px] bottom-0 text-art-ridge-mid" />
      <div className="absolute inset-x-0 bottom-0 h-[calc(130px+var(--sab))] bleed-media bg-art-ridge-mid" />
      <StatusBarSpace />
      <div className="relative w-full shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[12px] pl-[12px]">
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[go('31-trainee-progress-mountain', 'back')]}
          label="إغلاق"
        >
          <Art name="x-24" className="relative text-text-on-action" />
        </Tap>
      </div>
      <div className="absolute inset-x-0 top-[calc(60px+var(--dt))] h-[320px]">
        <Art name="shape-300" className="absolute left-[calc(50%-150px)] top-[9px] text-action-primary" />
        <div className="absolute left-[calc(50%-98px)] w-[196px] top-[61px] h-[196px] bg-art-sun rounded-full" />
      </div>
      <Swap
        id={'32-trainee-milestone-reached/374:20216'}
        set="celebration-art"
        init="Step=2"
        className="absolute left-[calc(50%-196.5px)] w-[393px] top-[calc(50px+var(--dt))] h-[600px]"
      >
        <div className="absolute left-[calc(50%-196.5px)] w-[393px] top-[calc(50px+var(--dt))] h-[600px] overflow-hidden">
          <After seconds={0.4} on={[change('celebration-art', 'Step=3')]} />
          <div
            className="absolute origin-top-left w-[11px] h-[11px] left-[8.01px] top-[379.1px] bg-art-ridge-far rounded-[2px]"
            style={{ transform: 'matrix(0.92, 0.39, -0.39, 0.92, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[15px] h-[15px] left-[268.18px] top-[148.43px] bg-art-sun rounded-[2px]"
            style={{ transform: 'matrix(0.94, -0.34, 0.34, 0.94, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[15px] h-[15px] left-[179.13px] top-[268.01px] bg-text-on-action rounded-[2px]"
            style={{ transform: 'matrix(0.93, 0.36, -0.36, 0.93, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[3.6px] h-[19.2px] left-[311.98px] top-[179px] bg-surface-success rounded-full"
            style={{ transform: 'matrix(0.97, -0.26, 0.26, 0.97, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[9px] h-[9px] left-[238.6px] top-[232px] bg-surface-warning rounded-[2px]"
            style={{ transform: 'matrix(1, -0.02, 0.02, 1, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[13px] h-[13px] left-[307.13px] top-[271.06px] bg-art-ridge-far rounded-[2px]"
            style={{ transform: 'matrix(0.84, -0.54, 0.54, 0.84, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[16px] h-[16px] left-[101.06px] top-[150.8px] bg-art-sun rounded-[2px]"
            style={{ transform: 'matrix(0.97, 0.22, -0.22, 0.97, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[11px] h-[11px] left-[209.41px] top-[187.1px] bg-text-on-action rounded-[2px]"
            style={{ transform: 'matrix(0.82, -0.57, 0.57, 0.82, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[9px] h-[9px] left-[190.32px] top-[194px] bg-surface-success rounded-[2px]"
            style={{ transform: 'matrix(0.95, 0.31, -0.31, 0.95, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[10px] h-[10px] left-[262.2px] top-[184.36px] bg-surface-warning rounded-[2px]"
            style={{ transform: 'matrix(0.84, -0.54, 0.54, 0.84, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[14px] h-[14px] left-[99.37px] top-[154.21px] bg-art-ridge-far rounded-[2px]"
            style={{ transform: 'matrix(0.83, -0.56, 0.56, 0.83, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[4.95px] h-[26.4px] left-[176.39px] top-[178.19px] bg-art-sun rounded-full"
            style={{ transform: 'matrix(0.98, 0.19, -0.19, 0.98, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[14px] h-[14px] left-[91.14px] top-[227.35px] bg-text-on-action rounded-[2px]"
            style={{ transform: 'matrix(0.93, 0.36, -0.36, 0.93, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[14px] h-[14px] left-[249.46px] top-[209px] bg-surface-success rounded-[2px]"
            style={{ transform: 'matrix(0.98, -0.19, 0.19, 0.98, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[16px] h-[16px] left-[134.24px] top-[262px] bg-surface-warning rounded-[2px]"
            style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[11px] h-[11px] left-[197.78px] top-[248.88px] bg-art-ridge-far rounded-[2px]"
            style={{ transform: 'matrix(0.97, 0.24, -0.24, 0.97, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[9px] h-[9px] left-[206.68px] top-[118px] bg-art-sun rounded-[2px]"
            style={{ transform: 'matrix(0.9, -0.44, 0.44, 0.9, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[9px] h-[9px] left-[236.7px] top-[79.89px] bg-text-on-action rounded-[2px]"
            style={{ transform: 'matrix(0.77, -0.64, 0.64, 0.77, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[12px] h-[12px] left-[166.09px] top-[76.26px] bg-surface-success rounded-[2px]"
            style={{ transform: 'matrix(0.99, -0.12, 0.12, 0.99, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[7.2px] h-[38.4px] left-[365.47px] top-[364.98px] bg-surface-warning rounded-[2px]"
            style={{ transform: 'matrix(0.86, -0.52, 0.52, 0.86, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[8px] h-[8px] left-[198.28px] top-[127.41px] bg-art-ridge-far rounded-[2px]"
            style={{ transform: 'matrix(0.94, 0.34, -0.34, 0.94, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[10px] h-[10px] left-[135.4px] top-[260.57px] bg-art-sun rounded-[2px]"
            style={{ transform: 'matrix(0.95, -0.33, 0.33, 0.95, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[16px] h-[16px] left-[179.88px] top-[112.84px] bg-text-on-action rounded-[2px]"
            style={{ transform: 'matrix(0.93, 0.36, -0.36, 0.93, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[12px] h-[12px] left-[358.57px] top-[66.17px] bg-surface-success rounded-[2px]"
            style={{ transform: 'matrix(0.77, 0.64, -0.64, 0.77, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[8px] h-[8px] left-[167.23px] top-[42px] bg-surface-warning rounded-[2px]"
            style={{ transform: 'matrix(0.85, -0.53, 0.53, 0.85, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[14px] h-[14px] left-[377.18px] top-[240.46px] bg-art-ridge-far rounded-[2px]"
            style={{ transform: 'matrix(0.95, 0.33, -0.33, 0.95, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[8px] h-[8px] left-[60.23px] top-[240.12px] bg-art-sun rounded-[2px]"
            style={{ transform: 'matrix(0.93, -0.37, 0.37, 0.93, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[3.6px] h-[19.2px] left-[313.52px] top-[214.29px] bg-text-on-action rounded-full"
            style={{ transform: 'matrix(0.86, 0.52, -0.52, 0.86, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[16px] h-[16px] left-[40.69px] top-[288.27px] bg-surface-success rounded-[2px]"
            style={{ transform: 'matrix(0.8, 0.6, -0.6, 0.8, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[17px] h-[17px] left-[350.34px] top-[407.17px] bg-surface-warning rounded-[2px]"
            style={{ transform: 'matrix(0.93, -0.36, 0.36, 0.93, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[16px] h-[16px] left-[70.05px] top-[110px] bg-art-ridge-far rounded-[2px]"
            style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[13px] h-[13px] left-[236.22px] top-[163px] bg-art-sun rounded-[2px]"
            style={{ transform: 'matrix(0.98, 0.21, -0.21, 0.98, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[15px] h-[15px] left-[191.72px] top-[150.66px] bg-text-on-action rounded-[2px]"
            style={{ transform: 'matrix(0.99, 0.1, -0.1, 0.99, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[17px] h-[17px] left-[212.93px] top-[269px] bg-surface-success rounded-[2px]"
            style={{ transform: 'matrix(0.98, -0.19, 0.19, 0.98, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[14px] h-[14px] left-[237.58px] top-[97.82px] bg-surface-warning rounded-[2px]"
            style={{ transform: 'matrix(0.87, 0.48, -0.48, 0.87, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[7.65px] h-[40.8px] left-[274.34px] top-[125px] bg-art-ridge-far rounded-[2px]"
            style={{ transform: 'matrix(1, 0.02, -0.02, 1, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[14px] h-[14px] left-[119.67px] top-[84.78px] bg-art-sun rounded-[2px]"
            style={{ transform: 'matrix(1, -0.03, 0.03, 1, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[11px] h-[11px] left-[261.68px] top-[231px] bg-text-on-action rounded-[2px]"
            style={{ transform: 'matrix(0.94, -0.34, 0.34, 0.94, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[10px] h-[10px] left-[82.71px] top-[231.26px] bg-surface-success rounded-[2px]"
            style={{ transform: 'matrix(0.95, -0.31, 0.31, 0.95, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[12px] h-[12px] left-[193.93px] top-[277.23px] bg-surface-warning rounded-[2px]"
            style={{ transform: 'matrix(0.83, 0.56, -0.56, 0.83, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[16px] h-[16px] left-[213.72px] top-[140px] bg-art-ridge-far rounded-[2px]"
            style={{ transform: 'matrix(0.97, -0.24, 0.24, 0.97, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[13px] h-[13px] left-[141.3px] top-[193px] bg-art-sun rounded-[2px]"
            style={{ transform: 'matrix(0.95, -0.31, 0.31, 0.95, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[9px] h-[9px] left-[17.25px] top-[73.02px] bg-text-on-action rounded-[2px]"
            style={{ transform: 'matrix(0.86, 0.52, -0.52, 0.86, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[7.65px] h-[40.8px] left-[137.37px] top-[255.97px] bg-surface-success rounded-[2px]"
            style={{ transform: 'matrix(0.91, 0.42, -0.42, 0.91, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[10px] h-[10px] left-[58.55px] top-[283.22px] bg-surface-warning rounded-[2px]"
            style={{ transform: 'matrix(1, 0.05, -0.05, 1, 0, 0)' }}
          />
          <div
            className="absolute origin-top-left w-[15px] h-[15px] left-[240.65px] top-[282.76px] bg-art-ridge-far rounded-[2px]"
            style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
          />
          <Art name="shape-90" className="absolute left-[2px] top-[420px]" />
          <Art
            name="shape-90"
            className="absolute origin-top-left left-[391px] top-[420px]"
            style={{ transform: 'matrix(-1, 0, 0, 1, 0, 0)' }}
          />
        </div>
      </Swap>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-center pt-[20px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <AchievementBadge v="unlocked" className="relative w-[176px] h-[176px] shrink-0" t={['طالب', 'معسكر']} />
        <div className="relative w-[10px] h-[36px] shrink-0 overflow-hidden" />
        <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-on-brand-muted">اجتزت الاختبار</p>
        <p className="w-full shrink-0 text-center text-[24px] font-bold leading-[32px] text-text-on-action">شارة الممارس</p>
        <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-on-action">
          اجتزت اختبار مستوى الممارس.
        </p>
      </div>
      <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[12px] pb-[32px] pr-[20px] pl-[20px]">
        <Tap
          className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-action-inverse rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary"
          style={{ boxShadow: '4px 4px 0px 0px var(--action-primary)' }}
          on={[go('32b-trainee-badge-share', 'sheet')]}
        >
          <Art name="share" className="relative text-text-on-inverse" />
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-inverse">
            مشاركة الشارة
          </p>
        </Tap>
        <Tap
          className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] rounded-[12px]"
          on={[set('nav/badges-from', 'milestone'), go('33-trainee-badgeladder-default', 'forward')]}
        >
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">
            عرض سلّم الشارات
          </p>
        </Tap>
      </div>
    </Screen>
  );
}
