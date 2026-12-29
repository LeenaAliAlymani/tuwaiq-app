/** حالات المكونات التفاعلية (Component Sets) كما هي في Figma */
import { Art, After, Swap, Tap, Toggle, Value, img, cx } from '../ui';
import { change, ref, set, when, eq, add, sub, lt } from '../lib/actions';
import type { VariantSet } from '../ui/Swap';

// إضافة / مؤشر تحميل
export const LoaderSet: VariantSet = {
  'الدوران=0': ({ className, on }) => (
    <>
      <After seconds={0.18} on={[change('loader', 'الدوران=1')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-20" className="absolute left-[0px] top-[0px] bottom-[0px] text-text-on-action opacity-[0.3]" />
        <Art name="shape-11" className="absolute left-[0px] top-[0px] bottom-[0px] text-text-on-action" />
      </Tap>
    </>
  ),
  'الدوران=1': ({ className, on }) => (
    <>
      <After seconds={0.18} on={[change('loader', 'الدوران=2')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-20" className="absolute left-[0px] top-[0px] bottom-[0px] text-text-on-action opacity-[0.3]" />
        <Art name="shape-48" className="absolute left-[0px] top-[0px] bottom-[0px] text-text-on-action" />
      </Tap>
    </>
  ),
  'الدوران=2': ({ className, on }) => (
    <>
      <After seconds={0.18} on={[change('loader', 'الدوران=3')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-20" className="absolute left-[0px] top-[0px] bottom-[0px] text-text-on-action opacity-[0.3]" />
        <Art name="shape-49" className="absolute left-[0px] top-[0px] bottom-[0px] text-text-on-action" />
      </Tap>
    </>
  ),
  'الدوران=3': ({ className, on }) => (
    <>
      <After seconds={0.18} on={[change('loader', 'الدوران=0')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-20" className="absolute left-[0px] top-[0px] bottom-[0px] text-text-on-action opacity-[0.3]" />
        <Art name="shape-50" className="absolute left-[0px] top-[0px] bottom-[0px] text-text-on-action" />
      </Tap>
    </>
  ),
};

// إضافة / رمز الدولة / كبير
export const CountryCodeLargeSet: VariantSet = {
  'الحالة=مغلق': ({ className, ic }) => (
    <>
      <Tap on={[change('country-code-large', 'الحالة=مفتوح')]} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[92px] top-[0px] h-[56px] flex justify-between items-center pr-[12px] pl-[12px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
            <Value of="phone/code" />
          </p>
          <Art name={ic('إضافة / icon / chevron-down', 'chevron-down')} className="relative text-icon-default" />
        </div>
      </Tap>
    </>
  ),
  'الحالة=مفتوح': ({ className, on, t, ic }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <Tap
          className="absolute left-[0px] w-[92px] top-[0px] h-[56px] flex justify-between items-center pr-[12px] pl-[12px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-focus overflow-hidden"
          on={[change('country-code-large', 'الحالة=مغلق')]}
        >
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
            <Value of="phone/code" />
          </p>
          <Art name={ic('إضافة / icon / chevron-down', 'chevron-down')} className="relative text-icon-default" />
        </Tap>
        <div
          className="absolute left-[0px] w-[220px] top-[60px] flex flex-col items-end pt-[4px] pb-[4px] pr-[4px] pl-[4px] bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
          style={{ boxShadow: '0px 8px 24px 0px var(--shadow-brand-14)' }}
        >
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-between items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('phone/code', '‎+966'), change('country-code-large', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('السعودية', 'السعودية')}
            </p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              {t('‎+966', '‎+966')}
            </p>
          </Tap>
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-between items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('phone/code', '‎+971'), change('country-code-large', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('الإمارات', 'الإمارات')}
            </p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              {t('‎+971', '‎+971')}
            </p>
          </Tap>
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-between items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('phone/code', '‎+965'), change('country-code-large', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('الكويت', 'الكويت')}
            </p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              {t('‎+965', '‎+965')}
            </p>
          </Tap>
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-between items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('phone/code', '‎+973'), change('country-code-large', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('البحرين', 'البحرين')}
            </p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              {t('‎+973', '‎+973')}
            </p>
          </Tap>
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-between items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('phone/code', '‎+974'), change('country-code-large', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('قطر', 'قطر')}
            </p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              {t('‎+974', '‎+974')}
            </p>
          </Tap>
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-between items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('phone/code', '‎+968'), change('country-code-large', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('عُمان', 'عُمان')}
            </p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              {t('‎+968', '‎+968')}
            </p>
          </Tap>
        </div>
      </Tap>
    </>
  ),
};

// Modern/Password Rule
export const ModernPasswordRuleSet: VariantSet = {
  'State=Unmet': ({ className, on, t }) => (
    <>
      <After seconds={1.5} on={[change('modern-password-rule', 'State=Met')]} />
      <Tap on={on} className={cx(className, 'flex gap-[8px] justify-end items-center')}>
        <div className="relative w-[18px] shrink-0 h-[18px] flex justify-center items-center rounded-[5px] overflow-hidden">
          <div className="relative w-[6px] shrink-0 h-[6px] bg-border-strong rounded-full" />
        </div>
        <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">
          {t('التسمية', '8 أحرف على الأقل')}
        </p>
      </Tap>
    </>
  ),
  'State=Met': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'flex gap-[8px] justify-end items-center')}>
        <Art name="check-18" className="relative text-text-success" />
        <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
          {t('التسمية', '8 أحرف على الأقل')}
        </p>
      </Tap>
    </>
  ),
};

// إضافة / Favorite
export const FavoriteSet: VariantSet = {
  'State=Off': ({ className }) => (
    <>
      <Tap on={[change('favorite', 'State=On')]} className={cx(className, 'bg-surface-sheet rounded-full')}>
        <Art name="shape-13" className="absolute left-[12px] top-[13.98px]" />
      </Tap>
    </>
  ),
  'State=On': ({ className }) => (
    <>
      <Tap on={[change('favorite', 'State=Off')]} className={cx(className, 'bg-surface-sheet rounded-full')}>
        <Art name="shape-15" className="absolute left-[12px] top-[13.98px] text-status-alert" />
      </Tap>
    </>
  ),
};

// إضافة / Filter Chip
export const FilterChipSet: VariantSet = {
  'State=Default': ({ className, t }) => (
    <>
      <Tap
        on={[change('filter-chip', 'State=Selected')]}
        className={cx(
          className,
          'flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
        )}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
          {t('label', 'الكل')}
        </p>
      </Tap>
    </>
  ),
  'State=Selected': ({ className, t, ic }) => (
    <>
      <Tap
        on={[change('filter-chip', 'State=Default')]}
        className={cx(className, 'flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full')}
      >
        <Art name={ic('icon / check', 'check-2')} className="relative text-text-on-action" />
        <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
          {t('label', 'الكل')}
        </p>
      </Tap>
    </>
  ),
  'State=Pressed': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-motif rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
        )}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
          {t('label', 'الكل')}
        </p>
      </Tap>
    </>
  ),
  'State=Disabled': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-disabled rounded-full')}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">
          {t('label', 'الكل')}
        </p>
      </Tap>
    </>
  ),
};

// إضافة / إضاءة حول الرمز
export const CodeGlowSet: VariantSet = {
  'Step=1': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=2')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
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
      </Tap>
    </>
  ),
  'Step=2': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=3')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[12px] w-[10px] top-[167.36px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[12px] w-[10px] top-[186.27px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[12px] w-[10px] top-[205.18px] h-[10px] bg-art-light-mint rounded-[2.5px]" />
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
      </Tap>
    </>
  ),
  'Step=3': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=4')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[12px] w-[10px] top-[167.36px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[12px] w-[10px] top-[186.27px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[12px] w-[10px] top-[205.18px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[12px] w-[10px] top-[224.09px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[12px] w-[10px] top-[243px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[35px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px]" />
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
      </Tap>
    </>
  ),
  'Step=4': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=5')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[12px] w-[10px] top-[167.36px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[12px] w-[10px] top-[186.27px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[12px] w-[10px] top-[205.18px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[12px] w-[10px] top-[224.09px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[12px] w-[10px] top-[243px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[35px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[53.91px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[72.82px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[91.73px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px]" />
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
      </Tap>
    </>
  ),
  'Step=5': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=6')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[12px] w-[10px] top-[167.36px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[12px] w-[10px] top-[186.27px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[12px] w-[10px] top-[205.18px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[12px] w-[10px] top-[224.09px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[12px] w-[10px] top-[243px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[35px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[53.91px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[72.82px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[91.73px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[110.64px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[129.55px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[148.45px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px]" />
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
      </Tap>
    </>
  ),
  'Step=6': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=7')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[12px] w-[10px] top-[167.36px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[12px] w-[10px] top-[186.27px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[12px] w-[10px] top-[205.18px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[12px] w-[10px] top-[224.09px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[12px] w-[10px] top-[243px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[35px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[53.91px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[72.82px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[91.73px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[110.64px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[129.55px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[148.45px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[167.36px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[186.27px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[205.18px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px]" />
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
      </Tap>
    </>
  ),
  'Step=7': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=8')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[167.36px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[12px] w-[10px] top-[186.27px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[12px] w-[10px] top-[205.18px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[12px] w-[10px] top-[224.09px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[12px] w-[10px] top-[243px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[35px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[53.91px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[72.82px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[91.73px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[110.64px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[129.55px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[148.45px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[167.36px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[186.27px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[205.18px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[224.09px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[243px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[266px] w-[10px] top-[243px] h-[10px] bg-art-light-violet rounded-[2.5px]" />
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
      </Tap>
    </>
  ),
  'Step=8': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=9')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[167.36px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[186.27px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[205.18px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[224.09px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[12px] w-[10px] top-[243px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[35px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[53.91px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[72.82px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[91.73px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[110.64px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[129.55px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[148.45px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[167.36px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[186.27px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[205.18px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[224.09px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[243px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[266px] w-[10px] top-[243px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[266px] w-[10px] top-[224.09px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[266px] w-[10px] top-[205.18px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[266px] w-[10px] top-[186.27px] h-[10px] bg-art-light-mint rounded-[2.5px]" />
        <div className="absolute left-[266px] w-[10px] top-[167.36px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[266px] w-[10px] top-[148.45px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[266px] w-[10px] top-[129.55px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[266px] w-[10px] top-[110.64px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[266px] w-[10px] top-[91.73px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[266px] w-[10px] top-[72.82px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[266px] w-[10px] top-[53.91px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[266px] w-[10px] top-[35px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[32px] w-[224px] top-[32px] h-[224px] bg-art-qr-tile rounded-[18px]" />
      </Tap>
    </>
  ),
  'Step=9': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=10')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[167.36px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[186.27px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[205.18px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[224.09px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[243px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[35px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[53.91px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[72.82px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[91.73px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[110.64px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[129.55px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[148.45px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[167.36px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[186.27px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[205.18px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[224.09px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[243px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[266px] w-[10px] top-[243px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[266px] w-[10px] top-[224.09px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[266px] w-[10px] top-[205.18px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[266px] w-[10px] top-[186.27px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[266px] w-[10px] top-[167.36px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[266px] w-[10px] top-[148.45px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[266px] w-[10px] top-[129.55px] h-[10px] bg-art-light-violet rounded-[2.5px]" />
        <div className="absolute left-[266px] w-[10px] top-[110.64px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[266px] w-[10px] top-[91.73px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[266px] w-[10px] top-[72.82px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[266px] w-[10px] top-[53.91px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[266px] w-[10px] top-[35px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[32px] w-[224px] top-[32px] h-[224px] bg-art-qr-tile rounded-[18px]" />
      </Tap>
    </>
  ),
  'Step=10': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=11')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[167.36px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[186.27px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[205.18px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[224.09px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[243px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[35px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[53.91px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[72.82px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[91.73px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[110.64px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[129.55px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[148.45px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[167.36px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[186.27px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[205.18px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[224.09px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[243px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[266px] w-[10px] top-[243px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[266px] w-[10px] top-[224.09px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[266px] w-[10px] top-[205.18px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[266px] w-[10px] top-[186.27px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[266px] w-[10px] top-[167.36px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[266px] w-[10px] top-[148.45px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[266px] w-[10px] top-[129.55px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[266px] w-[10px] top-[110.64px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[266px] w-[10px] top-[91.73px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[266px] w-[10px] top-[72.82px] h-[10px] bg-art-light-mint rounded-[2.5px]" />
        <div className="absolute left-[266px] w-[10px] top-[53.91px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[266px] w-[10px] top-[35px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[32px] w-[224px] top-[32px] h-[224px] bg-art-qr-tile rounded-[18px]" />
      </Tap>
    </>
  ),
  'Step=11': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=12')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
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
        <div className="absolute left-[167.36px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[186.27px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[205.18px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[224.09px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[243px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[266px] w-[10px] top-[243px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[266px] w-[10px] top-[224.09px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[266px] w-[10px] top-[205.18px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[266px] w-[10px] top-[186.27px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[266px] w-[10px] top-[167.36px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[266px] w-[10px] top-[148.45px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[266px] w-[10px] top-[129.55px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[266px] w-[10px] top-[110.64px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[266px] w-[10px] top-[91.73px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[266px] w-[10px] top-[72.82px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[266px] w-[10px] top-[53.91px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[266px] w-[10px] top-[35px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[32px] w-[224px] top-[32px] h-[224px] bg-art-qr-tile rounded-[18px]" />
      </Tap>
    </>
  ),
  'Step=12': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=13')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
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
        <div className="absolute left-[224.09px] w-[10px] top-[266px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[243px] w-[10px] top-[266px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[266px] w-[10px] top-[243px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[266px] w-[10px] top-[224.09px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[266px] w-[10px] top-[205.18px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[266px] w-[10px] top-[186.27px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[266px] w-[10px] top-[167.36px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[266px] w-[10px] top-[148.45px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[266px] w-[10px] top-[129.55px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[266px] w-[10px] top-[110.64px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[266px] w-[10px] top-[91.73px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[266px] w-[10px] top-[72.82px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[266px] w-[10px] top-[53.91px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[266px] w-[10px] top-[35px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[32px] w-[224px] top-[32px] h-[224px] bg-art-qr-tile rounded-[18px]" />
      </Tap>
    </>
  ),
  'Step=13': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=14')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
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
        <div className="absolute left-[266px] w-[10px] top-[224.09px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[266px] w-[10px] top-[205.18px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[266px] w-[10px] top-[186.27px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[266px] w-[10px] top-[167.36px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[266px] w-[10px] top-[148.45px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[266px] w-[10px] top-[129.55px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[266px] w-[10px] top-[110.64px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[266px] w-[10px] top-[91.73px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[266px] w-[10px] top-[72.82px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[266px] w-[10px] top-[53.91px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[266px] w-[10px] top-[35px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[32px] w-[224px] top-[32px] h-[224px] bg-art-qr-tile rounded-[18px]" />
      </Tap>
    </>
  ),
  'Step=14': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=15')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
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
        <div className="absolute left-[266px] w-[10px] top-[167.36px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[266px] w-[10px] top-[148.45px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[266px] w-[10px] top-[129.55px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[266px] w-[10px] top-[110.64px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[266px] w-[10px] top-[91.73px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[266px] w-[10px] top-[72.82px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[266px] w-[10px] top-[53.91px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[266px] w-[10px] top-[35px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[32px] w-[224px] top-[32px] h-[224px] bg-art-qr-tile rounded-[18px]" />
      </Tap>
    </>
  ),
  'Step=15': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=16')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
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
        <div className="absolute left-[266px] w-[10px] top-[110.64px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[266px] w-[10px] top-[91.73px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[266px] w-[10px] top-[72.82px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[266px] w-[10px] top-[53.91px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[266px] w-[10px] top-[35px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[32px] w-[224px] top-[32px] h-[224px] bg-art-qr-tile rounded-[18px]" />
      </Tap>
    </>
  ),
  'Step=16': ({ className, on }) => (
    <>
      <After seconds={0} on={[change('code-glow', 'Step=1')]} />
      <Tap on={on} className={cx(className, 'bg-art-qr-panel rounded-[28px] overflow-hidden')}>
        <div className="absolute left-[243px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.32]" />
        <div className="absolute left-[224.09px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.37]" />
        <div className="absolute left-[205.18px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.41]" />
        <div className="absolute left-[186.27px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.46]" />
        <div className="absolute left-[167.36px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.5]" />
        <div className="absolute left-[148.45px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.55]" />
        <div className="absolute left-[129.55px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.6]" />
        <div className="absolute left-[110.64px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.64]" />
        <div className="absolute left-[91.73px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.69]" />
        <div className="absolute left-[72.82px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.73]" />
        <div className="absolute left-[53.91px] w-[10px] top-[12px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.77]" />
        <div className="absolute left-[35px] w-[10px] top-[12px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.82]" />
        <div className="absolute left-[12px] w-[10px] top-[35px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.87]" />
        <div className="absolute left-[12px] w-[10px] top-[53.91px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.91]" />
        <div className="absolute left-[12px] w-[10px] top-[72.82px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.95]" />
        <div className="absolute left-[12px] w-[10px] top-[91.73px] h-[10px] bg-art-light-mint rounded-[2.5px]" />
        <div className="absolute left-[12px] w-[10px] top-[110.64px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[129.55px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.2]" />
        <div className="absolute left-[12px] w-[10px] top-[148.45px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.2]" />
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
        <div className="absolute left-[266px] w-[10px] top-[53.91px] h-[10px] bg-art-light-violet rounded-[2.5px] opacity-[0.23]" />
        <div className="absolute left-[266px] w-[10px] top-[35px] h-[10px] bg-art-light-mint rounded-[2.5px] opacity-[0.28]" />
        <div className="absolute left-[32px] w-[224px] top-[32px] h-[224px] bg-art-qr-tile rounded-[18px]" />
      </Tap>
    </>
  ),
};

