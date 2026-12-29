/** 28b-Trainee-Trainer-Notes — Figma 915:37666 */
import { Art, Screen, StatusBarSpace, Swap, TabBar, img } from '../ui';
import { go, ref, set, when, eq } from '../lib/actions';
import { StatusTag, TopBar } from '../design-system/components';

export default function Screen28bTraineeTrainerNotes() {
  return (
    <Screen name="28b-trainee-trainer-notes" size="wide" layout="flex flex-col items-end" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['ملاحظات المدرب']}
        a={[[go('28-trainee-bootcamp-overview', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 card-grid flex flex-col gap-[12px] items-end pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[4px] pb-[8px] overflow-hidden">
          <div className="relative w-[40px] shrink-0 h-[40px] bg-surface-motif rounded-full overflow-hidden">
            <Swap
              id={'28b-trainee-trainer-notes/I915:37706;626:2462'}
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
              id={'28b-trainee-trainer-notes/I915:37706;675:3676'}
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
              id={'28b-trainee-trainer-notes/I915:37706;626:2466'}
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
              id={'28b-trainee-trainer-notes/I915:37706;626:2468'}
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
          <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
            <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">المدرب عبدالله</p>
            <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[20px] text-text-secondary">3 ملاحظات على مشاريعك</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">المشروع 3: النموذج الأولي</p>
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">19 ديسمبر</p>
            </div>
            <StatusTag v="warning" className="relative shrink-0 h-[24px]" t={['قبل التسليم']} />
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Art name="pencil-32" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-semibold leading-[16px] text-text-action">للتحسين</p>
              <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
                ركّزي على المهمة الأساسية، واختبري النموذج مع ثلاثة مشاركين.
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">المشروع 2: خريطة الرحلة</p>
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">12 ديسمبر</p>
            </div>
            <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['89/100']} />
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Art name="check-32" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-semibold leading-[16px] text-text-success">نقاط القوة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
                الخريطة تغطي كل مراحل رحلة المراجع.
              </p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Art name="pencil-32" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-semibold leading-[16px] text-text-action">للتحسين</p>
              <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
                أضيفي مشاعر المستخدم في كل مرحلة.
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">المشروع 1: أبحاث المستخدم</p>
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">3 ديسمبر</p>
            </div>
            <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['95/100']} />
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Art name="check-32" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-semibold leading-[16px] text-text-success">نقاط القوة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
                أسئلة المقابلات واضحة وغير موجّهة.
              </p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Art name="pencil-32" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-semibold leading-[16px] text-text-action">للتحسين</p>
              <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
                اكتبي النتائج في نقاط أقصر.
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full h-[100px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={2}
        items={[
          {
            label: 'الرئيسية',
            icon: 'house',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('23-trainee-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('23-trainee-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('44-shared-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('50-trainer-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('39-graduate-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('59-executive-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('20b-applicant-home-status', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('49-dependent-home-under18-assumption', 'fade')]], [true, []]),
            ],
          },
          {
            label: 'اكتشف',
            icon: 'compass',
            on: [when([eq(ref('user/home'), 'guest'), [set('user/home', 'trainee')]], [true, []]), go('10-visitor-activities-all', 'fade')],
          },
          { label: 'مبادراتي', icon: 'route', on: [go('63b2-trainee-journeys-shahad', 'fade')] },
          {
            label: 'حسابي',
            icon: 'user',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('63a-trainee-profile-star', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('63a-trainee-profile-star', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
            ],
          },
        ]}
      />
    </Screen>
  );
}
