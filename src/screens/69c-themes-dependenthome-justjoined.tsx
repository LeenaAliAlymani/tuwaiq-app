/** 69c-Themes-DependentHome-JustJoined — Figma 834:35636 */
import { Art, MountainProgress, Screen, StatusBarSpace, Swap, Tap, img } from '../ui';
import { go, open, ref, set, when, eq } from '../lib/actions';
import { ListRow, SectionHeader } from '../design-system/components';

export default function Screen69cThemesDependenthomeJustjoined() {
  return (
    <Screen name="69c-themes-dependenthome-justjoined" camp="tuwaiq" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-24px] bottom-[calc(76px+var(--sab))] text-surface-motif opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-surface-motif opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center pt-[4px] pb-[16px] pr-[12px] pl-[12px]">
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
            on={[
              when([eq(ref('nav/dependent-from'), 'joined'), [go('48d-dependent-status-joined', 'back')]], [true, []]),
              when([eq(ref('nav/dependent-from'), 'journeys'), [go('63b-shared-journeys-default', 'back')]], [true, []]),
            ]}
            label="رجوع"
          >
            <Art name="chevron-right-24" className="relative text-icon-default" />
          </Tap>
          <div className="relative w-[40px] shrink-0 h-[40px] bg-surface-motif rounded-full overflow-hidden">
            <Swap
              id={'69c-themes-dependenthome-justjoined/I834:35645;626:2451'}
              scale={[160, 160, 0.25, 0.25]}
              set="avatar-hair-female"
              init="الخيار=1"
              bind={{ الخيار: 'avatar2/hair-f' }}
              className="absolute left-[0px] w-[40px] top-[-1.75px] h-[40px]"
            >
              <div className="absolute left-[0px] w-[40px] top-[-1.75px] h-[40px]">
                <div
                  className="absolute left-[0px] w-[40px] top-[0px] bottom-[0px]"
                  style={{ background: `url(${img('hair-f-1')}) center / contain no-repeat` }}
                />
              </div>
            </Swap>
            <Swap
              id={'69c-themes-dependenthome-justjoined/I834:35645;626:2453'}
              scale={[160, 160, 0.25, 0.25]}
              set="avatar-eyes"
              init="الخيار=5"
              bind={{ الخيار: 'avatar2/eyes' }}
              className="absolute left-[0px] w-[40px] top-[-1.75px] h-[40px]"
            >
              <div className="absolute left-[0px] w-[40px] top-[-1.75px] h-[40px]">
                <div className="absolute left-[0px] w-[40px] top-[0px] bottom-[0px]">
                  <div className="absolute left-[21.83px] w-[2.63px] top-[23.94px] h-[1.46px] bg-[#ffffff] rounded-full" />
                  <div className="absolute left-[15.96px] w-[2.37px] top-[23.94px] h-[1.46px] bg-[#ffffff] rounded-full" />
                  <div
                    className="absolute left-[13px] w-[14px] top-[20.46px] h-[5.71px]"
                    style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'69c-themes-dependenthome-justjoined/I834:35645;626:2455'}
              scale={[160, 160, 0.25, 0.25]}
              set="avatar-mouth"
              init="الخيار=1"
              bind={{ الخيار: 'avatar2/mouth' }}
              className="absolute left-[0px] w-[40px] top-[-0.5px] h-[40px]"
            >
              <div className="absolute left-[0px] w-[40px] top-[-0.5px] h-[40px]">
                <div className="absolute left-[0px] w-[40px] top-[0px] bottom-[0px]">
                  <div
                    className="absolute left-[15.75px] w-[8.5px] top-[25.42px] h-[3.15px]"
                    style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'69c-themes-dependenthome-justjoined/I834:35645;626:2457'}
              scale={[160, 160, 0.25, 0.25]}
              set="avatar-accessory"
              init="الخيار=0"
              bind={{ الخيار: 'avatar2/accessory' }}
              className="absolute left-[0px] w-[40px] top-[-1.75px] h-[40px]"
            >
              <div className="absolute left-[0px] w-[40px] top-[-1.75px] h-[40px]">
                <div className="absolute left-[0px] w-[40px] top-[0px] bottom-[0px]" />
              </div>
            </Swap>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-start pr-[8px]">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">مرحبًا نورة</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">الأحد 20 ديسمبر</p>
          </div>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[20px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-dependent-mint rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-dependent-mint-motif overflow-hidden">
          <div className="absolute right-[28px] w-[28px] top-[0px] h-[28px] bg-dependent-mint-motif rounded-[4px]" />
          <div className="absolute right-[0px] w-[28px] top-[0px] h-[28px] bg-dependent-mint-motif rounded-[4px]" />
          <div className="absolute left-[0px] w-[28px] top-[178px] h-[28px] bg-dependent-mint-motif rounded-[4px]" />
          <div className="absolute left-[28px] w-[28px] top-[178px] h-[28px] bg-dependent-mint-motif rounded-[4px]" />
          <div className="absolute left-[0px] w-[28px] top-[206px] h-[28px] bg-dependent-mint-motif rounded-[4px]" />
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">معسكرك الحالي</p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
              يبدأ 10 يناير
            </p>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
              <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">التقنيات الحديثة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">أنجزت 0%</p>
            </div>
            <Art name="shield-56" className="relative" />
          </div>
          <MountainProgress className="relative w-[319px] h-[94px] shrink-0" percent={0} size="wide" />
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
          <Tap
            className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-center"
            on={[set('nav/attendance-from', 'noura'), set('user/home', 'dependent'), go('26-trainee-attendancelog-default', 'forward')]}
          >
            <Art name="attend-48" className="relative" />
            <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">الحضور</p>
          </Tap>
          <Tap
            className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-center"
            on={[set('nav/assignment-from', 'noura'), set('user/home', 'dependent'), go('30-trainee-assignment-submission', 'forward')]}
          >
            <Art name="folder-48" className="relative" />
            <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">المشاريع</p>
          </Tap>
          <Tap
            className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-center"
            on={[
              set('toast/title', 'بدأ التحميل'),
              set('toast/body', 'تلقى الملف في تطبيق الملفات.'),
              open('00c-shared-toastoverlay', 'fade'),
            ]}
          >
            <div className="relative w-[48px] h-[48px] shrink-0 flex justify-center items-center bg-dependent-mint rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-dependent-mint-motif">
              <div className="relative w-[24px] shrink-0 h-[24px]">
                <Art name="vector-6" className="absolute left-[4px] top-[2px] text-icon-default" />
              </div>
            </div>
            <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">الوثائق</p>
          </Tap>
          <Tap
            className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-center"
            on={[set('nav/content-from', 'noura'), set('user/home', 'dependent'), go('29-trainee-content-platform', 'forward')]}
          >
            <Art name="book-48" className="relative" />
            <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">المحتوى</p>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <SectionHeader
            v="on"
            className="relative w-full min-h-[44px] shrink-0"
            t={['أول يوم لك', 'عرض المزيد']}
            a={[[set('nav/events-from', 'noura'), set('user/home', 'dependent'), go('15-shared-keyevents-list', 'forward')]]}
          />
          <ListRow
            v="chevron-4"
            className="relative w-full shrink-0"
            t={['لقاء الترحيب والتعريف', 'الأحد 10 يناير، 10:00 ص، القاعة 3']}
            a={[[set('nav/events-from', 'noura'), set('user/home', 'dependent'), go('15-shared-keyevents-list', 'forward')]]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-dependent-mint rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-dependent-mint-motif overflow-hidden">
          <div className="absolute left-[0px] w-[28px] top-[48px] h-[28px] bg-dependent-mint-motif rounded-[4px]" />
          <div className="absolute left-[28px] w-[28px] top-[48px] h-[28px] bg-dependent-mint-motif rounded-[4px]" />
          <div className="absolute left-[0px] w-[28px] top-[76px] h-[28px] bg-dependent-mint-motif rounded-[4px]" />
          <p className="w-full shrink-0 relative text-right text-[14px] font-semibold leading-[20px] text-theme-text">محطتك الأولى</p>
          <p className="w-full shrink-0 relative text-right text-[16px] font-semibold leading-[24px] text-text-primary">بداية الطريق</p>
          <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">
            تنفتح لك أول قطعة من الجبل مع أول مشروع.
          </p>
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