// إضافة / رمز متغيّر
export const RotatingCodeSet: VariantSet = {
  'Code=A, Time=30': ({ className, on, t }) => (
    <>
      <After seconds={0.01} on={[change('rotating-code', 'Code=A, Time=20')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-198" className="absolute left-[51px] top-[37px] text-p-slate-900" />
        <p className="absolute left-[10px] w-[280px] top-[289px] h-[20px] text-center text-[14px] font-normal leading-[20px] text-text-secondary">
          {t('يتغيّر الرمز تلقائيًا كل 30 ثانية', 'يتغيّر الرمز تلقائيًا كل 30 ثانية')}
        </p>
        <div className="absolute left-[50px] w-[200px] top-[316px] h-[6px] bg-art-sun rounded-full opacity-[0.5]" />
        <div className="absolute left-[50px] w-[200px] top-[316px] h-[6px] bg-text-on-inverse rounded-full" />
      </Tap>
    </>
  ),
  'Code=A, Time=20': ({ className, on, t }) => (
    <>
      <After seconds={0.01} on={[change('rotating-code', 'Code=A, Time=10')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-198" className="absolute left-[51px] top-[37px] text-p-slate-900" />
        <p className="absolute left-[10px] w-[280px] top-[289px] h-[20px] text-center text-[14px] font-normal leading-[20px] text-text-secondary">
          {t('يتغيّر الرمز تلقائيًا كل 30 ثانية', 'يتغيّر الرمز تلقائيًا كل 30 ثانية')}
        </p>
        <div className="absolute left-[50px] w-[200px] top-[316px] h-[6px] bg-art-sun rounded-full opacity-[0.5]" />
        <div className="absolute left-[116.67px] w-[133.33px] top-[316px] h-[6px] bg-text-on-inverse rounded-full" />
      </Tap>
    </>
  ),
  'Code=A, Time=10': ({ className, on, t }) => (
    <>
      <After seconds={0.01} on={[change('rotating-code', 'Code=A, Time=0')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-198" className="absolute left-[51px] top-[37px] text-p-slate-900" />
        <p className="absolute left-[10px] w-[280px] top-[289px] h-[20px] text-center text-[14px] font-normal leading-[20px] text-text-secondary">
          {t('يتغيّر الرمز تلقائيًا كل 30 ثانية', 'يتغيّر الرمز تلقائيًا كل 30 ثانية')}
        </p>
        <div className="absolute left-[50px] w-[200px] top-[316px] h-[6px] bg-art-sun rounded-full opacity-[0.5]" />
        <div className="absolute left-[183.33px] w-[66.67px] top-[316px] h-[6px] bg-text-on-inverse rounded-full" />
      </Tap>
    </>
  ),
  'Code=A, Time=0': ({ className, on, t }) => (
    <>
      <After seconds={0.01} on={[change('rotating-code', 'Code=B, Time=30')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-198" className="absolute left-[51px] top-[37px] text-p-slate-900" />
        <p className="absolute left-[10px] w-[280px] top-[289px] h-[20px] text-center text-[14px] font-normal leading-[20px] text-text-secondary">
          {t('يتغيّر الرمز تلقائيًا كل 30 ثانية', 'يتغيّر الرمز تلقائيًا كل 30 ثانية')}
        </p>
        <div className="absolute left-[50px] w-[200px] top-[316px] h-[6px] bg-art-sun rounded-full opacity-[0.5]" />
        <div className="absolute left-[244px] w-[6px] top-[316px] h-[6px] bg-text-on-inverse rounded-full" />
      </Tap>
    </>
  ),
  'Code=B, Time=30': ({ className, on, t }) => (
    <>
      <After seconds={0.01} on={[change('rotating-code', 'Code=B, Time=20')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-51" className="absolute left-[51px] top-[37px] text-p-slate-900" />
        <p className="absolute left-[10px] w-[280px] top-[289px] h-[20px] text-center text-[14px] font-normal leading-[20px] text-text-secondary">
          {t('يتغيّر الرمز تلقائيًا كل 30 ثانية', 'يتغيّر الرمز تلقائيًا كل 30 ثانية')}
        </p>
        <div className="absolute left-[50px] w-[200px] top-[316px] h-[6px] bg-art-sun rounded-full opacity-[0.5]" />
        <div className="absolute left-[50px] w-[200px] top-[316px] h-[6px] bg-text-on-inverse rounded-full" />
      </Tap>
    </>
  ),
  'Code=B, Time=20': ({ className, on, t }) => (
    <>
      <After seconds={0.01} on={[change('rotating-code', 'Code=B, Time=10')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-51" className="absolute left-[51px] top-[37px] text-p-slate-900" />
        <p className="absolute left-[10px] w-[280px] top-[289px] h-[20px] text-center text-[14px] font-normal leading-[20px] text-text-secondary">
          {t('يتغيّر الرمز تلقائيًا كل 30 ثانية', 'يتغيّر الرمز تلقائيًا كل 30 ثانية')}
        </p>
        <div className="absolute left-[50px] w-[200px] top-[316px] h-[6px] bg-art-sun rounded-full opacity-[0.5]" />
        <div className="absolute left-[116.67px] w-[133.33px] top-[316px] h-[6px] bg-text-on-inverse rounded-full" />
      </Tap>
    </>
  ),
  'Code=B, Time=10': ({ className, on, t }) => (
    <>
      <After seconds={0.01} on={[change('rotating-code', 'Code=B, Time=0')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-51" className="absolute left-[51px] top-[37px] text-p-slate-900" />
        <p className="absolute left-[10px] w-[280px] top-[289px] h-[20px] text-center text-[14px] font-normal leading-[20px] text-text-secondary">
          {t('يتغيّر الرمز تلقائيًا كل 30 ثانية', 'يتغيّر الرمز تلقائيًا كل 30 ثانية')}
        </p>
        <div className="absolute left-[50px] w-[200px] top-[316px] h-[6px] bg-art-sun rounded-full opacity-[0.5]" />
        <div className="absolute left-[183.33px] w-[66.67px] top-[316px] h-[6px] bg-text-on-inverse rounded-full" />
      </Tap>
    </>
  ),
  'Code=B, Time=0': ({ className, on, t }) => (
    <>
      <After seconds={0.01} on={[change('rotating-code', 'Code=A, Time=30')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-51" className="absolute left-[51px] top-[37px] text-p-slate-900" />
        <p className="absolute left-[10px] w-[280px] top-[289px] h-[20px] text-center text-[14px] font-normal leading-[20px] text-text-secondary">
          {t('يتغيّر الرمز تلقائيًا كل 30 ثانية', 'يتغيّر الرمز تلقائيًا كل 30 ثانية')}
        </p>
        <div className="absolute left-[50px] w-[200px] top-[316px] h-[6px] bg-art-sun rounded-full opacity-[0.5]" />
        <div className="absolute left-[244px] w-[6px] top-[316px] h-[6px] bg-text-on-inverse rounded-full" />
      </Tap>
    </>
  ),
};

// إضافة / رمز الدولة
export const CountryCodeSet: VariantSet = {
  'الحالة=مغلق': ({ className, ic }) => (
    <>
      <Tap on={[change('country-code', 'الحالة=مفتوح')]} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[92px] top-[0px] h-[48px] flex justify-between items-center pr-[12px] pl-[12px] bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
            <Value of="phone/code" />
          </p>
          <Art name={ic('إضافة / icon / chevron-down', 'chevron-down')} className="relative text-icon-default" />
        </div>
      </Tap>
    </>
  ),
  'الحالة=مفتوح': ({ className, on, t, ic }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <Tap
          className="absolute left-[0px] w-[92px] top-[0px] h-[48px] flex justify-between items-center pr-[12px] pl-[12px] bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-focus overflow-hidden"
          on={[change('country-code', 'الحالة=مغلق')]}
        >
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
            <Value of="phone/code" />
          </p>
          <Art name={ic('إضافة / icon / chevron-down', 'chevron-down')} className="relative text-icon-default" />
        </Tap>
        <div
          className="absolute left-[0px] w-[220px] top-[52px] flex flex-col items-end pt-[4px] pb-[4px] pr-[4px] pl-[4px] bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
          style={{ boxShadow: '0px 8px 24px 0px var(--shadow-brand-14)' }}
        >
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-between items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('phone/code', '‎+966'), change('country-code', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('السعودية', 'السعودية')}
            </p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              {t('‎+966', '‎+966')}
            </p>
          </Tap>
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-between items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('phone/code', '‎+971'), change('country-code', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('الإمارات', 'الإمارات')}
            </p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              {t('‎+971', '‎+971')}
            </p>
          </Tap>
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-between items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('phone/code', '‎+965'), change('country-code', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('الكويت', 'الكويت')}
            </p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              {t('‎+965', '‎+965')}
            </p>
          </Tap>
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-between items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('phone/code', '‎+973'), change('country-code', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('البحرين', 'البحرين')}
            </p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              {t('‎+973', '‎+973')}
            </p>
          </Tap>
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-between items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('phone/code', '‎+974'), change('country-code', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('قطر', 'قطر')}
            </p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              {t('‎+974', '‎+974')}
            </p>
          </Tap>
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-between items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('phone/code', '‎+968'), change('country-code', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('عُمان', 'عُمان')}
            </p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              {t('‎+968', '‎+968')}
            </p>
          </Tap>
        </div>
      </Tap>
    </>
  ),
};

// إضافة / رسمة تم التسجيل (متحركة)
export const RegisteredArtSet: VariantSet = {
  'Step=1': ({ className, on, ic }) => (
    <>
      <After seconds={0.01} on={[change('registered-art', 'Step=2')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-14" className="absolute left-[41px] top-[33px] text-action-primary opacity-[0.05]" />
        <div className="absolute left-[104px] w-[90.21px] top-[72px] h-[90.21px]">
          <div className="absolute left-[0px] w-[90.21px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[4px] outline-solid -outline-offset-[4px] outline-tq-accent-default blur-[2px] opacity-[0.7]" />
          <Art name={ic('إضافة / icon / check', 'check-58')} className="absolute left-[16.61px] top-[15.49px] text-action-primary" />
        </div>
        <div className="absolute left-[36px] w-[12px] top-[40px] h-[12px] bg-art-light-mint rounded-[2px]" />
        <div className="absolute left-[70px] w-[8px] top-[18px] h-[8px] bg-art-light-violet rounded-[2px]" />
        <div className="absolute left-[250px] w-[12px] top-[30px] h-[12px] bg-art-blush rounded-[2px]" />
        <div className="absolute left-[222px] w-[8px] top-[96px] h-[8px] bg-theme-blue-text rounded-[2px]" />
        <div className="absolute left-[24px] w-[10px] top-[96px] h-[10px] bg-action-primary rounded-[2px]" />
        <div className="absolute left-[262px] w-[10px] top-[88px] h-[10px] bg-art-light-mint rounded-[2px]" />
        <div className="absolute left-[110px] w-[8px] top-[8px] h-[8px] bg-art-light-violet rounded-[2px]" />
        <div className="absolute left-[270px] w-[8px] top-[140px] h-[8px] bg-art-blush rounded-[2px]" />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[14px] top-[64px] bg-art-light-mint rounded-[2px]"
          style={{ transform: 'matrix(0.93, -0.36, 0.36, 0.93, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[12.6px] left-[52px] top-[66px] bg-art-light-violet rounded-[2px]"
          style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[92px] top-[40px] bg-art-blush rounded-[2px]"
          style={{ transform: 'matrix(1, 0.09, -0.09, 1, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[150px] top-[10px] bg-theme-blue-text rounded-[2px]"
          style={{ transform: 'matrix(0.95, 0.31, -0.31, 0.95, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[14.4px] left-[200px] top-[14px] bg-action-primary rounded-[2px]"
          style={{ transform: 'matrix(0.95, -0.33, 0.33, 0.95, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[7px] left-[232px] top-[58px] bg-art-light-mint rounded-[2px]"
          style={{ transform: 'matrix(0.99, -0.1, 0.1, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[284px] top-[58px] bg-art-light-violet rounded-[2px]"
          style={{ transform: 'matrix(0.99, 0.12, -0.12, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[12.6px] left-[290px] top-[112px] bg-art-blush rounded-[2px]"
          style={{ transform: 'matrix(0.94, 0.34, -0.34, 0.94, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[40px] top-[128px] bg-art-light-mint rounded-[2px]"
          style={{ transform: 'matrix(0.96, -0.29, 0.29, 0.96, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[7px] left-[18px] top-[108px] bg-art-light-violet rounded-[2px]"
          style={{ transform: 'matrix(1, -0.07, 0.07, 1, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[6px] h-[10.8px] left-[210px] top-[40px] bg-art-blush rounded-[2px]"
          style={{ transform: 'matrix(0.99, 0.16, -0.16, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[7px] left-[176px] top-[26px] bg-theme-blue-text rounded-[2px]"
          style={{ transform: 'matrix(0.93, 0.37, -0.37, 0.93, 0, 0)' }}
        />
      </Tap>
    </>
  ),
  'Step=2': ({ className, on, ic }) => (
    <>
      <After seconds={0.01} on={[change('registered-art', 'Step=3')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-14" className="absolute left-[41px] top-[49px] text-action-primary opacity-[0]" />
        <div className="absolute left-[117.53px] w-[63.15px] top-[85.53px] h-[63.15px]">
          <div className="absolute left-[0px] w-[63.15px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[2.8px] outline-solid -outline-offset-[2.8px] outline-tq-accent-default blur-[1.4px] opacity-[0.7]" />
          <Art name={ic('إضافة / icon / check', 'check-41')} className="absolute left-[11.63px] top-[10.84px] text-action-primary" />
        </div>
        <div className="absolute left-[140px] w-[12px] top-[88px] h-[12px] bg-art-light-mint rounded-[2px] opacity-[0]" />
        <div className="absolute left-[144px] w-[8px] top-[92px] h-[8px] bg-art-light-violet rounded-[2px] opacity-[0]" />
        <div className="absolute left-[148px] w-[12px] top-[96px] h-[12px] bg-art-blush rounded-[2px] opacity-[0]" />
        <div className="absolute left-[152px] w-[8px] top-[100px] h-[8px] bg-theme-blue-text rounded-[2px] opacity-[0]" />
        <div className="absolute left-[156px] w-[10px] top-[88px] h-[10px] bg-action-primary rounded-[2px] opacity-[0]" />
        <div className="absolute left-[140px] w-[10px] top-[92px] h-[10px] bg-art-light-mint rounded-[2px] opacity-[0]" />
        <div className="absolute left-[144px] w-[8px] top-[96px] h-[8px] bg-art-light-violet rounded-[2px] opacity-[0]" />
        <div className="absolute left-[148px] w-[8px] top-[100px] h-[8px] bg-art-blush rounded-[2px] opacity-[0]" />
        <div className="absolute left-[152px] w-[9px] top-[88px] h-[9px] bg-art-light-mint rounded-[2px] opacity-[0]" />
        <div className="absolute left-[156px] w-[7px] top-[92px] h-[12.6px] bg-art-light-violet rounded-[2px] opacity-[0]" />
        <div className="absolute left-[140px] w-[8px] top-[96px] h-[8px] bg-art-blush rounded-[2px] opacity-[0]" />
        <div className="absolute left-[144px] w-[9px] top-[100px] h-[9px] bg-theme-blue-text rounded-[2px] opacity-[0]" />
        <div className="absolute left-[148px] w-[8px] top-[88px] h-[14.4px] bg-action-primary rounded-[2px] opacity-[0]" />
        <div className="absolute left-[152px] w-[7px] top-[92px] h-[7px] bg-art-light-mint rounded-[2px] opacity-[0]" />
        <div className="absolute left-[156px] w-[9px] top-[96px] h-[9px] bg-art-light-violet rounded-[2px] opacity-[0]" />
        <div className="absolute left-[140px] w-[7px] top-[100px] h-[12.6px] bg-art-blush rounded-[2px] opacity-[0]" />
        <div className="absolute left-[144px] w-[8px] top-[88px] h-[8px] bg-art-light-mint rounded-[2px] opacity-[0]" />
        <div className="absolute left-[148px] w-[7px] top-[92px] h-[7px] bg-art-light-violet rounded-[2px] opacity-[0]" />
        <div className="absolute left-[152px] w-[6px] top-[96px] h-[10.8px] bg-art-blush rounded-[2px] opacity-[0]" />
        <div className="absolute left-[156px] w-[7px] top-[100px] h-[7px] bg-theme-blue-text rounded-[2px] opacity-[0]" />
      </Tap>
    </>
  ),
  'Step=3': ({ className, on, ic }) => (
    <>
      <After seconds={0.01} on={[change('registered-art', 'Step=4')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-14" className="absolute left-[41px] top-[25px] text-action-primary opacity-[0.05]" />
        <div className="absolute left-[98.59px] w-[101.04px] top-[66.59px] h-[101.04px]">
          <div className="absolute left-[0px] w-[101.04px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[4.48px] outline-solid -outline-offset-[4.48px] outline-tq-accent-default blur-[2.24px] opacity-[0.7]" />
          <Art name={ic('إضافة / icon / check', 'check-6')} className="absolute left-[18.6px] top-[17.34px] text-action-primary" />
        </div>
        <div className="absolute left-[26.88px] w-[12px] top-[23.28px] h-[12px] bg-art-light-mint rounded-[2px]" />
        <div className="absolute left-[63.6px] w-[8px] top-[-1.36px] h-[8px] bg-art-light-violet rounded-[2px]" />
        <div className="absolute left-[258px] w-[12px] top-[12.08px] h-[12px] bg-art-blush rounded-[2px]" />
        <div className="absolute left-[227.76px] w-[8px] top-[86px] h-[8px] bg-theme-blue-text rounded-[2px]" />
        <div className="absolute left-[13.92px] w-[10px] top-[86px] h-[10px] bg-action-primary rounded-[2px]" />
        <div className="absolute left-[270.96px] w-[10px] top-[77.04px] h-[10px] bg-art-light-mint rounded-[2px]" />
        <div className="absolute left-[106.8px] w-[8px] top-[-12.56px] h-[8px] bg-art-light-violet rounded-[2px]" />
        <div className="absolute left-[279.6px] w-[8px] top-[135.28px] h-[8px] bg-art-blush rounded-[2px]" />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[3.12px] top-[50.16px] bg-art-light-mint rounded-[2px]"
          style={{ transform: 'matrix(0.93, -0.36, 0.36, 0.93, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[12.6px] left-[44.16px] top-[52.4px] bg-art-light-violet rounded-[2px]"
          style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[87.36px] top-[23.28px] bg-art-blush rounded-[2px]"
          style={{ transform: 'matrix(1, 0.09, -0.09, 1, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[150px] top-[-10.32px] bg-theme-blue-text rounded-[2px]"
          style={{ transform: 'matrix(0.95, 0.31, -0.31, 0.95, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[14.4px] left-[204px] top-[-5.84px] bg-action-primary rounded-[2px]"
          style={{ transform: 'matrix(0.95, -0.33, 0.33, 0.95, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[7px] left-[238.56px] top-[43.44px] bg-art-light-mint rounded-[2px]"
          style={{ transform: 'matrix(0.99, -0.1, 0.1, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[294.72px] top-[43.44px] bg-art-light-violet rounded-[2px]"
          style={{ transform: 'matrix(0.99, 0.12, -0.12, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[12.6px] left-[301.2px] top-[103.92px] bg-art-blush rounded-[2px]"
          style={{ transform: 'matrix(0.94, 0.34, -0.34, 0.94, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[31.2px] top-[121.84px] bg-art-light-mint rounded-[2px]"
          style={{ transform: 'matrix(0.96, -0.29, 0.29, 0.96, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[7px] left-[7.44px] top-[99.44px] bg-art-light-violet rounded-[2px]"
          style={{ transform: 'matrix(1, -0.07, 0.07, 1, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[6px] h-[10.8px] left-[214.8px] top-[23.28px] bg-art-blush rounded-[2px]"
          style={{ transform: 'matrix(0.99, 0.16, -0.16, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[7px] left-[178.08px] top-[7.6px] bg-theme-blue-text rounded-[2px]"
          style={{ transform: 'matrix(0.93, 0.37, -0.37, 0.93, 0, 0)' }}
        />
      </Tap>
    </>
  ),
  'Step=4': ({ className, on, ic }) => (
    <>
      <After seconds={0.01} on={[change('registered-art', 'Step=5')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-14" className="absolute left-[41px] top-[33px] text-action-primary opacity-[0.05]" />
        <div className="absolute left-[104px] w-[90.21px] top-[72px] h-[90.21px]">
          <div className="absolute left-[0px] w-[90.21px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[4px] outline-solid -outline-offset-[4px] outline-tq-accent-default blur-[2px] opacity-[0.7]" />
          <Art name={ic('إضافة / icon / check', 'check-58')} className="absolute left-[16.61px] top-[15.49px] text-action-primary" />
        </div>
        <div
          className="absolute origin-top-left w-[12px] h-[12px] left-[27px] top-[74px] bg-art-light-mint rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.5, 0.87, -0.87, 0.5, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[79px] top-[60px] bg-art-light-violet rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.39, -0.92, 0.92, 0.39, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[12px] h-[12px] left-[241px] top-[80px] bg-art-blush rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.28, 0.96, -0.96, 0.28, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[231px] top-[154px] bg-theme-blue-text rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.16, -0.99, 0.99, 0.16, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[10px] h-[10px] left-[15px] top-[130px] bg-action-primary rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.03, 1, -1, 0.03, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[10px] h-[10px] left-[271px] top-[130px] bg-art-light-mint rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(-0.09, -1, 1, -0.09, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[101px] top-[58px] bg-art-light-violet rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.47, 0.88, -0.88, 0.47, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[279px] top-[198px] bg-art-blush rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.36, -0.93, 0.93, 0.36, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[5px] top-[98px] bg-art-light-mint rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.24, 0.97, -0.97, 0.24, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[12.6px] left-[61px] top-[108px] bg-art-light-violet rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.12, -0.99, 0.99, 0.12, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[83px] top-[90px] bg-art-blush rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0, 1, -1, 0, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[159px] top-[68px] bg-theme-blue-text rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(-0.12, -0.99, 0.99, -0.12, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[14.4px] left-[191px] top-[48px] bg-action-primary rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.44, 0.9, -0.9, 0.44, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[7px] left-[241px] top-[100px] bg-art-light-mint rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.33, -0.95, 0.95, 0.33, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[275px] top-[108px] bg-art-light-violet rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.21, 0.98, -0.98, 0.21, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[12.6px] left-[299px] top-[170px] bg-art-blush rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.09, -1, 1, 0.09, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[31px] top-[162px] bg-art-light-mint rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(-0.03, 1, -1, -0.03, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[7px] left-[27px] top-[150px] bg-art-light-violet rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(-0.16, -0.99, 0.99, -0.16, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[6px] h-[10.8px] left-[201px] top-[90px] bg-art-blush rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.41, 0.91, -0.91, 0.41, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[7px] left-[185px] top-[84px] bg-theme-blue-text rounded-[2px] opacity-[0.9]"
          style={{ transform: 'matrix(0.29, -0.96, 0.96, 0.29, 0, 0)' }}
        />
      </Tap>
    </>
  ),
  'Step=5': ({ className, on, ic }) => (
    <>
      <After seconds={1.2} on={[change('registered-art', 'Step=2')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-14" className="absolute left-[41px] top-[35px] text-action-primary opacity-[0.05]" />
        <div className="absolute left-[104px] w-[90.21px] top-[72px] h-[90.21px]">
          <div className="absolute left-[0px] w-[90.21px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[4px] outline-solid -outline-offset-[4px] outline-tq-accent-default blur-[2px] opacity-[0.7]" />
          <Art name={ic('إضافة / icon / check', 'check-58')} className="absolute left-[16.61px] top-[15.49px] text-action-primary" />
        </div>
        <div
          className="absolute origin-top-left w-[12px] h-[12px] left-[17px] top-[144px] bg-art-light-mint rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.5, 0.87, -0.87, -0.5, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[89px] top-[144px] bg-art-light-violet rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.6, -0.8, 0.8, -0.6, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[12px] h-[12px] left-[231px] top-[178px] bg-art-blush rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.69, 0.72, -0.72, -0.69, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[241px] top-[266px] bg-theme-blue-text rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.78, -0.63, 0.63, -0.78, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[10px] h-[10px] left-[5px] top-[200px] bg-action-primary rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.85, 0.53, -0.53, -0.85, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[10px] h-[10px] left-[281px] top-[214px] bg-art-light-mint rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.91, -0.42, 0.42, -0.91, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[91px] top-[156px] bg-art-light-violet rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.53, 0.85, -0.85, -0.53, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[289px] top-[310px] bg-art-blush rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.63, -0.78, 0.78, -0.63, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[-5px] top-[168px] bg-art-light-mint rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.72, 0.69, -0.69, -0.72, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[12.6px] left-[71px] top-[192px] bg-art-light-violet rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.8, -0.6, 0.6, -0.8, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[73px] top-[188px] bg-art-blush rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.87, 0.5, -0.5, -0.87, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[169px] top-[180px] bg-theme-blue-text rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.92, -0.39, 0.39, -0.92, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[14.4px] left-[181px] top-[118px] bg-action-primary rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.56, 0.83, -0.83, -0.56, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[7px] left-[251px] top-[184px] bg-art-light-mint rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.66, -0.75, 0.75, -0.66, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[265px] top-[206px] bg-art-light-violet rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.74, 0.67, -0.67, -0.74, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[12.6px] left-[309px] top-[282px] bg-art-blush rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.82, -0.57, 0.57, -0.82, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[21px] top-[232px] bg-art-light-mint rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.88, 0.47, -0.47, -0.88, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[7px] left-[37px] top-[234px] bg-art-light-violet rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.93, -0.36, 0.36, -0.93, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[6px] h-[10.8px] left-[191px] top-[188px] bg-art-blush rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.59, 0.81, -0.81, -0.59, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7px] h-[7px] left-[195px] top-[196px] bg-theme-blue-text rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.68, -0.73, 0.73, -0.68, 0, 0)' }}
        />
      </Tap>
    </>
  ),
};

// إضافة / Toggle
export const ToggleSet: VariantSet = {
  'State=On': ({ className }) => (
    <>
      <Tap on={[change('toggle', 'State=Off')]} className={cx(className, 'rounded-full overflow-hidden')}>
        <div className="absolute left-[0px] w-[48px] top-[8px] h-[28px] bg-action-primary rounded-full" />
        <div className="absolute left-[2px] w-[24px] top-[10px] h-[24px] bg-text-on-action rounded-full" />
      </Tap>
    </>
  ),
  'State=Off': ({ className }) => (
    <>
      <Tap on={[change('toggle', 'State=On')]} className={cx(className, 'rounded-full overflow-hidden')}>
        <div className="absolute left-[0px] w-[48px] top-[8px] h-[28px] bg-border-strong rounded-full" />
        <div className="absolute left-[22px] w-[24px] top-[10px] h-[24px] bg-text-on-action rounded-full" />
      </Tap>
    </>
  ),
};

// إضافة / Bell
export const BellSet: VariantSet = {
  'State=New': ({ className }) => (
    <>
      <Tap on={[change('bell', 'State=Read')]} className={cx(className, '')}>
        <div className="absolute left-[10px] w-[24px] top-[10px] h-[24px]">
          <Art name="vector" className="absolute left-[3px] top-[2px] text-text-primary" />
        </div>
        <div className="absolute left-[26px] w-[8px] top-[10px] h-[8px] bg-status-alert rounded-full" />
      </Tap>
    </>
  ),
  'State=Read': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[10px] w-[24px] top-[10px] h-[24px]">
          <Art name="vector" className="absolute left-[3px] top-[2px] text-text-primary" />
        </div>
      </Tap>
    </>
  ),
};

// إضافة / رسمة / حياك في طويق (متحركة)
export const WelcomeArtSet: VariantSet = {
  'Step=1': ({ className, on }) => (
    <>
      <After seconds={0.01} on={[change('welcome-art', 'Step=2')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-78" className="absolute left-[98px] top-[82px] text-art-ridge-far" />
        <Art name="shape-19" className="absolute left-[98px] top-[82px] text-art-sun" />
        <Art name="shape-21" className="absolute left-[132px] top-[78px] text-art-ridge-front" />
        <Art name="0" className="absolute left-[150px] top-[40px] text-type-program" />
        <Art name="1" className="absolute left-[164px] top-[88px] text-type-program" />
        <Art name="2" className="absolute left-[76px] top-[28px] text-art-ridge-far" />
        <Art name="3" className="absolute left-[206px] top-[20px] text-art-sun" />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[40px] top-[64px] bg-art-ridge-far rounded-[2px]"
          style={{ transform: 'matrix(0.97, 0.26, -0.26, 0.97, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[62px] top-[112px] bg-art-sun rounded-[2px]"
          style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[112px] top-[8px] bg-art-ridge-far rounded-[2px]"
          style={{ transform: 'matrix(0.87, -0.5, 0.5, 0.87, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[18px] h-[18px] left-[140px] top-[14px] bg-type-program rounded-[2px]"
          style={{ transform: 'matrix(0.98, 0.21, -0.21, 0.98, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[20px] h-[20px] left-[176px] top-[42px] bg-type-meet rounded-[2px]"
          style={{ transform: 'matrix(0.94, -0.34, 0.34, 0.94, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[182px] top-[4px] bg-text-on-action rounded-[2px]"
          style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[250px] top-[66px] bg-type-meet rounded-[2px]"
          style={{ transform: 'matrix(0.97, -0.24, 0.24, 0.97, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[20px] h-[20px] left-[222px] top-[104px] bg-type-camp rounded-[2px]"
          style={{ transform: 'matrix(0.99, 0.1, -0.1, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[264px] top-[24px] bg-type-program rounded-[2px]"
          style={{ transform: 'matrix(0.91, -0.41, 0.41, 0.91, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[18px] h-[18px] left-[198px] top-[128px] bg-type-meet rounded-[2px]"
          style={{ transform: 'matrix(0.95, -0.31, 0.31, 0.95, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[236px] top-[140px] bg-text-on-action rounded-[2px]"
          style={{ transform: 'matrix(0.97, 0.24, -0.24, 0.97, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[170px] top-[144px] bg-art-sun rounded-[2px]"
          style={{ transform: 'matrix(0.98, -0.17, 0.17, 0.98, 0, 0)' }}
        />
      </Tap>
    </>
  ),
  'Step=2': ({ className, on }) => (
    <>
      <After seconds={0.15} on={[change('welcome-art', 'Step=3')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-78" className="absolute left-[90px] top-[90px] text-art-ridge-far" />
        <Art name="shape-19" className="absolute left-[90px] top-[90px] text-art-sun" />
        <Art name="shape-21" className="absolute left-[124px] top-[86px] text-art-ridge-front" />
        <Art name="0-2" className="absolute left-[152.53px] top-[101.5px] text-type-program opacity-[0]" />
        <Art name="1-2" className="absolute left-[149.35px] top-[104.82px] text-type-program opacity-[0]" />
        <Art name="2-2" className="absolute left-[152.62px] top-[102.25px] text-art-ridge-far opacity-[0]" />
        <Art name="3-2" className="absolute left-[151px] top-[102.1px] text-art-sun opacity-[0]" />
        <div
          className="absolute origin-top-left w-[2.4px] h-[2.4px] left-[152.8px] top-[104.8px] bg-art-ridge-far rounded-[0.3px] opacity-[0]"
          style={{ transform: 'matrix(0.97, 0.26, -0.26, 0.97, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[2.1px] h-[2.1px] left-[152.95px] top-[104.95px] bg-art-sun rounded-[0.3px] opacity-[0]"
          style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[2.4px] h-[2.4px] left-[152.8px] top-[104.8px] bg-art-ridge-far rounded-[0.3px] opacity-[0]"
          style={{ transform: 'matrix(0.87, -0.5, 0.5, 0.87, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[2.7px] h-[2.7px] left-[152.65px] top-[104.65px] bg-type-program rounded-[0.3px] opacity-[0]"
          style={{ transform: 'matrix(0.98, 0.21, -0.21, 0.98, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[3px] h-[3px] left-[152.5px] top-[104.5px] bg-type-meet rounded-[0.3px] opacity-[0]"
          style={{ transform: 'matrix(0.94, -0.34, 0.34, 0.94, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[2.4px] h-[2.4px] left-[152.8px] top-[104.8px] bg-text-on-action rounded-[0.3px] opacity-[0]"
          style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[2.4px] h-[2.4px] left-[152.8px] top-[104.8px] bg-type-meet rounded-[0.3px] opacity-[0]"
          style={{ transform: 'matrix(0.97, -0.24, 0.24, 0.97, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[3px] h-[3px] left-[152.5px] top-[104.5px] bg-type-camp rounded-[0.3px] opacity-[0]"
          style={{ transform: 'matrix(0.99, 0.1, -0.1, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[2.1px] h-[2.1px] left-[152.95px] top-[104.95px] bg-type-program rounded-[0.3px] opacity-[0]"
          style={{ transform: 'matrix(0.91, -0.41, 0.41, 0.91, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[2.7px] h-[2.7px] left-[152.65px] top-[104.65px] bg-type-meet rounded-[0.3px] opacity-[0]"
          style={{ transform: 'matrix(0.95, -0.31, 0.31, 0.95, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[2.1px] h-[2.1px] left-[152.95px] top-[104.95px] bg-text-on-action rounded-[0.3px] opacity-[0]"
          style={{ transform: 'matrix(0.97, 0.24, -0.24, 0.97, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[2.1px] h-[2.1px] left-[152.95px] top-[104.95px] bg-art-sun rounded-[0.3px] opacity-[0]"
          style={{ transform: 'matrix(0.98, -0.17, 0.17, 0.98, 0, 0)' }}
        />
      </Tap>
    </>
  ),
  'Step=3': ({ className, on }) => (
    <>
      <After seconds={0.01} on={[change('welcome-art', 'Step=4')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-78" className="absolute left-[94px] top-[86px] text-art-ridge-far" />
        <Art name="shape-19" className="absolute left-[94px] top-[86px] text-art-sun" />
        <Art name="shape-21" className="absolute left-[128px] top-[82px] text-art-ridge-front" />
        <Art name="0" className="absolute left-[150.45px] top-[26.72px] text-type-program" />
        <Art name="1" className="absolute left-[170.08px] top-[78.86px] text-type-program" />
        <Art name="2" className="absolute left-[64.51px] top-[12px] text-art-ridge-far" />
        <Art name="3" className="absolute left-[217.04px] top-[2.88px] text-art-sun" />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[22.56px] top-[51.04px] bg-art-ridge-far rounded-[2px]"
          style={{ transform: 'matrix(0.97, 0.26, -0.26, 0.97, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[47.92px] top-[106.56px] bg-art-sun rounded-[2px]"
          style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[106.08px] top-[-13.92px] bg-art-ridge-far rounded-[2px]"
          style={{ transform: 'matrix(0.87, -0.5, 0.5, 0.87, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[18px] h-[18px] left-[138.72px] top-[-6.8px] bg-type-program rounded-[2px]"
          style={{ transform: 'matrix(0.98, 0.21, -0.21, 0.98, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[20px] h-[20px] left-[180.64px] top-[25.84px] bg-type-meet rounded-[2px]"
          style={{ transform: 'matrix(0.94, -0.34, 0.34, 0.94, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[187.28px] top-[-18.56px] bg-text-on-action rounded-[2px]"
          style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[266.16px] top-[53.36px] bg-type-meet rounded-[2px]"
          style={{ transform: 'matrix(0.97, -0.24, 0.24, 0.97, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[20px] h-[20px] left-[234px] top-[97.76px] bg-type-camp rounded-[2px]"
          style={{ transform: 'matrix(0.99, 0.1, -0.1, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[282.24px] top-[4.48px] bg-type-program rounded-[2px]"
          style={{ transform: 'matrix(0.91, -0.41, 0.41, 0.91, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[18px] h-[18px] left-[206px] top-[125.44px] bg-type-meet rounded-[2px]"
          style={{ transform: 'matrix(0.95, -0.31, 0.31, 0.95, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[249.76px] top-[139.04px] bg-text-on-action rounded-[2px]"
          style={{ transform: 'matrix(0.97, 0.24, -0.24, 0.97, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[173.2px] top-[143.68px] bg-art-sun rounded-[2px]"
          style={{ transform: 'matrix(0.98, -0.17, 0.17, 0.98, 0, 0)' }}
        />
      </Tap>
    </>
  ),
  'Step=4': ({ className, on }) => (
    <>
      <After seconds={1.2} on={[change('welcome-art', 'Step=2')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-78" className="absolute left-[98px] top-[82px] text-art-ridge-far" />
        <Art name="shape-19" className="absolute left-[98px] top-[82px] text-art-sun" />
        <Art name="shape-21" className="absolute left-[132px] top-[78px] text-art-ridge-front" />
        <Art name="0" className="absolute left-[146px] top-[46px] text-type-program" />
        <Art name="1" className="absolute left-[168px] top-[98px] text-type-program" />
        <Art name="2" className="absolute left-[72px] top-[42px] text-art-ridge-far" />
        <Art name="3" className="absolute left-[210px] top-[26px] text-art-sun" />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[36px] top-[70px] bg-art-ridge-far rounded-[2px]"
          style={{ transform: 'matrix(0.97, 0.26, -0.26, 0.97, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[66px] top-[122px] bg-art-sun rounded-[2px]"
          style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[108px] top-[22px] bg-art-ridge-far rounded-[2px]"
          style={{ transform: 'matrix(0.87, -0.5, 0.5, 0.87, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[18px] h-[18px] left-[144px] top-[20px] bg-type-program rounded-[2px]"
          style={{ transform: 'matrix(0.98, 0.21, -0.21, 0.98, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[20px] h-[20px] left-[172px] top-[52px] bg-type-meet rounded-[2px]"
          style={{ transform: 'matrix(0.94, -0.34, 0.34, 0.94, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[186px] top-[18px] bg-text-on-action rounded-[2px]"
          style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[246px] top-[72px] bg-type-meet rounded-[2px]"
          style={{ transform: 'matrix(0.97, -0.24, 0.24, 0.97, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[20px] h-[20px] left-[226px] top-[114px] bg-type-camp rounded-[2px]"
          style={{ transform: 'matrix(0.99, 0.1, -0.1, 0.99, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[260px] top-[38px] bg-type-program rounded-[2px]"
          style={{ transform: 'matrix(0.91, -0.41, 0.41, 0.91, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[18px] h-[18px] left-[202px] top-[134px] bg-type-meet rounded-[2px]"
          style={{ transform: 'matrix(0.95, -0.31, 0.31, 0.95, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[232px] top-[150px] bg-text-on-action rounded-[2px]"
          style={{ transform: 'matrix(0.97, 0.24, -0.24, 0.97, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[174px] top-[158px] bg-art-sun rounded-[2px]"
          style={{ transform: 'matrix(0.98, -0.17, 0.17, 0.98, 0, 0)' }}
        />
      </Tap>
    </>
  ),
};

// إضافة / نوع المسح
export const ScanTypeSet: VariantSet = {
  'النوع=حضور': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[4px] justify-end items-start pt-[4px] pb-[4px] pr-[4px] pl-[4px] bg-surface-brand-soft rounded-[14px]',
        )}
      >
        <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center bg-action-primary rounded-[10px] overflow-hidden">
          <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
            {t('label', 'تسجيل حضور')}
          </p>
        </div>
        <Tap
          className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center rounded-[10px] overflow-hidden"
          on={[set('qr/mode', 'انصراف'), set('qr/status', 'جاهز لتسجيل الانصراف'), change('scan-type', 'النوع=انصراف')]}
        >
          <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
            {t('label', 'تسجيل انصراف')}
          </p>
        </Tap>
      </Tap>
    </>
  ),
  'النوع=انصراف': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[4px] justify-end items-start pt-[4px] pb-[4px] pr-[4px] pl-[4px] bg-surface-brand-soft rounded-[14px]',
        )}
      >
        <Tap
          className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center rounded-[10px] overflow-hidden"
          on={[set('qr/mode', 'حضور'), set('qr/status', 'جاهز لتسجيل الحضور'), change('scan-type', 'النوع=حضور')]}
        >
          <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
            {t('label', 'تسجيل حضور')}
          </p>
        </Tap>
        <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center bg-action-primary rounded-[10px] overflow-hidden">
          <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
            {t('label', 'تسجيل انصراف')}
          </p>
        </div>
      </Tap>
    </>
  ),
};

// إضافة / احتفال بالطراطيع
export const CelebrationArtSet: VariantSet = {
  'Step=1': ({ className, on }) => (
    <>
      <After seconds={0.3} on={[change('celebration-art', 'Step=2')]} />
      <Tap on={on} className={cx(className, 'overflow-hidden')}>
        <div className="absolute left-[74px] w-[11px] top-[432px] h-[11px] bg-art-ridge-far rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[15px] top-[432px] h-[15px] bg-art-sun rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[15px] top-[432px] h-[15px] bg-text-on-action rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[3.6px] top-[432px] h-[19.2px] bg-surface-success rounded-full opacity-[0]" />
        <div className="absolute left-[74px] w-[9px] top-[432px] h-[9px] bg-surface-warning rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[13px] top-[432px] h-[13px] bg-art-ridge-far rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[16px] top-[432px] h-[16px] bg-art-sun rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[11px] top-[432px] h-[11px] bg-text-on-action rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[9px] top-[432px] h-[9px] bg-surface-success rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[10px] top-[432px] h-[10px] bg-surface-warning rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[14px] top-[432px] h-[14px] bg-art-ridge-far rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[4.95px] top-[432px] h-[26.4px] bg-art-sun rounded-full opacity-[0]" />
        <div className="absolute left-[74px] w-[14px] top-[432px] h-[14px] bg-text-on-action rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[14px] top-[432px] h-[14px] bg-surface-success rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[16px] top-[432px] h-[16px] bg-surface-warning rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[11px] top-[432px] h-[11px] bg-art-ridge-far rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[9px] top-[432px] h-[9px] bg-art-sun rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[9px] top-[432px] h-[9px] bg-text-on-action rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[12px] top-[432px] h-[12px] bg-surface-success rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[7.2px] top-[432px] h-[38.4px] bg-surface-warning rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[8px] top-[432px] h-[8px] bg-art-ridge-far rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[10px] top-[432px] h-[10px] bg-art-sun rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[16px] top-[432px] h-[16px] bg-text-on-action rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[12px] top-[432px] h-[12px] bg-surface-success rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[8px] top-[432px] h-[8px] bg-surface-warning rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[14px] top-[432px] h-[14px] bg-art-ridge-far rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[8px] top-[432px] h-[8px] bg-art-sun rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[3.6px] top-[432px] h-[19.2px] bg-text-on-action rounded-full opacity-[0]" />
        <div className="absolute left-[74px] w-[16px] top-[432px] h-[16px] bg-surface-success rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[17px] top-[432px] h-[17px] bg-surface-warning rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[16px] top-[432px] h-[16px] bg-art-ridge-far rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[13px] top-[432px] h-[13px] bg-art-sun rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[15px] top-[432px] h-[15px] bg-text-on-action rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[17px] top-[432px] h-[17px] bg-surface-success rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[14px] top-[432px] h-[14px] bg-surface-warning rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[7.65px] top-[432px] h-[40.8px] bg-art-ridge-far rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[14px] top-[432px] h-[14px] bg-art-sun rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[11px] top-[432px] h-[11px] bg-text-on-action rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[10px] top-[432px] h-[10px] bg-surface-success rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[12px] top-[432px] h-[12px] bg-surface-warning rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[16px] top-[432px] h-[16px] bg-art-ridge-far rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[13px] top-[432px] h-[13px] bg-art-sun rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[9px] top-[432px] h-[9px] bg-text-on-action rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[7.65px] top-[432px] h-[40.8px] bg-surface-success rounded-[2px] opacity-[0]" />
        <div className="absolute left-[74px] w-[10px] top-[432px] h-[10px] bg-surface-warning rounded-[2px] opacity-[0]" />
        <div className="absolute left-[319px] w-[15px] top-[432px] h-[15px] bg-art-ridge-far rounded-[2px] opacity-[0]" />
        <Art name="shape-90" className="absolute left-[-4px] top-[426px]" />
        <Art
          name="shape-90"
          className="absolute origin-top-left left-[397px] top-[426px]"
          style={{ transform: 'matrix(-1, 0, 0, 1, 0, 0)' }}
        />
      </Tap>
    </>
  ),
  'Step=2': ({ className, on }) => (
    <>
      <After seconds={0.4} on={[change('celebration-art', 'Step=3')]} />
      <Tap on={on} className={cx(className, 'overflow-hidden')}>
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
      </Tap>
    </>
  ),
  'Step=3': ({ className, on }) => (
    <>
      <After seconds={0.2} on={[change('celebration-art', 'Step=1')]} />
      <Tap on={on} className={cx(className, 'overflow-hidden')}>
        <div
          className="absolute origin-top-left w-[11px] h-[11px] left-[-5.99px] top-[578.5px] bg-art-ridge-far rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.68, -0.73, 0.73, 0.68, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[15px] h-[15px] left-[268.18px] top-[319.86px] bg-art-sun rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0, -1, 1, 0, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[15px] h-[15px] left-[193.13px] top-[414.14px] bg-text-on-action rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.66, -0.75, 0.75, 0.66, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[3.6px] h-[19.2px] left-[297.98px] top-[340px] bg-surface-success rounded-full opacity-[0]"
          style={{ transform: 'matrix(0.09, -1, 1, 0.09, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[238.6px] top-[350px] bg-surface-warning rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.33, -0.95, 0.95, 0.33, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[13px] h-[13px] left-[321.13px] top-[497.31px] bg-art-ridge-far rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.22, -0.97, 0.97, -0.22, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[87.06px] top-[263.69px] bg-art-sun rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.54, -0.84, 0.84, 0.54, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[11px] h-[11px] left-[209.41px] top-[360.71px] bg-text-on-action rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.26, -0.97, 0.97, -0.26, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[204.32px] top-[320px] bg-surface-success rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.62, -0.79, 0.79, 0.62, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[10px] h-[10px] left-[248.2px] top-[282.59px] bg-surface-warning rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.22, -0.97, 0.97, -0.22, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[99.37px] top-[321.44px] bg-art-ridge-far rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.24, -0.97, 0.97, -0.24, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[4.95px] h-[26.4px] left-[190.39px] top-[331.79px] bg-art-sun rounded-full opacity-[0]"
          style={{ transform: 'matrix(0.52, -0.86, 0.86, 0.52, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[77.14px] top-[453.32px] bg-text-on-action rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.66, -0.75, 0.75, 0.66, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[249.46px] top-[360px] bg-surface-success rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.16, -0.99, 0.99, 0.16, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[148.24px] top-[430px] bg-surface-warning rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.47, -0.88, 0.88, 0.47, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[11px] h-[11px] left-[183.78px] top-[397.59px] bg-art-ridge-far rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.56, -0.83, 0.83, 0.56, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[206.68px] top-[260px] bg-art-sun rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.1, -0.99, 0.99, -0.1, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[250.7px] top-[202.89px] bg-text-on-action rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.34, -0.94, 0.94, -0.34, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[12px] h-[12px] left-[152.09px] top-[186.93px] bg-surface-success rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.22, -0.97, 0.97, 0.22, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7.2px] h-[38.4px] left-[365.47px] top-[591.14px] bg-surface-warning rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.19, -0.98, 0.98, -0.19, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[212.28px] top-[228.82px] bg-art-ridge-far rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.64, -0.77, 0.77, 0.64, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[10px] h-[10px] left-[121.4px] top-[423.97px] bg-art-sun rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.02, -1, 1, 0.02, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[179.88px] top-[258.93px] bg-text-on-action rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.66, -0.75, 0.75, 0.66, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[12px] h-[12px] left-[372.57px] top-[293.11px] bg-surface-success rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.87, -0.5, 0.5, 0.87, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[153.23px] top-[200px] bg-surface-warning rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.21, -0.98, 0.98, -0.21, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[377.18px] top-[363.88px] bg-art-ridge-far rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.63, -0.78, 0.78, 0.63, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[8px] h-[8px] left-[74.23px] top-[435.23px] bg-art-sun rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.03, -1, 1, -0.03, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[3.6px] h-[19.2px] left-[299.52px] top-[442.15px] bg-text-on-action rounded-full opacity-[0]"
          style={{ transform: 'matrix(0.78, -0.63, 0.63, 0.78, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[40.69px] top-[510.74px] bg-surface-success rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.84, -0.54, 0.54, 0.84, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[17px] h-[17px] left-[364.34px] top-[560.11px] bg-surface-warning rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(-0.02, -1, 1, -0.02, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[56.05px] top-[250px] bg-art-ridge-far rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.47, -0.88, 0.88, 0.47, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[13px] h-[13px] left-[236.22px] top-[320px] bg-art-sun rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.53, -0.85, 0.85, 0.53, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[15px] h-[15px] left-[205.72px] top-[270.45px] bg-text-on-action rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.44, -0.9, 0.9, 0.44, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[17px] h-[17px] left-[198.93px] top-[400px] bg-surface-success rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.16, -0.99, 0.99, 0.16, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[237.58px] top-[262.44px] bg-surface-warning rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.75, -0.66, 0.66, 0.75, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7.65px] h-[40.8px] left-[288.34px] top-[290px] bg-art-ridge-far rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.36, -0.93, 0.93, 0.36, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[14px] h-[14px] left-[105.67px] top-[259.01px] bg-art-sun rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.31, -0.95, 0.95, 0.31, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[11px] h-[11px] left-[261.68px] top-[370px] bg-text-on-action rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0, -1, 1, 0, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[10px] h-[10px] left-[96.71px] top-[364.9px] bg-surface-success rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.03, -1, 1, 0.03, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[12px] h-[12px] left-[179.93px] top-[483.17px] bg-surface-warning rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.81, -0.59, 0.59, 0.81, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[16px] h-[16px] left-[213.72px] top-[270px] bg-art-ridge-far rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.1, -0.99, 0.99, 0.1, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[13px] h-[13px] left-[155.3px] top-[340px] bg-art-sun rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.03, -1, 1, 0.03, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[9px] h-[9px] left-[3.25px] top-[175.75px] bg-text-on-action rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.78, -0.63, 0.63, 0.78, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[7.65px] h-[40.8px] left-[137.37px] top-[366.01px] bg-surface-success rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.71, -0.71, 0.71, 0.71, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[10px] h-[10px] left-[72.55px] top-[522.31px] bg-surface-warning rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.39, -0.92, 0.92, 0.39, 0, 0)' }}
        />
        <div
          className="absolute origin-top-left w-[15px] h-[15px] left-[226.65px] top-[435.23px] bg-art-ridge-far rounded-[2px] opacity-[0]"
          style={{ transform: 'matrix(0.47, -0.88, 0.88, 0.47, 0, 0)' }}
        />
        <Art name="shape-90" className="absolute left-[2px] top-[420px]" />
        <Art
          name="shape-90"
          className="absolute origin-top-left left-[391px] top-[420px]"
          style={{ transform: 'matrix(-1, 0, 0, 1, 0, 0)' }}
        />
      </Tap>
    </>
  ),
};

// إضافة / عداد الثواني
export const SecondsCounterSet: VariantSet = {
  'Tick=A': ({ className, on }) => (
    <>
      <After
        seconds={1}
        on={[
          when(
            [eq(ref('timer/left-ones'), 0), [set('timer/left-ones', 10), set('timer/left-tens', sub(ref('timer/left-tens'), 1))]],
            [true, [set('proto/scratch', '-')]],
          ),
          when(
            [lt(ref('timer/left-tens'), 0), [set('timer/left-tens', 5), set('timer/left-min', sub(ref('timer/left-min'), 1))]],
            [true, [set('proto/scratch', '-')]],
          ),
          when(
            [lt(ref('timer/left-min'), 0), [set('timer/left-min', 0), set('timer/left-tens', 0), set('timer/left-ones', 1)]],
            [true, [set('proto/scratch', '-')]],
          ),
          set('timer/left-ones', sub(ref('timer/left-ones'), 1)),
          change('seconds-counter', 'Tick=B'),
        ]}
      />
      <Tap on={on} className={cx(className, '')}></Tap>
    </>
  ),
  'Tick=B': ({ className, on }) => (
    <>
      <After
        seconds={1}
        on={[
          when(
            [eq(ref('timer/left-ones'), 0), [set('timer/left-ones', 10), set('timer/left-tens', sub(ref('timer/left-tens'), 1))]],
            [true, [set('proto/scratch', '-')]],
          ),
          when(
            [lt(ref('timer/left-tens'), 0), [set('timer/left-tens', 5), set('timer/left-min', sub(ref('timer/left-min'), 1))]],
            [true, [set('proto/scratch', '-')]],
          ),
          when(
            [lt(ref('timer/left-min'), 0), [set('timer/left-min', 0), set('timer/left-tens', 0), set('timer/left-ones', 1)]],
            [true, [set('proto/scratch', '-')]],
          ),
          set('timer/left-ones', sub(ref('timer/left-ones'), 1)),
          change('seconds-counter', 'Tick=A'),
        ]}
      />
      <Tap on={on} className={cx(className, '')}></Tap>
    </>
  ),
};

// إضافة / قائمة صلة القرابة
export const RelationMenuSet: VariantSet = {
  'الحالة=مغلق': ({ className, ic }) => (
    <>
      <Tap on={[change('relation-menu', 'الحالة=مفتوح')]} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[171px] top-[0px] h-[48px] flex justify-between items-center pr-[12px] pl-[12px] bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
            <Value of="child/relation" />
          </p>
          <Art name={ic('إضافة / icon / chevron-down', 'chevron-down')} className="relative text-icon-default" />
        </div>
      </Tap>
    </>
  ),
  'الحالة=مفتوح': ({ className, on, t, ic }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <Tap
          className="absolute left-[0px] w-[171px] top-[0px] h-[48px] flex justify-between items-center pr-[12px] pl-[12px] bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-focus overflow-hidden"
          on={[change('relation-menu', 'الحالة=مغلق')]}
        >
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
            <Value of="child/relation" />
          </p>
          <Art name={ic('إضافة / icon / chevron-down', 'chevron-down')} className="relative text-icon-default" />
        </Tap>
        <div
          className="absolute left-[0px] w-[171px] top-[52px] flex flex-col items-end pt-[4px] pb-[4px] pr-[4px] pl-[4px] bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
          style={{ boxShadow: '0px 8px 24px 0px var(--shadow-brand-14)' }}
        >
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-start items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('form/relation-other', false), set('child/relation', 'أب'), change('relation-menu', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('أب', 'أب')}
            </p>
          </Tap>
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-start items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('form/relation-other', false), set('child/relation', 'أم'), change('relation-menu', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('أم', 'أم')}
            </p>
          </Tap>
          <Tap
            className="relative w-full min-h-[44px] shrink-0 flex justify-start items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
            on={[set('form/relation-other', true), set('child/relation', 'أخرى'), change('relation-menu', 'الحالة=مغلق')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
              {t('أخرى', 'أخرى')}
            </p>
          </Tap>
        </div>
      </Tap>
    </>
  ),
};

// إضافة / اختيار الابن
export const ChildPickerSet: VariantSet = {
  'الاختيار=نورة': ({ className, on, t, ic }) => (
    <>
      <Tap on={on} className={cx(className, 'flex flex-col gap-[8px] items-end')}>
        <div
          className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-dependent-mint rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-theme-accent"
          data-camp="tuwaiq"
        >
          <div className="relative w-[40px] shrink-0 h-[40px] bg-[#6b52d6] rounded-[11px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="absolute left-[0px] w-[40px] top-[0px] bottom-[0px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <div className="absolute left-[0px] w-[0.37px] top-[0px] h-[0.37px] opacity-[0.01]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-12" className="absolute left-[4.56px] top-[2.64px] text-[#b8a9ff]" />
              <Art name="vector-13" className="absolute left-[10.32px] top-[9.84px] text-[#0000002e]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-14" className="absolute left-[4.56px] top-[29.52px] text-[#4a2fb0]" />
              <Art name="vector-15" className="absolute left-[13.68px] top-[29.28px] text-text-on-action opacity-[0.5]" />
            </div>
            <Art name={ic('neck', 'item223')} className="absolute left-[2px] top-[3.6px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-16" className="absolute left-[7.68px] top-[18px] text-[#ffc3a3]" />
              <Art name="vector-16" className="absolute left-[24.96px] top-[18px] text-[#ffc3a3]" />
              <Art name="vector-18" className="absolute left-[8.88px] top-[19.2px] text-[#0000001a]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-19" className="absolute left-[10.56px] top-[10.32px] text-[#ffc3a3]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-21" className="absolute left-[10.8px] top-[22.32px] text-[#f9a8a6]" />
              <Art name="vector-21" className="absolute left-[22.08px] top-[22.32px] text-[#f9a8a6]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-22" className="absolute left-[16.92px] top-[21.6px] text-[#00000029]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-23" className="absolute left-[15.84px] top-[24.72px] text-[#2f1a1c]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-24" className="absolute left-[11.64px] top-[17.04px] text-text-on-action" />
              <Art name="vector-25" className="absolute left-[12.6px] top-[17.4px] text-[#2f1a1c]" />
              <Art name="vector-26" className="absolute left-[13.52px] top-[18.32px] text-art-ink" />
              <Art name="vector-27" className="absolute left-[13.08px] top-[17.88px] text-text-on-action" />
              <Art name="vector-1" className="absolute left-[14.88px] top-[19.92px] text-text-on-action" />
              <Art name="vector-24" className="absolute left-[19.32px] top-[17.04px] text-text-on-action" />
              <Art name="vector-25" className="absolute left-[19.32px] top-[17.4px] text-[#2f1a1c]" />
              <Art name="vector-26" className="absolute left-[20.24px] top-[18.32px] text-art-ink" />
              <Art name="vector-27" className="absolute left-[19.8px] top-[17.88px] text-text-on-action" />
              <Art name="vector-1" className="absolute left-[21.6px] top-[19.92px] text-text-on-action" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-28" className="absolute left-[10.56px] top-[16.08px] text-art-ink" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-29" className="absolute left-[12.24px] top-[14.98px] text-[#553234]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <div className="absolute left-[0px] w-[0.37px] top-[0px] h-[0.37px] opacity-[0.01]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-30" className="absolute left-[9.84px] top-[8.64px] text-[#b8a9ff]" />
              <Art name="vector-31" className="absolute left-[6px] top-[14.16px] text-[#b8a9ff]" />
              <Art name="vector-32" className="absolute left-[22.32px] top-[14.16px] text-[#b8a9ff]" />
              <Art name="vector-33" className="absolute left-[8.4px] top-[27.6px] text-[#b8a9ff]" />
              <Art name="vector-34" className="absolute left-[9.36px] top-[30px] text-[#0000001f]" />
            </div>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t('نورة', 'نورة')}</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">
              {t('16 عامًا، العمر مناسب', '16 عامًا، العمر مناسب')}
            </p>
          </div>
          <div className="relative w-[24px] shrink-0 h-[24px] overflow-hidden">
            <div className="absolute left-[0px] w-[24px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
            <div className="absolute left-[6px] w-[12px] top-[6px] h-[12px] bg-action-primary rounded-full" />
          </div>
        </div>
        <Tap
          className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-dependent-blue rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
          data-camp="tuwaiq"
          on={[
            set('child/pick', 'فهد'),
            set('child/button-state', 'Disabled'),
            set('child/consent', 'أوافق على مشاركة ابني في المعسكر.'),
            change('child-picker', 'الاختيار=فهد'),
          ]}
        >
          <div className="relative w-[40px] shrink-0 h-[40px] bg-[#b8a9ff] rounded-[11px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="absolute left-[0px] w-[40px] top-[0px] bottom-[0px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-35" className="absolute left-[7.92px] top-[3.12px] text-[#2f1a1c]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-14" className="absolute left-[4.56px] top-[29.52px] text-[#6b52d6]" />
              <Art name="vector-36" className="absolute left-[14.16px] top-[29.76px] text-text-on-action opacity-[0.75]" />
              <Art name="vector-37" className="absolute left-[22.8px] top-[33.36px] text-text-on-action opacity-[0.75]" />
              <Art name="vector-37" className="absolute left-[24.24px] top-[34.8px] text-text-on-action opacity-[0.75]" />
            </div>
            <Art name={ic('neck', 'item223-36')} className="absolute left-[2px] top-[3.6px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-16" className="absolute left-[7.68px] top-[18px] text-[#f2b591]" />
              <Art name="vector-16" className="absolute left-[24.96px] top-[18px] text-[#f2b591]" />
              <Art name="vector-18" className="absolute left-[8.88px] top-[19.2px] text-[#0000001a]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-19" className="absolute left-[10.56px] top-[10.32px] text-[#f2b591]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-21" className="absolute left-[10.8px] top-[22.32px] text-[#f9a8a6]" />
              <Art name="vector-21" className="absolute left-[22.08px] top-[22.32px] text-[#f9a8a6]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-22" className="absolute left-[16.92px] top-[21.6px] text-[#00000029]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-38" className="absolute left-[15.36px] top-[24.24px]" />
              <Art name="vector-39" className="absolute left-[16.32px] top-[24.48px] text-text-on-action" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-40" className="absolute left-[11.76px] top-[17.28px] text-text-on-action" />
              <Art name="vector-41" className="absolute left-[12.84px] top-[17.64px] text-[#2f1a1c]" />
              <Art name="vector-42" className="absolute left-[13.65px] top-[18.45px] text-art-ink" />
              <Art name="vector-43" className="absolute left-[13.56px] top-[18.24px] text-text-on-action" />
              <Art name="vector-40" className="absolute left-[19.44px] top-[17.28px] text-text-on-action" />
              <Art name="vector-41" className="absolute left-[19.56px] top-[17.64px] text-[#2f1a1c]" />
              <Art name="vector-42" className="absolute left-[20.37px] top-[18.45px] text-art-ink" />
              <Art name="vector-43" className="absolute left-[20.28px] top-[18.24px] text-text-on-action" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-44" className="absolute left-[12.24px] top-[15.12px] text-[#2f1a1c]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-45" className="absolute left-[9.6px] top-[6.48px] text-[#2f1a1c]" />
              <Art name="vector-46" className="absolute left-[11.76px] top-[6.96px] text-[#00000026]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t('فهد', 'فهد')}</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              {t('14 عامًا، العمر المطلوب من 15 إلى 17', '14 عامًا، العمر المطلوب من 15 إلى 17')}
            </p>
          </div>
          <div className="relative w-[24px] shrink-0 h-[24px] overflow-hidden">
            <div className="absolute left-[0px] w-[24px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-border-strong" />
          </div>
        </Tap>
      </Tap>
    </>
  ),
  'الاختيار=فهد': ({ className, on, t, ic }) => (
    <>
      <Tap on={on} className={cx(className, 'flex flex-col gap-[8px] items-end')}>
        <Tap
          className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-dependent-mint rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
          data-camp="tuwaiq"
          on={[
            set('child/pick', 'نورة'),
            set('child/button-state', 'Default'),
            set('child/consent', 'أوافق على مشاركة ابنتي في المعسكر.'),
            change('child-picker', 'الاختيار=نورة'),
          ]}
        >
          <div className="relative w-[40px] shrink-0 h-[40px] bg-[#6b52d6] rounded-[11px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="absolute left-[0px] w-[40px] top-[0px] bottom-[0px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <div className="absolute left-[0px] w-[0.37px] top-[0px] h-[0.37px] opacity-[0.01]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-12" className="absolute left-[4.56px] top-[2.64px] text-[#b8a9ff]" />
              <Art name="vector-13" className="absolute left-[10.32px] top-[9.84px] text-[#0000002e]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-14" className="absolute left-[4.56px] top-[29.52px] text-[#4a2fb0]" />
              <Art name="vector-15" className="absolute left-[13.68px] top-[29.28px] text-text-on-action opacity-[0.5]" />
            </div>
            <Art name={ic('neck', 'item223')} className="absolute left-[2px] top-[3.6px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-16" className="absolute left-[7.68px] top-[18px] text-[#ffc3a3]" />
              <Art name="vector-16" className="absolute left-[24.96px] top-[18px] text-[#ffc3a3]" />
              <Art name="vector-18" className="absolute left-[8.88px] top-[19.2px] text-[#0000001a]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-19" className="absolute left-[10.56px] top-[10.32px] text-[#ffc3a3]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-21" className="absolute left-[10.8px] top-[22.32px] text-[#f9a8a6]" />
              <Art name="vector-21" className="absolute left-[22.08px] top-[22.32px] text-[#f9a8a6]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-22" className="absolute left-[16.92px] top-[21.6px] text-[#00000029]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-23" className="absolute left-[15.84px] top-[24.72px] text-[#2f1a1c]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-24" className="absolute left-[11.64px] top-[17.04px] text-text-on-action" />
              <Art name="vector-25" className="absolute left-[12.6px] top-[17.4px] text-[#2f1a1c]" />
              <Art name="vector-26" className="absolute left-[13.52px] top-[18.32px] text-art-ink" />
              <Art name="vector-27" className="absolute left-[13.08px] top-[17.88px] text-text-on-action" />
              <Art name="vector-1" className="absolute left-[14.88px] top-[19.92px] text-text-on-action" />
              <Art name="vector-24" className="absolute left-[19.32px] top-[17.04px] text-text-on-action" />
              <Art name="vector-25" className="absolute left-[19.32px] top-[17.4px] text-[#2f1a1c]" />
              <Art name="vector-26" className="absolute left-[20.24px] top-[18.32px] text-art-ink" />
              <Art name="vector-27" className="absolute left-[19.8px] top-[17.88px] text-text-on-action" />
              <Art name="vector-1" className="absolute left-[21.6px] top-[19.92px] text-text-on-action" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-28" className="absolute left-[10.56px] top-[16.08px] text-art-ink" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-29" className="absolute left-[12.24px] top-[14.98px] text-[#553234]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <div className="absolute left-[0px] w-[0.37px] top-[0px] h-[0.37px] opacity-[0.01]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-30" className="absolute left-[9.84px] top-[8.64px] text-[#b8a9ff]" />
              <Art name="vector-31" className="absolute left-[6px] top-[14.16px] text-[#b8a9ff]" />
              <Art name="vector-32" className="absolute left-[22.32px] top-[14.16px] text-[#b8a9ff]" />
              <Art name="vector-33" className="absolute left-[8.4px] top-[27.6px] text-[#b8a9ff]" />
              <Art name="vector-34" className="absolute left-[9.36px] top-[30px] text-[#0000001f]" />
            </div>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t('نورة', 'نورة')}</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">
              {t('16 عامًا، العمر مناسب', '16 عامًا، العمر مناسب')}
            </p>
          </div>
          <div className="relative w-[24px] shrink-0 h-[24px] overflow-hidden">
            <div className="absolute left-[0px] w-[24px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-border-strong" />
          </div>
        </Tap>
        <div
          className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-dependent-blue rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-theme-accent"
          data-camp="tuwaiq"
        >
          <div className="relative w-[40px] shrink-0 h-[40px] bg-[#b8a9ff] rounded-[11px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="absolute left-[0px] w-[40px] top-[0px] bottom-[0px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-35" className="absolute left-[7.92px] top-[3.12px] text-[#2f1a1c]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-14" className="absolute left-[4.56px] top-[29.52px] text-[#6b52d6]" />
              <Art name="vector-36" className="absolute left-[14.16px] top-[29.76px] text-text-on-action opacity-[0.75]" />
              <Art name="vector-37" className="absolute left-[22.8px] top-[33.36px] text-text-on-action opacity-[0.75]" />
              <Art name="vector-37" className="absolute left-[24.24px] top-[34.8px] text-text-on-action opacity-[0.75]" />
            </div>
            <Art name={ic('neck', 'item223-36')} className="absolute left-[2px] top-[3.6px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-16" className="absolute left-[7.68px] top-[18px] text-[#f2b591]" />
              <Art name="vector-16" className="absolute left-[24.96px] top-[18px] text-[#f2b591]" />
              <Art name="vector-18" className="absolute left-[8.88px] top-[19.2px] text-[#0000001a]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-19" className="absolute left-[10.56px] top-[10.32px] text-[#f2b591]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-21" className="absolute left-[10.8px] top-[22.32px] text-[#f9a8a6]" />
              <Art name="vector-21" className="absolute left-[22.08px] top-[22.32px] text-[#f9a8a6]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-22" className="absolute left-[16.92px] top-[21.6px] text-[#00000029]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-38" className="absolute left-[15.36px] top-[24.24px]" />
              <Art name="vector-39" className="absolute left-[16.32px] top-[24.48px] text-text-on-action" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-40" className="absolute left-[11.76px] top-[17.28px] text-text-on-action" />
              <Art name="vector-41" className="absolute left-[12.84px] top-[17.64px] text-[#2f1a1c]" />
              <Art name="vector-42" className="absolute left-[13.65px] top-[18.45px] text-art-ink" />
              <Art name="vector-43" className="absolute left-[13.56px] top-[18.24px] text-text-on-action" />
              <Art name="vector-40" className="absolute left-[19.44px] top-[17.28px] text-text-on-action" />
              <Art name="vector-41" className="absolute left-[19.56px] top-[17.64px] text-[#2f1a1c]" />
              <Art name="vector-42" className="absolute left-[20.37px] top-[18.45px] text-art-ink" />
              <Art name="vector-43" className="absolute left-[20.28px] top-[18.24px] text-text-on-action" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-44" className="absolute left-[12.24px] top-[15.12px] text-[#2f1a1c]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]">
              <Art name="vector-45" className="absolute left-[9.6px] top-[6.48px] text-[#2f1a1c]" />
              <Art name="vector-46" className="absolute left-[11.76px] top-[6.96px] text-[#00000026]" />
            </div>
            <div className="absolute left-[2px] w-[36px] top-[3.6px] h-[36px]" />
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t('فهد', 'فهد')}</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-error">
              {t('14 عامًا، العمر المطلوب من 15 إلى 17', '14 عامًا، العمر المطلوب من 15 إلى 17')}
            </p>
          </div>
          <div className="relative w-[24px] shrink-0 h-[24px] overflow-hidden">
            <div className="absolute left-[0px] w-[24px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
            <div className="absolute left-[6px] w-[12px] top-[6px] h-[12px] bg-action-primary rounded-full" />
          </div>
        </div>
      </Tap>
    </>
  ),
};

// إضافة / حاضر أو غائب
export const AttendanceChoiceSet: VariantSet = {
  'State=حاضر': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'flex gap-[6px] justify-end items-start')}>
        <div className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-success rounded-full overflow-hidden">
          <p className="flex-1 min-w-0 text-center text-[14px] font-semibold leading-[20px] text-text-success">{t('حاضر', 'حاضر')}</p>
        </div>
        <Tap
          className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
          on={[change('attendance-choice', 'State=غائب')]}
        >
          <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">{t('غائب', 'غائب')}</p>
        </Tap>
      </Tap>
    </>
  ),
  'State=غائب': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'flex gap-[6px] justify-end items-start')}>
        <Tap
          className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
          on={[change('attendance-choice', 'State=حاضر')]}
        >
          <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">{t('حاضر', 'حاضر')}</p>
        </Tap>
        <div className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-error rounded-full overflow-hidden">
          <p className="flex-1 min-w-0 text-center text-[14px] font-semibold leading-[20px] text-text-error">{t('غائب', 'غائب')}</p>
        </div>
      </Tap>
    </>
  ),
  'State=لم يُحدد': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'flex gap-[6px] justify-end items-start')}>
        <div className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">{t('حاضر', 'حاضر')}</p>
        </div>
        <Tap
          className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
          on={[change('attendance-choice', 'State=غائب')]}
        >
          <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">{t('غائب', 'غائب')}</p>
        </Tap>
      </Tap>
    </>
  ),
};

// إضافة / زر التذكير
export const ReminderButtonSet: VariantSet = {
  'State=تذكير': ({ className, t }) => (
    <>
      <Tap
        on={[change('reminder-button', 'State=تم التذكير')]}
        className={cx(
          className,
          'flex gap-[4px] justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
        )}
      >
        <p className="w-[72px] shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-action">{t('تذكير', 'تذكير')}</p>
      </Tap>
    </>
  ),
  'State=تم التذكير': ({ className, t, ic }) => (
    <>
      <Tap
        on={[change('reminder-button', 'State=تذكير')]}
        className={cx(className, 'flex gap-[4px] justify-center items-center bg-surface-success rounded-[12px]')}
      >
        <Art name={ic('إضافة / icon / check', 'check-16')} className="relative text-text-success" />
        <p className="w-[46px] shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-success">{t('أُرسل', 'أُرسل')}</p>
      </Tap>
    </>
  ),
};

// إضافة / Notification
export const NotificationSet: VariantSet = {
  'State=Unread': ({ className, t }) => (
    <>
      <Tap
        on={[change('notification', 'State=Read')]}
        className={cx(
          className,
          'flex gap-[12px] justify-end items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <Art name="megaphone-40" className="relative" />
        <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-end overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
            <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
              {t('عنوان الإشعار', 'عنوان الإشعار')}
            </p>
            <div className="relative w-[8px] shrink-0 h-[8px] bg-status-alert rounded-full" />
          </div>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            {t('تفاصيل الإشعار.', 'تفاصيل الإشعار.')}
          </p>
          <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">
            {t('منذ ساعتين', 'منذ ساعتين')}
          </p>
        </div>
      </Tap>
    </>
  ),
  'State=Read': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[12px] justify-end items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <Art name="megaphone-40" className="relative" />
        <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-end overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
            <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
              {t('عنوان الإشعار', 'عنوان الإشعار')}
            </p>
            <div className="relative w-[8px] shrink-0 h-[8px] bg-status-alert rounded-full opacity-[0]" />
          </div>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            {t('تفاصيل الإشعار.', 'تفاصيل الإشعار.')}
          </p>
          <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">
            {t('منذ ساعتين', 'منذ ساعتين')}
          </p>
        </div>
      </Tap>
    </>
  ),
};

// إضافة / سؤال شائع
export const FaqItemSet: VariantSet = {
  'الحالة=مغلق': ({ className, t, ic }) => (
    <>
      <Tap
        on={[change('faq-item', 'الحالة=مفتوح')]}
        className={cx(
          className,
          'flex flex-col gap-[8px] items-end pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center overflow-hidden">
          <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
            {t('q', 'ما هو الفرق بين المعسكر والبرنامج؟')}
          </p>
          <Art name={ic('إضافة / icon / chevron-down', 'chevron-down-2')} className="relative text-icon-default" />
        </div>
      </Tap>
    </>
  ),
  'الحالة=مفتوح': ({ className, t, ic }) => (
    <>
      <Tap
        on={[change('faq-item', 'الحالة=مغلق')]}
        className={cx(
          className,
          'flex flex-col gap-[8px] items-end pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center overflow-hidden">
          <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
            {t('q', 'ما هو الفرق بين المعسكر والبرنامج؟')}
          </p>
          <Art
            name={ic('إضافة / icon / chevron-down', 'chevron-down-2')}
            className="relative shrink-0 text-icon-default"
            style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}
          />
        </div>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t('a', 'الجواب')}</p>
      </Tap>
    </>
  ),
};

// إضافة / سؤال التقييم
export const RatingQuestionSet: VariantSet = {
  'الاختيار=بدون': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
          <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
            {t('نص السؤال', 'ما مدى رضاك عن مرحلة التسجيل والقبول؟')}
          </p>
        </div>
        <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('1', '1')}</p>
            </Tap>
            <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t('وصف', 'غير راضي')}</p>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('2', '2')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('3', '3')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('4', '4')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('5', '5')}</p>
            </Tap>
            <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t('وصف', 'راضي جدًا')}</p>
          </div>
        </div>
      </Tap>
    </>
  ),
  'الاختيار=1': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
          <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
            {t('نص السؤال', 'ما مدى رضاك عن مرحلة التسجيل والقبول؟')}
          </p>
        </div>
        <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <div className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-action-primary rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary overflow-hidden">
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-on-action">{t('1', '1')}</p>
            </div>
            <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t('وصف', 'غير راضي')}</p>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=2')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('2', '2')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=3')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('3', '3')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=4')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('4', '4')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=5')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('5', '5')}</p>
            </Tap>
            <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t('وصف', 'راضي جدًا')}</p>
          </div>
        </div>
      </Tap>
    </>
  ),
  'الاختيار=2': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
          <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
            {t('نص السؤال', 'ما مدى رضاك عن مرحلة التسجيل والقبول؟')}
          </p>
        </div>
        <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=1')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('1', '1')}</p>
            </Tap>
            <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t('وصف', 'غير راضي')}</p>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <div className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-action-primary rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary overflow-hidden">
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-on-action">{t('2', '2')}</p>
            </div>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=3')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('3', '3')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=4')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('4', '4')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=5')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('5', '5')}</p>
            </Tap>
            <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t('وصف', 'راضي جدًا')}</p>
          </div>
        </div>
      </Tap>
    </>
  ),
  'الاختيار=3': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
          <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
            {t('نص السؤال', 'ما مدى رضاك عن مرحلة التسجيل والقبول؟')}
          </p>
        </div>
        <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=1')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('1', '1')}</p>
            </Tap>
            <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t('وصف', 'غير راضي')}</p>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=2')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('2', '2')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <div className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-action-primary rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary overflow-hidden">
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-on-action">{t('3', '3')}</p>
            </div>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=4')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('4', '4')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=5')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('5', '5')}</p>
            </Tap>
            <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t('وصف', 'راضي جدًا')}</p>
          </div>
        </div>
      </Tap>
    </>
  ),
  'الاختيار=4': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
          <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
            {t('نص السؤال', 'ما مدى رضاك عن مرحلة التسجيل والقبول؟')}
          </p>
        </div>
        <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=1')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('1', '1')}</p>
            </Tap>
            <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t('وصف', 'غير راضي')}</p>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=2')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('2', '2')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=3')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('3', '3')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <div className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-action-primary rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary overflow-hidden">
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-on-action">{t('4', '4')}</p>
            </div>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=5')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('5', '5')}</p>
            </Tap>
            <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t('وصف', 'راضي جدًا')}</p>
          </div>
        </div>
      </Tap>
    </>
  ),
  'الاختيار=5': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
          <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
            {t('نص السؤال', 'ما مدى رضاك عن مرحلة التسجيل والقبول؟')}
          </p>
        </div>
        <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=1')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('1', '1')}</p>
            </Tap>
            <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t('وصف', 'غير راضي')}</p>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=2')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('2', '2')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=3')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('3', '3')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <Tap
              className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[change('rating-question', 'الاختيار=4')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">{t('4', '4')}</p>
            </Tap>
          </div>
          <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
            <div className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-action-primary rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary overflow-hidden">
              <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-on-action">{t('5', '5')}</p>
            </div>
            <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t('وصف', 'راضي جدًا')}</p>
          </div>
        </div>
      </Tap>
    </>
  ),
};

// إضافة / شعلة السلسلة
export const StreakFlameSet: VariantSet = {
  'الإطار=1': ({ className, on }) => (
    <>
      <After seconds={0.5} on={[change('streak-flame', 'الإطار=2')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-52" className="absolute left-[0px] top-[0px] bottom-[0px] text-gradient-accent" />
        <Art name="shape-53" className="absolute left-[16px] top-[32px] text-art-sun" />
        <Art name="shape-54" className="absolute left-[24px] top-[48px] text-text-on-action" />
      </Tap>
    </>
  ),
  'الإطار=2': ({ className, on }) => (
    <>
      <After seconds={0.5} on={[change('streak-flame', 'الإطار=1')]} />
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-55" className="absolute left-[0px] top-[0px] bottom-[0px] text-gradient-accent" />
        <Art name="shape-56" className="absolute left-[16px] top-[32px] text-art-sun" />
        <Art name="shape-57" className="absolute left-[24px] top-[48px] text-text-on-action" />
      </Tap>
    </>
  ),
  'الإطار=ثابت': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-52" className="absolute left-[0px] top-[0px] bottom-[0px] text-gradient-accent" />
        <Art name="shape-53" className="absolute left-[16px] top-[32px] text-art-sun" />
        <Art name="shape-54" className="absolute left-[24px] top-[48px] text-text-on-action" />
      </Tap>
    </>
  ),
};

// Modern/Button
export const ModernButtonSet: VariantSet = {
  'Type=Primary': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[8px] justify-center items-center bg-action-primary rounded-[16px]')}
        style={{ boxShadow: '0px 8px 24px -4px var(--glow-brand)' }}
      >
        <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">
          {t('النص', 'ابدأ رحلتك')}
        </p>
      </Tap>
    </>
  ),
  'Type=Secondary': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-action">
          {t('النص', 'ابدأ رحلتك')}
        </p>
      </Tap>
    </>
  ),
  'Type=Ghost': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'flex gap-[8px] justify-center items-center rounded-[16px]')}>
        <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-action">
          {t('النص', 'ابدأ رحلتك')}
        </p>
      </Tap>
    </>
  ),
  'Type=Loading': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[10px] justify-center items-center bg-action-primary rounded-[16px]')}
        style={{ boxShadow: '0px 8px 24px -4px var(--glow-brand)' }}
      >
        <div className="relative w-[20px] shrink-0 h-[20px] overflow-hidden">
          <Swap
            id={'set-modern-button/598:2706'}
            set="loader"
            init="الدوران=0"
            className="absolute left-[0px] w-[20px] top-[0px] bottom-[0px]"
          >
            <div className="absolute left-[0px] w-[20px] top-[0px] bottom-[0px]">
              <After seconds={0.18} on={[change('loader', 'الدوران=1')]} />
              <Art name="shape-20" className="absolute left-[0px] top-[0px] bottom-[0px] text-text-on-action opacity-[0.3]" />
              <Art name="shape-11" className="absolute left-[0px] top-[0px] bottom-[0px] text-text-on-action" />
            </div>
          </Swap>
        </div>
        <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">
          {t('النص', 'ابدأ رحلتك')}
        </p>
      </Tap>
    </>
  ),
  'Type=Disabled': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'flex gap-[8px] justify-center items-center bg-surface-disabled rounded-[16px]')}>
        <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">
          {t('النص', 'ابدأ رحلتك')}
        </p>
      </Tap>
    </>
  ),
};

// Modern/Checkbox
export const ModernCheckboxSet: VariantSet = {
  'Checked=Off': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'flex gap-[10px] justify-start items-center')}>
        <div className="relative w-[22px] shrink-0 h-[22px] flex justify-center items-center bg-surface-elevated rounded-[7px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
        <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-primary">
          {t('التسمية', 'تذكّرني')}
        </p>
      </Tap>
    </>
  ),
  'Checked=On': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'flex gap-[10px] justify-start items-center')}>
        <Art name="check-22" className="relative" />
        <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-primary">
          {t('التسمية', 'تذكّرني')}
        </p>
      </Tap>
    </>
  ),
};

// Modern/Interest Tile
export const ModernInterestTileSet: VariantSet = {
  'State=Default': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-default',
        )}
        style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
      >
        <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
          <Art name="bot" className="relative" />
          <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
        </div>
        <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
          {t('الاسم', 'الذكاء الاصطناعي')}
        </p>
      </Tap>
    </>
  ),
  'State=Selected': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-brand-soft rounded-[18px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-action-primary',
        )}
        style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
      >
        <Art name="shape-58" className="relative w-full shrink-0" />
        <p className="w-full h-[23px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
          {t('الاسم', 'الذكاء الاصطناعي')}
        </p>
      </Tap>
    </>
  ),
};

// Modern/Chip
export const ModernChipSet: VariantSet = {
  'State=Default': ({ className, on, t, ic }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[6px] justify-end items-center pr-[14px] pl-[14px] bg-surface-elevated rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <Art name={ic('الأيقونة', 'map-pin-16')} className="relative text-icon-active" />
        <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
          {t('التسمية', 'حضوري')}
        </p>
      </Tap>
    </>
  ),
  'State=Selected': ({ className, on, t, ic }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[6px] justify-end items-center pr-[14px] pl-[14px] bg-action-primary rounded-full')}
        style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
      >
        <Art name={ic('الأيقونة', 'map-pin-16')} className="relative text-text-on-action" />
        <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
          {t('التسمية', 'حضوري')}
        </p>
      </Tap>
    </>
  ),
  'State=Disabled': ({ className, on, t, ic }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[6px] justify-end items-center pr-[14px] pl-[14px] bg-surface-disabled rounded-full')}
      >
        <Art name={ic('الأيقونة', 'map-pin-16')} className="relative text-text-secondary" />
        <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">
          {t('التسمية', 'حضوري')}
        </p>
      </Tap>
    </>
  ),
};

// إضافة / قلب المفضلة
export const FavoriteHeartSet: VariantSet = {
  'State=Off': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <Art name="vector-4" className="absolute left-[2px] top-[3.98px] text-icon-default" />
      </Tap>
    </>
  ),
  'State=On': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <Art name="shape-15" className="absolute left-[2px] top-[3.98px] text-status-alert" />
      </Tap>
    </>
  ),
};

// إضافة / Selector
export const SelectorSet: VariantSet = {
  'Kind=Radio, State=On': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, 'overflow-hidden')}>
        <div className="absolute left-[0px] w-[24px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
        <div className="absolute left-[6px] w-[12px] top-[6px] h-[12px] bg-action-primary rounded-full" />
      </Tap>
    </>
  ),
  'Kind=Checkbox, State=On': ({ className, ic }) => (
    <>
      <Tap
        on={[change('selector', 'Kind=Checkbox, State=Off')]}
        className={cx(className, 'bg-action-primary rounded-[8px] overflow-hidden')}
      >
        <Art name={ic('icon / check', 'check-2')} className="absolute left-[4px] top-[4px] text-text-on-action" />
      </Tap>
    </>
  ),
  'Kind=Radio, State=Off': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, 'overflow-hidden')}>
        <div className="absolute left-[0px] w-[24px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-border-strong" />
      </Tap>
    </>
  ),
  'Kind=Checkbox, State=Off': ({ className }) => (
    <>
      <Tap
        on={[change('selector', 'Kind=Checkbox, State=On')]}
        className={cx(
          className,
          'bg-surface-base rounded-[8px] outline-[2px] outline-solid -outline-offset-[2px] outline-border-strong overflow-hidden',
        )}
      ></Tap>
    </>
  ),
};

// إضافة / Button
export const ButtonSet: VariantSet = {
  'Type=Primary, State=Default, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]')}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Primary, State=Default, Size=Compact': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]')}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Primary, State=Pressed, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-action-pressed rounded-[12px]')}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Primary, State=Focused, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px] overflow-hidden',
        )}
        style={{ boxShadow: '0px 0px 0px 2px var(--border-focus)' }}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Primary, State=Disabled, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-disabled rounded-[12px]')}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Primary, State=Loading, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]')}
      >
        <Art name="shape-59" className="relative text-text-on-action" />
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Secondary, State=Default, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
        )}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Secondary, State=Default, Size=Compact': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
        )}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Secondary, State=Pressed, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-border-default rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
        )}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Secondary, State=Focused, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden',
        )}
        style={{ boxShadow: '0px 0px 0px 2px var(--border-focus)' }}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Secondary, State=Disabled, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-disabled rounded-[12px]')}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Secondary, State=Loading, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
        )}
      >
        <Art name="shape-59" className="relative text-text-primary" />
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Soft, State=Default, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Soft, State=Default, Size=Compact': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Soft, State=Pressed, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-border-default rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Soft, State=Focused, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden',
        )}
        style={{ boxShadow: '0px 0px 0px 2px var(--border-focus)' }}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Soft, State=Disabled, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-disabled rounded-[12px]')}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Soft, State=Loading, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <Art name="shape-59" className="relative text-text-primary" />
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Text, State=Default, Size=Full': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] rounded-[12px]')}>
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Text, State=Default, Size=Compact': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] rounded-[12px]')}>
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Text, State=Pressed, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-border-default rounded-[12px]')}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Text, State=Focused, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-base rounded-[12px] overflow-hidden',
        )}
        style={{ boxShadow: '0px 0px 0px 2px var(--border-focus)' }}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Text, State=Disabled, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-disabled rounded-[12px]')}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Text, State=Loading, Size=Full': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] rounded-[12px]')}>
        <Art name="shape-59" className="relative text-text-primary" />
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Inverse, State=Default, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-action-inverse rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary',
        )}
        style={{ boxShadow: '4px 4px 0px 0px var(--action-primary)' }}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-inverse">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Inverse, State=Default, Size=Compact': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-action-inverse rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary',
        )}
        style={{ boxShadow: '4px 4px 0px 0px var(--action-primary)' }}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-inverse">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Inverse, State=Pressed, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-action-inverse rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary',
        )}
        style={{ boxShadow: '0px 0px 0px 0px var(--action-primary)' }}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-inverse">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Inverse, State=Focused, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-action-inverse rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary overflow-hidden',
        )}
        style={{ boxShadow: '4px 4px 0px 0px var(--action-primary)' }}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-inverse">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Inverse, State=Disabled, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-disabled rounded-[12px]')}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Inverse, State=Loading, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-action-inverse rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary',
        )}
        style={{ boxShadow: '4px 4px 0px 0px var(--action-primary)' }}
      >
        <Art name="shape-59" className="relative text-text-on-inverse" />
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-inverse">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Danger, State=Default, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-text-error',
        )}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-error">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Danger, State=Default, Size=Compact': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-text-error',
        )}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-error">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Danger, State=Pressed, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-error rounded-[12px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-text-error',
        )}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-error">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Danger, State=Focused, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] overflow-hidden',
        )}
        style={{ boxShadow: '0px 0px 0px 2px var(--border-focus)' }}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-error">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Danger, State=Disabled, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-disabled rounded-[12px]')}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
  'Type=Danger, State=Loading, Size=Full': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-error rounded-[12px]')}
      >
        <Art name="shape-59" className="relative text-text-error" />
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-error">
          {t('label', 'ابدأ التسجيل')}
        </p>
      </Tap>
    </>
  ),
};

// إضافة / شخصية مبسطة / شعر نسائي
export const AvatarHairFemaleSet: VariantSet = {
  'الخيار=1': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('hair-f-1')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=2': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('hair-f-2')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=3': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('hair-f-3')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=4': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('hair-f-4')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=5': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('hair-f-5')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=6': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('hair-f-6')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
};

// إضافة / شخصية مبسطة / عيون وحواجب
export const AvatarEyesSet: VariantSet = {
  'الخيار=1': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div className="absolute left-[86.81px] w-[12.09px] top-[93.4px] h-[4.86px] bg-[#ffffff] rounded-full" />
          <div className="absolute left-[60.81px] w-[12.09px] top-[93.4px] h-[4.86px] bg-[#ffffff] rounded-full" />
          <div
            className="absolute left-[52px] w-[56px] top-[81.83px] h-[22.86px]"
            style={{ background: `url(${img('face-eyes')}) 0% 30.81% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=2': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div className="absolute left-[86.77px] w-[11.04px] top-[91.81px] h-[6.31px] bg-[#ffffff] rounded-full" />
          <div className="absolute left-[62.79px] w-[11.57px] top-[91.81px] h-[6.31px] bg-[#ffffff] rounded-full" />
          <div
            className="absolute left-[52px] w-[56px] top-[81.83px] h-[22.86px]"
            style={{ background: `url(${img('face-eyes')}) 49.99% 30.81% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=3': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div className="absolute left-[87.95px] w-[12.09px] top-[93.93px] h-[4.37px] bg-[#ffffff] rounded-full" />
          <div className="absolute left-[61.67px] w-[12.09px] top-[93.93px] h-[4.37px] bg-[#ffffff] rounded-full" />
          <div
            className="absolute left-[52px] w-[56px] top-[81.83px] h-[22.86px]"
            style={{ background: `url(${img('face-eyes')}) 100% 30.81% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=4': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div
            className="absolute left-[52px] w-[56px] top-[81.83px] h-[22.86px]"
            style={{ background: `url(${img('face-eyes')}) 0% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=5': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div className="absolute left-[87.31px] w-[10.51px] top-[95.77px] h-[5.83px] bg-[#ffffff] rounded-full" />
          <div className="absolute left-[63.84px] w-[9.46px] top-[95.77px] h-[5.83px] bg-[#ffffff] rounded-full" />
          <div
            className="absolute left-[52px] w-[56px] top-[81.83px] h-[22.86px]"
            style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=6': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div className="absolute left-[87.38px] w-[12.09px] top-[94.96px] h-[6.31px] bg-[#ffffff] rounded-full" />
          <div className="absolute left-[62.24px] w-[12.09px] top-[94.96px] h-[6.31px] bg-[#ffffff] rounded-full" />
          <div
            className="absolute left-[52px] w-[56px] top-[81.83px] h-[22.86px]"
            style={{ background: `url(${img('face-eyes')}) 100% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
};

// إضافة / شخصية مبسطة / فم
export const AvatarMouthSet: VariantSet = {
  'الخيار=1': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div
            className="absolute left-[63px] w-[34px] top-[101.7px] h-[12.6px]"
            style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=2': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div
            className="absolute left-[63px] w-[34px] top-[101.7px] h-[12.6px]"
            style={{ background: `url(${img('face-mouths')}) 49.99% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=3': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div
            className="absolute left-[63px] w-[34px] top-[101.7px] h-[12.6px]"
            style={{ background: `url(${img('face-mouths')}) 100% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=4': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div
            className="absolute left-[63px] w-[34px] top-[101.7px] h-[12.6px]"
            style={{ background: `url(${img('face-mouths')}) 0% 74.43% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=5': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div
            className="absolute left-[63px] w-[34px] top-[101.7px] h-[12.6px]"
            style={{ background: `url(${img('face-mouths')}) 49.99% 74.43% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=6': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div
            className="absolute left-[63px] w-[34px] top-[101.7px] h-[12.6px]"
            style={{ background: `url(${img('face-mouths')}) 100% 74.43% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
};

// إضافة / شخصية مبسطة / إكسسوار
export const AvatarAccessorySet: VariantSet = {
  'الخيار=0': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]" />
      </Tap>
    </>
  ),
  'الخيار=1': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('glasses-round')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=2': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('glasses-square')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=3': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('earrings-gold')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=4': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('earrings-pearl')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=5': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('hair-clip')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=6': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('sunglasses')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
};

// إضافة / شخصية مبسطة / شعر رجالي
export const AvatarHairMaleSet: VariantSet = {
  'الخيار=1': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('hair-m-1')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=2': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('hair-m-2')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=3': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('hair-m-3')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=4': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('hair-m-4')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=5': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('hair-m-5')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
  'الخيار=6': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div
          className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]"
          style={{ background: `url(${img('hair-m-6')}) center / contain no-repeat` }}
        />
      </Tap>
    </>
  ),
};

// إضافة / شخصية مبسطة / عيون وحواجب بدون رموش
export const AvatarEyesPlainSet: VariantSet = {
  'الخيار=1': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div className="absolute left-[86.81px] w-[12.09px] top-[95.4px] h-[4.86px] bg-[#ffffff] rounded-full" />
          <div className="absolute left-[60.81px] w-[12.09px] top-[95.4px] h-[4.86px] bg-[#ffffff] rounded-full" />
          <div
            className="absolute left-[52px] w-[56px] top-[83.83px] h-[22.86px]"
            style={{ background: `url(${img('face-eyes')}) 0% 30.81% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=2': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div className="absolute left-[86.77px] w-[11.04px] top-[93.81px] h-[6.31px] bg-[#ffffff] rounded-full" />
          <div className="absolute left-[62.79px] w-[11.57px] top-[93.81px] h-[6.31px] bg-[#ffffff] rounded-full" />
          <div
            className="absolute left-[52px] w-[56px] top-[83.83px] h-[22.86px]"
            style={{ background: `url(${img('face-eyes')}) 49.99% 30.81% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=3': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div className="absolute left-[87.95px] w-[12.09px] top-[95.93px] h-[4.37px] bg-[#ffffff] rounded-full" />
          <div className="absolute left-[61.67px] w-[12.09px] top-[95.93px] h-[4.37px] bg-[#ffffff] rounded-full" />
          <div
            className="absolute left-[52px] w-[56px] top-[83.83px] h-[22.86px]"
            style={{ background: `url(${img('face-eyes')}) 100% 30.81% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=4': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div
            className="absolute left-[52px] w-[56px] top-[83.83px] h-[22.86px]"
            style={{ background: `url(${img('face-eyes')}) 0% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=5': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div className="absolute left-[87.31px] w-[10.51px] top-[97.77px] h-[5.83px] bg-[#ffffff] rounded-full" />
          <div className="absolute left-[63.84px] w-[9.46px] top-[97.77px] h-[5.83px] bg-[#ffffff] rounded-full" />
          <div
            className="absolute left-[52px] w-[56px] top-[83.83px] h-[22.86px]"
            style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
  'الخيار=6': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[160px] top-[0px] bottom-[0px]">
          <div className="absolute left-[87.38px] w-[12.09px] top-[96.96px] h-[6.31px] bg-[#ffffff] rounded-full" />
          <div className="absolute left-[62.24px] w-[12.09px] top-[96.96px] h-[6.31px] bg-[#ffffff] rounded-full" />
          <div
            className="absolute left-[52px] w-[56px] top-[83.83px] h-[22.86px]"
            style={{ background: `url(${img('face-eyes')}) 100% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
          />
        </div>
      </Tap>
    </>
  ),
};

// إضافة / List Row
export const ListRowSet: VariantSet = {
  'Trailing=Chevron': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')}>
        <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
          <div className="relative w-[20px] shrink-0 h-[20px]">
            <Art name="vector-5" className="absolute left-[2.5px] top-[1.67px] text-icon-default" />
          </div>
        </div>
        <div className="relative flex-1 min-w-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t('title', 'العنوان')}</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t('sub', 'نص ثانوي')}</p>
        </div>
        <div className="relative w-[20px] shrink-0 h-[20px]">
          <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
        </div>
      </Tap>
    </>
  ),
  'Trailing=Toggle on': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')}>
        <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
          <div className="relative w-[20px] shrink-0 h-[20px]">
            <Art name="vector-5" className="absolute left-[2.5px] top-[1.67px] text-icon-default" />
          </div>
        </div>
        <div className="relative flex-1 min-w-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t('title', 'العنوان')}</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t('sub', 'نص ثانوي')}</p>
        </div>
        <Toggle id={'set-list-row/189:9792'} initial className="relative w-[48px] shrink-0 h-[44px]" />
      </Tap>
    </>
  ),
  'Trailing=Toggle off': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')}>
        <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
          <div className="relative w-[20px] shrink-0 h-[20px]">
            <Art name="vector-5" className="absolute left-[2.5px] top-[1.67px] text-icon-default" />
          </div>
        </div>
        <div className="relative flex-1 min-w-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t('title', 'العنوان')}</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t('sub', 'نص ثانوي')}</p>
        </div>
        <Toggle id={'set-list-row/189:9799'} className="relative w-[48px] shrink-0 h-[44px]" />
      </Tap>
    </>
  ),
  'Trailing=Value': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')}>
        <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
          <div className="relative w-[20px] shrink-0 h-[20px]">
            <Art name="vector-5" className="absolute left-[2.5px] top-[1.67px] text-icon-default" />
          </div>
        </div>
        <div className="relative flex-1 min-w-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t('title', 'العنوان')}</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t('sub', 'نص ثانوي')}</p>
        </div>
        <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
          {t('value', 'القيمة')}
        </p>
      </Tap>
    </>
  ),
  'Trailing=None': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')}>
        <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
          <div className="relative w-[20px] shrink-0 h-[20px]">
            <Art name="vector-5" className="absolute left-[2.5px] top-[1.67px] text-icon-default" />
          </div>
        </div>
        <div className="relative flex-1 min-w-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t('title', 'العنوان')}</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t('sub', 'نص ثانوي')}</p>
        </div>
      </Tap>
    </>
  ),
  'Trailing=Radio on': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')}>
        <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
          <div className="relative w-[20px] shrink-0 h-[20px]">
            <Art name="vector-5" className="absolute left-[2.5px] top-[1.67px] text-icon-default" />
          </div>
        </div>
        <div className="relative flex-1 min-w-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t('title', 'العنوان')}</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t('sub', 'نص ثانوي')}</p>
        </div>
        <div className="relative w-[24px] shrink-0 h-[24px] overflow-hidden">
          <div className="absolute left-[0px] w-[24px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
          <div className="absolute left-[6px] w-[12px] top-[6px] h-[12px] bg-action-primary rounded-full" />
        </div>
      </Tap>
    </>
  ),
  'Trailing=Radio off': ({ className, on, t }) => (
    <>
      <Tap on={on} className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')}>
        <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
          <div className="relative w-[20px] shrink-0 h-[20px]">
            <Art name="vector-5" className="absolute left-[2.5px] top-[1.67px] text-icon-default" />
          </div>
        </div>
        <div className="relative flex-1 min-w-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t('title', 'العنوان')}</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t('sub', 'نص ثانوي')}</p>
        </div>
        <div className="relative w-[24px] shrink-0 h-[24px] overflow-hidden">
          <div className="absolute left-[0px] w-[24px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-border-strong" />
        </div>
      </Tap>
    </>
  ),
};

// إضافة / اختيار / ألوان
export const PickerColorsSet: VariantSet = {
  'Value=1': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute right-[0px] w-[48px] top-[0px] h-[48px] rounded-full outline-[3px] outline-solid -outline-offset-[3px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Value=2': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute right-[61px] w-[48px] top-[0px] h-[48px] rounded-full outline-[3px] outline-solid -outline-offset-[3px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Value=3': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute right-[122px] w-[48px] top-[0px] h-[48px] rounded-full outline-[3px] outline-solid -outline-offset-[3px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Value=4': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute right-[183px] w-[48px] top-[0px] h-[48px] rounded-full outline-[3px] outline-solid -outline-offset-[3px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Value=5': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute right-[244px] w-[48px] top-[0px] h-[48px] rounded-full outline-[3px] outline-solid -outline-offset-[3px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Value=6': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute right-[305px] w-[48px] top-[0px] h-[48px] rounded-full outline-[3px] outline-solid -outline-offset-[3px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Value=7': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute right-[0px] w-[48px] top-[56px] h-[48px] rounded-full outline-[3px] outline-solid -outline-offset-[3px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Value=8': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute right-[61px] w-[48px] top-[56px] h-[48px] rounded-full outline-[3px] outline-solid -outline-offset-[3px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Value=9': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute right-[122px] w-[48px] top-[56px] h-[48px] rounded-full outline-[3px] outline-solid -outline-offset-[3px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Value=10': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute right-[183px] w-[48px] top-[56px] h-[48px] rounded-full outline-[3px] outline-solid -outline-offset-[3px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Value=11': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute right-[244px] w-[48px] top-[56px] h-[48px] rounded-full outline-[3px] outline-solid -outline-offset-[3px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Value=12': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute right-[305px] w-[48px] top-[56px] h-[48px] rounded-full outline-[3px] outline-solid -outline-offset-[3px] outline-action-primary" />
      </Tap>
    </>
  ),
};

// إضافة / اختيار / يوم
export const PickerDaySet: VariantSet = {
  'Day=1': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[206.93px] w-[40px] top-[26px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=2': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[156.5px] w-[40px] top-[26px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=3': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[106.07px] w-[40px] top-[26px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=4': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[55.64px] w-[40px] top-[26px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=5': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[5.21px] w-[40px] top-[26px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=6': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[307.79px] w-[40px] top-[70px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=7': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[257.36px] w-[40px] top-[70px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=8': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[206.93px] w-[40px] top-[70px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=9': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[156.5px] w-[40px] top-[70px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=10': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[106.07px] w-[40px] top-[70px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=11': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[55.64px] w-[40px] top-[70px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=12': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[5.21px] w-[40px] top-[70px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=13': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[307.79px] w-[40px] top-[114px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=14': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[257.36px] w-[40px] top-[114px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=15': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[206.93px] w-[40px] top-[114px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=16': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[156.5px] w-[40px] top-[114px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=17': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[106.07px] w-[40px] top-[114px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=18': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[55.64px] w-[40px] top-[114px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=19': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[5.21px] w-[40px] top-[114px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=20': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[307.79px] w-[40px] top-[158px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=21': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[257.36px] w-[40px] top-[158px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=22': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[206.93px] w-[40px] top-[158px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=23': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[156.5px] w-[40px] top-[158px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=24': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[106.07px] w-[40px] top-[158px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=25': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[55.64px] w-[40px] top-[158px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=26': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[5.21px] w-[40px] top-[158px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=27': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[307.79px] w-[40px] top-[202px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=28': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[257.36px] w-[40px] top-[202px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=29': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[206.93px] w-[40px] top-[202px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=30': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[156.5px] w-[40px] top-[202px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
  'Day=31': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[106.07px] w-[40px] top-[202px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      </Tap>
    </>
  ),
};

// Modern/Segmented
export const ModernSegmentedSet: VariantSet = {
  'Selected=1': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[4px] justify-end items-start pt-[2px] pb-[2px] pr-[4px] pl-[4px] bg-surface-disabled rounded-[16px]',
        )}
      >
        <div
          className="relative flex-1 min-w-0 self-stretch flex justify-center items-center bg-surface-elevated rounded-[12px] overflow-hidden"
          style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
        >
          <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
            {t('التسمية 1', 'رقم الهوية')}
          </p>
        </div>
        <div className="relative flex-1 min-w-0 self-stretch flex justify-center items-center rounded-[12px] overflow-hidden">
          <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">
            {t('التسمية 2', 'البريد الإلكتروني')}
          </p>
        </div>
      </Tap>
    </>
  ),
  'Selected=2': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[4px] justify-end items-start pt-[2px] pb-[2px] pr-[4px] pl-[4px] bg-surface-disabled rounded-[16px]',
        )}
      >
        <div className="relative flex-1 min-w-0 self-stretch flex justify-center items-center rounded-[12px] overflow-hidden">
          <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">
            {t('التسمية 1', 'رقم الهوية')}
          </p>
        </div>
        <div
          className="relative flex-1 min-w-0 self-stretch flex justify-center items-center bg-surface-elevated rounded-[12px] overflow-hidden"
          style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
        >
          <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
            {t('التسمية 2', 'البريد الإلكتروني')}
          </p>
        </div>
      </Tap>
    </>
  ),
};

// إضافة / اختيار / خيار
export const PickerOptionSet: VariantSet = {
  'المختار=1': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[244px] w-[109px] top-[0px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
      </Tap>
    </>
  ),
  'المختار=2': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[122px] w-[109px] top-[0px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
      </Tap>
    </>
  ),
  'المختار=3': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[109px] top-[0px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
      </Tap>
    </>
  ),
  'المختار=4': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[244px] w-[109px] top-[121px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
      </Tap>
    </>
  ),
  'المختار=5': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[122px] w-[109px] top-[121px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
      </Tap>
    </>
  ),
  'المختار=6': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[109px] top-[121px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
      </Tap>
    </>
  ),
};

// إضافة / اختيار / إكسسوار
export const PickerAccessorySet: VariantSet = {
  'المختار=0': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[244px] w-[109px] top-[0px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
      </Tap>
    </>
  ),
  'المختار=1': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[122px] w-[109px] top-[0px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
      </Tap>
    </>
  ),
  'المختار=2': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[109px] top-[0px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
      </Tap>
    </>
  ),
  'المختار=6': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[244px] w-[109px] top-[121px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
      </Tap>
    </>
  ),
  'المختار=3': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[122px] w-[109px] top-[121px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
      </Tap>
    </>
  ),
  'المختار=4': ({ className, on }) => (
    <>
      <Tap on={on} className={cx(className, '')}>
        <div className="absolute left-[0px] w-[109px] top-[121px] h-[109px] rounded-[16px] outline-[2px] outline-solid outline-action-primary" />
      </Tap>
    </>
  ),
};

// إضافة / خيار الإجابة
export const AnswerOptionSet: VariantSet = {
  'State=Default': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[12px] justify-end items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
        )}
      >
        <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-[6px] outline-[2px] outline-solid -outline-offset-[2px] outline-border-strong overflow-hidden" />
        <p className="flex-1 min-w-0 text-right text-[16px] font-medium leading-[24px] text-text-primary">{t('label', 'نص الإجابة')}</p>
      </Tap>
    </>
  ),
  'State=Correct': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[12px] justify-end items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-success rounded-[16px] outline-[2px] outline-solid -outline-offset-[2px] outline-text-success',
        )}
      >
        <Art name="check-4" className="relative" />
        <p className="flex-1 min-w-0 text-right text-[16px] font-medium leading-[24px] text-text-primary">{t('label', 'نص الإجابة')}</p>
      </Tap>
    </>
  ),
  'State=Wrong': ({ className, on, t }) => (
    <>
      <Tap
        on={on}
        className={cx(
          className,
          'flex gap-[12px] justify-end items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-error rounded-[16px] outline-[2px] outline-solid -outline-offset-[2px] outline-text-error',
        )}
      >
        <Art name="x-3" className="relative" />
        <p className="flex-1 min-w-0 text-right text-[16px] font-medium leading-[24px] text-text-primary">{t('label', 'نص الإجابة')}</p>
      </Tap>
    </>
  ),
};

export const variantSets: Record<string, VariantSet> = {
  loader: LoaderSet,
  'country-code-large': CountryCodeLargeSet,
  'modern-password-rule': ModernPasswordRuleSet,
  favorite: FavoriteSet,
  'filter-chip': FilterChipSet,
  'code-glow': CodeGlowSet,
  'rotating-code': RotatingCodeSet,
  'country-code': CountryCodeSet,
  'registered-art': RegisteredArtSet,
  toggle: ToggleSet,
  bell: BellSet,
  'welcome-art': WelcomeArtSet,
  'scan-type': ScanTypeSet,
  'celebration-art': CelebrationArtSet,
  'seconds-counter': SecondsCounterSet,
  'relation-menu': RelationMenuSet,
  'child-picker': ChildPickerSet,
  'attendance-choice': AttendanceChoiceSet,
  'reminder-button': ReminderButtonSet,
  notification: NotificationSet,
  'faq-item': FaqItemSet,
  'rating-question': RatingQuestionSet,
  'streak-flame': StreakFlameSet,
  'modern-button': ModernButtonSet,
  'modern-checkbox': ModernCheckboxSet,
  'modern-interest-tile': ModernInterestTileSet,
  'modern-chip': ModernChipSet,
  'favorite-heart': FavoriteHeartSet,
  selector: SelectorSet,
  button: ButtonSet,
  'avatar-hair-female': AvatarHairFemaleSet,
  'avatar-eyes': AvatarEyesSet,
  'avatar-mouth': AvatarMouthSet,
  'avatar-accessory': AvatarAccessorySet,
  'avatar-hair-male': AvatarHairMaleSet,
  'avatar-eyes-plain': AvatarEyesPlainSet,
  'list-row': ListRowSet,
  'picker-colors': PickerColorsSet,
  'picker-day': PickerDaySet,
  'modern-segmented': ModernSegmentedSet,
  'picker-option': PickerOptionSet,
  'picker-accessory': PickerAccessorySet,
  'answer-option': AnswerOptionSet,
};
