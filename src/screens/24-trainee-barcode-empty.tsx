/** 24-Trainee-Barcode-Empty — Figma 192:9315 */
import { Screen, StatusBarSpace, TabBar } from '../ui';
import { go, ref, set, when, eq, neq, and } from '../lib/actions';
import { ArtBarcode, Button, TopBar } from '../design-system/components';

export default function Screen24TraineeBarcodeEmpty() {
  return (
    <Screen name="24-trainee-barcode-empty" layout="flex flex-col items-start" className="bg-surface-brand-soft">
      <StatusBarSpace />
      <TopBar v="none" className="relative w-full min-h-[56px] shrink-0" t={['رمز QR']} a={[[go('23-trainee-home-default', 'back')]]} />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] justify-center items-center pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-[310px] shrink-0 flex flex-col gap-[16px] items-center">
          <ArtBarcode v="default" className="relative w-[267px] h-[210px] shrink-0" />
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">رمزك غير جاهز</p>
            <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
              يظهر بعد انضمامك الرسمي إلى معسكر.
            </p>
          </div>
        </div>
        <Button v="primary-default-full-2" className="relative w-[310px] min-h-[48px] shrink-0" t={['متابعة الطلب']} />
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={-1}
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
