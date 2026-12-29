/** 24-Trainee-Barcode-Online — Figma 166:2039 */
import { Art, After, Screen, Swap, TabBar, Tap, Value } from '../ui';
import { change, go, ref, set, when, eq } from '../lib/actions';

export default function Screen24TraineeBarcodeOnline() {
  return (
    <Screen name="24-trainee-barcode-online" minHeight={793} className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-1px] top-[calc(70px+var(--dt))] text-art-sky" />
      <Art name="pixel-wave" className="absolute right-[-79px] bottom-[calc(144px+var(--sab))] text-art-sky" />
      <Art name="pixel-wave" className="absolute left-[-40px] bottom-[calc(184px+var(--sab))] text-art-sky" />
      <Art name="shape-24" className="absolute left-[112px] top-[calc(-10px+var(--dt))] text-art-ridge-far" />
      <Art name="shape-25" className="absolute right-[112px] top-[calc(-10px+var(--dt))] text-art-ridge-mid" />
      <div className="absolute right-[12px] w-[46px] top-[calc(63px+var(--dt))] flex justify-start items-center bg-surface-card rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[
            when([eq(ref('nav/qr-from'), 'trainee'), [go('23-trainee-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/qr-from'), 'trainer'), [go('50-trainer-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/qr-from'), 'empty'), [go('23-trainee-home-empty', 'back')]], [true, []]),
            when([eq(ref('nav/qr-from'), 'timer'), [go('23b-trainee-home-sessiontimer', 'back')]], [true, []]),
          ]}
          label="رجوع"
        >
          <Art name="chevron-right-24" className="relative text-text-primary" />
        </Tap>
      </div>
      <div
        className="absolute left-[24px] right-[24px] top-[calc(122px+var(--dt))] h-[632px] bg-surface-sheet rounded-[32px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
        style={{ boxShadow: '0px 8px 24px 0px #2a1c6b1a' }}
      >
        <div className="absolute left-[calc(50%-28px)] w-[56px] top-[14px] h-[12px] bg-art-ridge-front rounded-full" />
        <div className="absolute left-[32px] right-[32px] top-[468px] flex flex-col gap-[2px] items-center">
          <p className="w-full shrink-0 text-center text-[24px] font-bold leading-[32px] text-text-primary">شهد العتيبي</p>
          <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
            معسكر تصميم تجربة المستخدم
          </p>
          <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-secondary">رقم المتدرب TW-2048</p>
        </div>
        <div className="absolute left-[calc(50%-91.5px)] w-[183px] top-[558px] flex gap-[8px] justify-start items-center pt-[8px] pb-[8px] pr-[14px] pl-[14px] bg-surface-success rounded-[12px]">
          <Art name="circle-check-20" className="relative text-text-success" />
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-success">
            <Value of="qr/status" />
          </p>
        </div>
        <Swap
          id={'24-trainee-barcode-online/524:27466'}
          set="code-glow"
          init="Step=1"
          className="absolute left-[calc(50%-144px)] w-[288px] top-[116px] h-[288px]"
        >
          <div className="absolute left-[calc(50%-144px)] w-[288px] top-[116px] h-[288px] bg-art-qr-panel rounded-[28px] overflow-hidden">
            <After seconds={0} on={[change('code-glow', 'Step=2')]} />
            <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.23]" />
            <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.28]" />
            <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.32]" />
            <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.37]" />
            <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.41]" />
            <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.46]" />
            <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.5]" />
            <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.55]" />
            <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.6]" />
            <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.64]" />
            <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.69]" />
            <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.73]" />
            <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.77]" />
            <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.82]" />
            <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.87]" />
            <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.91]" />
            <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.95]" />
            <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px]" />
            <div className="absolute left-[12px] w-[10px] top-[167.36px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[12px] w-[10px] top-[186.27px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[12px] w-[10px] top-[205.18px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[12px] w-[10px] top-[224.09px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[12px] w-[10px] top-[243px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[35px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[53.91px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[72.82px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[91.73px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[110.64px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[129.55px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[148.45px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[167.36px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[186.27px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[205.18px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[224.09px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[243px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[266px] w-[10px] top-[243px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[266px] w-[10px] top-[224.09px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[266px] w-[10px] top-[205.18px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[266px] w-[10px] top-[186.27px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[266px] w-[10px] top-[167.36px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[266px] w-[10px] top-[148.45px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[266px] w-[10px] top-[129.55px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[266px] w-[10px] top-[110.64px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[266px] w-[10px] top-[91.73px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[266px] w-[10px] top-[72.82px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[266px] w-[10px] top-[53.91px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[266px] w-[10px] top-[35px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
            <div className="absolute left-[32px] w-[224px] top-[32px] h-[224px] bg-art-qr-tile rounded-[18px]" />
          </div>
        </Swap>
        <Swap
          id={'24-trainee-barcode-online/280:7343'}
          set="rotating-code"
          init="Code=A, Time=30"
          className="absolute left-[calc(50%-150px)] w-[300px] top-[124px] h-[324px]"
        >
          <div className="absolute left-[calc(50%-150px)] w-[300px] top-[124px] h-[324px]">
            <After seconds={0.01} on={[change('rotating-code', 'Code=A, Time=20')]} />
            <Art name="shape-198" className="absolute left-[51px] top-[37px] text-text-primary" />
            <p className="absolute left-[10px] w-[280px] top-[289px] h-[20px] text-center text-[14px] font-normal leading-[20px] text-text-secondary">
              يتغيّر الرمز تلقائيًا كل 30 ثانية
            </p>
            <div className="absolute left-[50px] w-[200px] top-[316px] h-[6px] bg-art-sun rounded-full opacity-[0.5]" />
            <div className="absolute left-[50px] w-[200px] top-[316px] h-[6px] bg-text-on-inverse rounded-full" />
          </div>
        </Swap>
        <Swap
          id={'24-trainee-barcode-online/732:18432'}
          set="scan-type"
          init="النوع=حضور"
          bind={{ النوع: 'qr/mode' }}
          t={{ label: 'تسجيل انصراف' }}
          className="absolute left-[20px] right-[20px] top-[44px] h-[52px]"
        >
          <div className="absolute left-[20px] right-[20px] top-[44px] h-[52px] flex gap-[4px] justify-end items-start pt-[4px] pb-[4px] pr-[4px] pl-[4px] bg-surface-brand-soft rounded-[14px]">
            <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center bg-action-primary rounded-[10px] overflow-hidden">
              <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
                تسجيل حضور
              </p>
            </div>
            <Tap
              className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center rounded-[10px] overflow-hidden"
              on={[set('qr/mode', 'انصراف'), set('qr/status', 'جاهز لتسجيل الانصراف'), change('scan-type', 'النوع=انصراف')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                تسجيل انصراف
              </p>
            </Tap>
          </div>
        </Swap>
      </div>
      <TabBar
        active={-1}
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
