/** 23-Trainee-Home-Empty — Figma 192:8913 */
import { Art, Screen, StatusBarSpace, Swap, TabBar, Tap, img } from '../ui';
import { change, go, ref, set, when, eq, neq, and } from '../lib/actions';
import { ArtCamp, AssistantButton, Button } from '../design-system/components';

export default function Screen23TraineeHomeEmpty() {
  return (
    <Screen name="23-trainee-home-empty" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 bleed-bar flex flex-col items-start bg-theme-soft">
        <StatusBarSpace />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[8px] pb-[16px] pr-[20px] pl-[20px]">
          <div className="relative w-[44px] shrink-0 h-[44px] bg-surface-motif rounded-full overflow-hidden">
            <Swap
              id={'23-trainee-home-empty/I192:8914;189:10213;626:2451'}
              scale={[160, 160, 0.275, 0.275]}
              set="avatar-hair-female"
              init="الخيار=1"
              bind={{ الخيار: 'avatar2/hair-f' }}
              className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]"
            >
              <div className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]">
                <div
                  className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]"
                  style={{ background: `url(${img('hair-f-1')}) center / contain no-repeat` }}
                />
              </div>
            </Swap>
            <Swap
              id={'23-trainee-home-empty/I192:8914;189:10213;626:2453'}
              scale={[160, 160, 0.275, 0.275]}
              set="avatar-eyes"
              init="الخيار=5"
              bind={{ الخيار: 'avatar2/eyes' }}
              className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]"
            >
              <div className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]">
                <div className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]">
                  <div className="absolute left-[24.01px] w-[2.89px] top-[26.34px] h-[1.6px] bg-[#ffffff] rounded-full" />
                  <div className="absolute left-[17.56px] w-[2.6px] top-[26.34px] h-[1.6px] bg-[#ffffff] rounded-full" />
                  <div
                    className="absolute left-[14.3px] w-[15.4px] top-[22.5px] h-[6.29px]"
                    style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'23-trainee-home-empty/I192:8914;189:10213;626:2455'}
              scale={[160, 160, 0.275, 0.275]}
              set="avatar-mouth"
              init="الخيار=1"
              bind={{ الخيار: 'avatar2/mouth' }}
              className="absolute left-[0px] w-[44px] top-[-0.55px] h-[44px]"
            >
              <div className="absolute left-[0px] w-[44px] top-[-0.55px] h-[44px]">
                <div className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]">
                  <div
                    className="absolute left-[17.33px] w-[9.35px] top-[27.97px] h-[3.47px]"
                    style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'23-trainee-home-empty/I192:8914;189:10213;626:2457'}
              scale={[160, 160, 0.275, 0.275]}
              set="avatar-accessory"
              init="الخيار=0"
              bind={{ الخيار: 'avatar2/accessory' }}
              className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]"
            >
              <div className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]">
                <div className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]" />
              </div>
            </Swap>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">مرحبًا شهد</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">الأحد 20 ديسمبر</p>
          </div>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-action-primary rounded-[14px] overflow-hidden"
            on={[set('nav/qr-from', 'empty'), go('24-trainee-barcode-online', 'back')]}
            label="رمز QR"
          >
            <Art name="qr" className="relative text-text-on-action" />
          </Tap>
          <Swap
            id={'23-trainee-home-empty/I192:8914;278:1385'}
            set="bell"
            init="State=New"
            className="relative w-[44px] shrink-0 h-[44px]"
            on={[
              set('nav/notifications-from', 'trainee-empty'),
              change('bell', 'State=Read'),
              go('61-shared-notifications-default', 'fade'),
            ]}
          >
            <Tap
              className="relative w-[44px] shrink-0 h-[44px]"
              on={[
                set('nav/notifications-from', 'trainee-empty'),
                change('bell', 'State=Read'),
                go('61-shared-notifications-default', 'fade'),
              ]}
              label="الإشعارات"
            >
              <div className="absolute left-[10px] w-[24px] top-[10px] h-[24px]">
                <Art name="vector" className="absolute left-[3px] top-[2px] text-text-primary" />
              </div>
              <div className="absolute left-[26px] w-[8px] top-[10px] h-[8px] bg-status-alert rounded-full" />
            </Tap>
          </Swap>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] justify-center items-center pt-[20px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-[310px] shrink-0 flex flex-col gap-[16px] items-center">
          <ArtCamp v="default" className="relative w-[267px] h-[210px] shrink-0" />
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">لا معسكر حالي</p>
            <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
              يظهر معسكرك وجدولك هنا بعد انضمامك.
            </p>
          </div>
        </div>
        <Button v="primary-default-full-2" className="relative w-[310px] min-h-[48px] shrink-0" t={['استكشاف الأنشطة']} />
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'trainee-empty'), go('70-trainee-assistant-start', 'forward')]]}
      />
      <TabBar
        active={0}
        items={[
          {
            label: 'الرئيسية',
            icon: 'house',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09-guest-home', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('23-trainee-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('44-shared-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('50-trainer-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('39-graduate-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('59-executive-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('20b-applicant-home-status', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('49-dependent-home-under18-assumption', 'fade')]], [true, []]),
            ],
          },
          { label: 'اكتشف', icon: 'compass', on: [set('user/home', 'trainee'), go('10-visitor-activities-all', 'fade')] },
          {
            label: 'مبادراتي',
            icon: 'route',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09d-guest-journeys', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('63b2-trainee-journeys-shahad', 'fade')]], [true, []]),
              when(
                [and(neq(ref('user/home'), 'guest'), neq(ref('user/home'), 'trainee')), [go('63b-shared-journeys-default', 'fade')]],
                [true, []],
              ),
            ],
          },
          {
            label: 'حسابي',
            icon: 'user',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09e-guest-profile', 'fade')]], [true, []]),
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
