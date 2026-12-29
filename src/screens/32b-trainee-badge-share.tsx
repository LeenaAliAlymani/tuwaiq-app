/** 32b-Trainee-Badge-Share — Figma 733:18670 */
import { Art, Screen, StatusBarSpace, Symbol, Tap, img } from '../ui';
import { go } from '../lib/actions';
import { AchievementBadge } from '../design-system/components';

export default function Screen32bTraineeBadgeShare() {
  return (
    <Screen name="32b-trainee-badge-share" className="bg-ios-surface">
      <div className="absolute inset-x-0 inset-y-0 flex flex-col items-start bg-theme-strong overflow-hidden">
        <Art name="shape-26" className="absolute left-[80px] top-[calc(506px+var(--dt))] text-text-on-action" />
        <Art name="shape-27" className="absolute left-[-290.36px] bottom-0 text-art-ridge-far" />
        <Art name="shape-28" className="absolute left-[-257.95px] bottom-0 text-art-ridge-mid" />
        <Art name="shape-29" className="absolute right-[-77px] bottom-0 text-art-ridge-mid" />
        <div className="absolute inset-x-0 bottom-0 h-[calc(130px+var(--sab))] bleed-media bg-art-ridge-mid" />
        <StatusBarSpace />
        <div className="relative w-full shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[12px] pl-[12px]">
          <Art name="x-44" className="relative text-text-on-action" />
        </div>
        <div className="absolute inset-x-0 top-[calc(60px+var(--dt))] h-[320px]">
          <Art name="shape-300" className="absolute left-[calc(50%-150px)] top-[9px] text-action-primary" />
          <div className="absolute left-[calc(50%-98px)] w-[196px] top-[61px] h-[196px] bg-art-sun rounded-full" />
        </div>
        <Art name="celebration-art-2" className="absolute left-[calc(50%-196.5px)] top-[calc(50px+var(--dt))]" />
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
          <div
            className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-action-inverse rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary"
            style={{ boxShadow: '4px 4px 0px 0px var(--action-primary)' }}
          >
            <Art name="share" className="relative text-text-on-inverse" />
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-inverse">
              مشاركة الشارة
            </p>
          </div>
          <div className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] rounded-[12px]">
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">
              عرض سلّم الشارات
            </p>
          </div>
        </div>
      </div>
      <Tap
        className="absolute inset-x-0 inset-y-0 bleed-media bg-surface-scrim opacity-[0.4]"
        on={[go('32-trainee-milestone-reached', 'fade')]}
        label="تعتيم"
      ></Tap>
      <div className="absolute inset-x-0 top-[calc(177px+var(--dt))] bottom-0 overflow-y-auto overscroll-contain scrollbar-none">
        <div className="absolute inset-x-0 top-[0px] h-[1022.58px] flex flex-col items-center pt-[60.61px] overflow-hidden" dir="ltr">
          <div
            className="relative w-full flex-1 min-h-0 flex flex-col gap-[19.55px] items-center pt-[15.64px] pb-[15.64px] pr-[15.64px] pl-[15.64px] bg-ios-surface rounded-t-[37.15px] overflow-hidden"
            style={{ boxShadow: '0px 14.664179801940918px 73.32px 0px var(--shadow-black-18)' }}
          >
            <div className="relative w-full shrink-0 flex gap-[15.64px] items-start">
              <div className="relative shrink-0 self-stretch flex flex-col gap-[9.78px] items-center pt-[15.64px] pl-[15.64px]">
                <div
                  className="relative w-[62.57px] h-[62.57px] shrink-0 rounded-[15.64px] outline-[0.49px] outline-solid -outline-offset-[0.49px] outline-[#00000026]"
                  style={{ boxShadow: '0px 1.9552239179611206px 15.64px 0px var(--shadow-black-15)' }}
                />
              </div>
              <div className="relative flex-1 min-w-0 flex flex-col gap-[11.73px] items-start pt-[15.64px] pb-[1.96px]">
                <div className="relative w-full shrink-0 flex flex-col gap-[0.98px] items-start">
                  <p className="w-full h-[19.55px] shrink-0 text-left flex flex-col justify-center truncate font-system text-[15.64px] font-semibold leading-[19.55px] text-ios-label tracking-[-0.01em]">
                    شارة الممارس
                  </p>
                  <p className="w-[210.19px] h-[17.6px] shrink-0 text-left flex flex-col justify-center truncate font-system text-[15.64px] font-normal leading-[19.55px] text-ios-secondary tracking-[-0.01em]">
                    أكاديمية طويق
                  </p>
                </div>
              </div>
              <Tap
                className="relative w-[43.01px] shrink-0 min-h-[43.01px] flex gap-[17.6px] justify-center items-center pr-[5.87px] pl-[5.87px] rounded-full"
                on={[go('32-trainee-milestone-reached', 'fade')]}
              >
                <div className="absolute left-[0px] w-[43px] top-[0px] bottom-[0.01px]">
                  <div
                    className="absolute left-[0px] w-[43px] top-[0px] bottom-[0px] bg-ios-material/86 rounded-full backdrop-blur-[12px] overflow-hidden"
                    style={{ boxShadow: '0px 7.820895671844482px 14.66px 0px #00000005' }}
                  />
                </div>
                <div className="relative w-[35.19px] shrink-0 min-h-[35.19px] flex flex-col items-start rounded-full">
                  <span className="w-full flex-1 min-h-0 grid place-items-center text-ios-label">
                    <Symbol name="x" size={17.95} />
                  </span>
                </div>
              </Tap>
            </div>
            <div className="relative w-full h-[109.49px] shrink-0 flex gap-[24.77px] items-start pt-[15.64px] pl-[14.66px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
              <div className="relative w-[64.52px] shrink-0 h-[83.1px]">
                <p className="absolute left-[-7.82px] w-[80.64px] top-[71.37px] h-[16px] text-center font-system text-[11.73px] font-normal leading-[15.64px] text-ios-label">
                  WhatsApp
                </p>
                <div
                  className="absolute left-[0px] w-[64.52px] top-[0px] h-[64.52px] rounded-[15.64px] overflow-hidden"
                  style={{ background: `url(${img('app-whatsapp')}) center / cover no-repeat` }}
                />
              </div>
              <div className="relative w-[64.52px] shrink-0 h-[83.1px]">
                <p className="absolute left-[-7.82px] w-[80.64px] top-[71.37px] h-[16px] text-center font-system text-[11.73px] font-normal leading-[15.64px] text-ios-label">
                  Telegram
                </p>
                <div
                  className="absolute left-[0px] w-[64.52px] top-[0px] h-[64.52px] rounded-[15.64px] overflow-hidden"
                  style={{ background: `url(${img('app-telegram')}) center / cover no-repeat` }}
                />
              </div>
              <div className="relative w-[64.52px] shrink-0 h-[83.1px]">
                <p className="absolute left-[-7.82px] w-[80.64px] top-[71.37px] h-[16px] text-center font-system text-[11.73px] font-normal leading-[15.64px] text-ios-label">
                  AirDrop
                </p>
                <div
                  className="absolute left-[0px] w-[64.52px] top-[0px] h-[64.52px] rounded-[14.66px] overflow-hidden"
                  style={{ background: `url(${img('app-airdrop')}) center / cover no-repeat` }}
                />
              </div>
              <div className="relative w-[64.52px] shrink-0 h-[83.1px]">
                <p className="absolute left-[-7.82px] w-[80.64px] top-[71.37px] h-[16px] text-center font-system text-[11.73px] font-normal leading-[15.64px] text-ios-label">
                  Messages
                </p>
                <div
                  className="absolute left-[0px] w-[64.52px] top-[0px] h-[64.52px] rounded-[14.66px] overflow-hidden"
                  style={{ background: `url(${img('app-messages')}) center / cover no-repeat` }}
                />
              </div>
              <div className="relative w-[64.52px] shrink-0 h-[83.1px]">
                <p className="absolute left-[-7.82px] w-[80.64px] top-[71.37px] h-[16px] text-center font-system text-[11.73px] font-normal leading-[15.64px] text-ios-label">
                  Mail
                </p>
                <div
                  className="absolute left-[0px] w-[64.52px] top-[0px] h-[64.52px] rounded-[14.66px] overflow-hidden"
                  style={{ background: `url(${img('app-mail')}) center / cover no-repeat` }}
                />
              </div>
              <div className="relative w-[64.52px] shrink-0 h-[83.1px]">
                <p className="absolute left-[-7.82px] w-[80.64px] top-[71.37px] h-[16px] text-center font-system text-[11.73px] font-normal leading-[15.64px] text-ios-label">
                  Reminders
                </p>
                <div
                  className="absolute left-[0px] w-[64.52px] top-[0px] h-[64.52px] rounded-[14.66px] overflow-hidden"
                  style={{ background: `url(${img('app-reminders')}) center / cover no-repeat` }}
                />
              </div>
              <div className="relative w-[64.52px] shrink-0 h-[83.1px]">
                <p className="absolute left-[-7.82px] w-[80.64px] top-[71.37px] h-[16px] text-center font-system text-[11.73px] font-normal leading-[15.64px] text-ios-label">
                  Files
                </p>
                <div
                  className="absolute left-[0px] w-[64.52px] top-[0px] h-[64.52px] rounded-[14.66px] overflow-hidden"
                  style={{ background: `url(${img('app-files')}) center / cover no-repeat` }}
                />
              </div>
              <div className="absolute inset-x-0 top-[0px] h-[0.98px] flex items-center pr-[14.66px] pl-[14.66px]">
                <div
                  className="relative flex-1 min-w-0 h-[0.98px] overflow-hidden"
                  style={{ boxShadow: 'inset 0 0.9776119589805603px 0 #e6e6e6' }}
                />
              </div>
            </div>
            <div className="relative w-full shrink-0 flex gap-[24.77px] items-start pt-[15.64px] pl-[14.66px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
              <div className="relative w-[64.52px] shrink-0 h-[101.67px]">
                <p className="absolute left-[-7.82px] w-[80.64px] top-[71.37px] h-[16px] text-center font-system text-[11.73px] font-normal leading-[15.64px] text-ios-label">
                  Copy
                </p>
                <div className="absolute left-[-0.26px] w-[64.52px] top-[0px] h-[64.52px] flex flex-col gap-[9.78px] justify-center items-center bg-ios-fill rounded-full">
                  <span className="w-full shrink-0 grid place-items-center text-ios-label">
                    <Symbol name="copy" size={28.51} />
                  </span>
                </div>
              </div>
              <div className="relative w-[64.52px] shrink-0 h-[101.67px]">
                <p className="absolute left-[-7.82px] w-[80.64px] top-[71.37px] h-[32px] text-center font-system text-[11.73px] font-normal leading-[15.64px] text-ios-label">
                  Add to Favorites
                </p>
                <div className="absolute left-[-0.26px] w-[64.52px] top-[0px] h-[64.52px] flex flex-col gap-[9.78px] justify-center items-center bg-ios-fill rounded-full">
                  <span className="w-full shrink-0 grid place-items-center text-ios-label">
                    <Symbol name="star" size={28.51} />
                  </span>
                </div>
              </div>
              <div className="relative w-[64.52px] shrink-0 h-[101.67px]">
                <p className="absolute left-[-7.82px] w-[80.64px] top-[71.37px] h-[32px] text-center font-system text-[11.73px] font-normal leading-[15.64px] text-ios-label">
                  Add to Reading List
                </p>
                <div className="absolute left-[-0.26px] w-[64.52px] top-[0px] h-[64.52px] flex flex-col gap-[9.78px] justify-center items-center bg-ios-fill rounded-full">
                  <span className="w-full shrink-0 grid place-items-center text-ios-label">
                    <Symbol name="glasses" size={28.51} />
                  </span>
                </div>
              </div>
              <div className="relative w-[64.52px] shrink-0 h-[101.67px]">
                <p className="absolute left-[-7.82px] w-[80.64px] top-[71.37px] h-[32px] text-center font-system text-[11.73px] font-normal leading-[15.64px] text-ios-label">
                  Add Bookmark
                </p>
                <div className="absolute left-[-0.26px] w-[64.52px] top-[0px] h-[64.52px] flex flex-col gap-[9.78px] justify-center items-center bg-ios-fill rounded-full">
                  <span className="w-full shrink-0 grid place-items-center text-ios-label">
                    <Symbol name="book" size={28.51} />
                  </span>
                </div>
              </div>
              <div className="relative w-[64.52px] shrink-0 h-[101.67px]">
                <p className="absolute left-[-7.82px] w-[80.64px] top-[71.37px] h-[16px] text-center font-system text-[11.73px] font-normal leading-[15.64px] text-ios-label">
                  Add to Album
                </p>
                <div className="absolute left-[-0.26px] w-[64.52px] top-[0px] h-[64.52px] flex flex-col gap-[9.78px] justify-center items-center bg-ios-fill rounded-full">
                  <span className="w-full shrink-0 grid place-items-center text-ios-label">
                    <Symbol name="copy" size={28.51} />
                  </span>
                </div>
              </div>
              <div className="relative w-[64.52px] shrink-0 h-[101.67px]">
                <p className="absolute left-[-7.82px] w-[80.64px] top-[71.37px] h-[32px] text-center font-system text-[11.73px] font-normal leading-[15.64px] text-ios-label">
                  Add to Shared Album
                </p>
                <div className="absolute left-[-0.26px] w-[64.52px] top-[0px] h-[64.52px] flex flex-col gap-[9.78px] justify-center items-center bg-ios-fill rounded-full">
                  <span className="w-full shrink-0 grid place-items-center text-ios-label">
                    <Symbol name="copy" size={28.51} />
                  </span>
                </div>
              </div>
              <div className="relative w-[64.52px] shrink-0 h-[101.67px]">
                <p className="absolute left-[-7.82px] w-[80.64px] top-[71.37px] h-[16px] text-center font-system text-[11.73px] font-normal leading-[15.64px] text-ios-label">
                  AirPlay
                </p>
                <div className="absolute left-[-0.26px] w-[64.52px] top-[0px] h-[64.52px] flex flex-col gap-[9.78px] justify-center items-center bg-ios-fill rounded-full">
                  <span className="w-full shrink-0 grid place-items-center text-ios-label">
                    <Symbol name="copy" size={28.51} />
                  </span>
                </div>
              </div>
              <div className="absolute inset-x-0 top-[0px] h-[0.98px] flex items-center pr-[14.66px] pl-[14.66px]">
                <div
                  className="relative flex-1 min-w-0 h-[0.98px] overflow-hidden"
                  style={{ boxShadow: 'inset 0 0.9776119589805603px 0 #e6e6e6' }}
                />
              </div>
            </div>
            <div className="relative w-full shrink-0 flex flex-col items-start bg-[#78788029] rounded-[25.42px] overflow-hidden">
              <div className="relative w-full min-h-[50.84px] shrink-0 flex gap-[7.82px] items-center pr-[15.64px] pl-[15.64px]">
                <span className="w-[31.28px] shrink-0 self-stretch grid place-items-center text-ios-label">
                  <Symbol name="folder" size={17.95} />
                </span>
                <div className="relative flex-1 min-w-0 self-stretch flex flex-col justify-center items-start pb-[0.98px]">
                  <div className="relative w-full h-[0.98px] shrink-0" style={{ boxShadow: 'inset 0 0.9776119589805603px 0 #e6e6e6' }} />
                  <p className="w-full flex-1 min-h-0 text-left flex flex-col justify-center truncate font-system text-[16.62px] font-normal leading-[21.51px] text-ios-label tracking-[-0.42px]">
                    Save to Files
                  </p>
                </div>
              </div>
              <div className="relative w-full min-h-[50.84px] shrink-0 flex gap-[7.82px] items-center pr-[15.64px] pl-[15.64px]">
                <span className="w-[31.28px] shrink-0 self-stretch grid place-items-center text-ios-label">
                  <Symbol name="download" size={17.95} />
                </span>
                <div className="relative flex-1 min-w-0 self-stretch flex flex-col justify-center items-start pb-[0.98px]">
                  <div className="relative w-full h-[0.98px] shrink-0" style={{ boxShadow: 'inset 0 0.9776119589805603px 0 #e6e6e6' }} />
                  <p className="w-full flex-1 min-h-0 text-left flex flex-col justify-center truncate font-system text-[16.62px] font-normal leading-[21.51px] text-ios-label tracking-[-0.42px]">
                    Save Image
                  </p>
                </div>
              </div>
              <div className="relative w-full min-h-[50.84px] shrink-0 flex gap-[7.82px] items-center pr-[15.64px] pl-[15.64px]">
                <span className="w-[31.28px] shrink-0 self-stretch grid place-items-center text-ios-label">
                  <Symbol name="circle-user" size={17.95} />
                </span>
                <div className="relative flex-1 min-w-0 self-stretch flex flex-col justify-center items-start pb-[0.98px]">
                  <div className="relative w-full h-[0.98px] shrink-0" style={{ boxShadow: 'inset 0 0.9776119589805603px 0 #e6e6e6' }} />
                  <p className="w-full flex-1 min-h-0 text-left flex flex-col justify-center truncate font-system text-[16.62px] font-normal leading-[21.51px] text-ios-label tracking-[-0.42px]">
                    Assign to Contact
                  </p>
                </div>
              </div>
              <div className="relative w-full min-h-[50.84px] shrink-0 flex gap-[7.82px] items-center pr-[15.64px] pl-[15.64px]">
                <span className="w-[31.28px] shrink-0 self-stretch grid place-items-center text-ios-label">
                  <Symbol name="printer" size={17.95} />
                </span>
                <div className="relative flex-1 min-w-0 self-stretch flex flex-col justify-center items-start pb-[0.98px]">
                  <div className="relative w-full h-[0.98px] shrink-0" style={{ boxShadow: 'inset 0 0.9776119589805603px 0 #e6e6e6' }} />
                  <p className="w-full flex-1 min-h-0 text-left flex flex-col justify-center truncate font-system text-[16.62px] font-normal leading-[21.51px] text-ios-label tracking-[-0.42px]">
                    Print
                  </p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 flex gap-[3.91px] justify-center items-center pt-[15.64px] pb-[15.64px] pr-[19.55px] pl-[19.55px] rounded-full">
              <div className="absolute left-[0px] w-[136px] top-[0px] bottom-[0.28px]">
                <div
                  className="absolute left-[0px] w-[136px] top-[0px] bottom-[0px] bg-ios-material/86 rounded-full backdrop-blur-[12px] overflow-hidden"
                  style={{ boxShadow: '0px 7.820895671844482px 14.66px 0px #00000005' }}
                />
              </div>
              <div className="relative shrink-0 flex justify-center items-center rounded-full">
                <p className="shrink-0 text-center whitespace-nowrap font-system text-[16.62px] font-medium leading-[17.6px] text-ios-label">
                  Edit Actions
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute left-[35px] w-[56px] top-[95px] h-[56px]">
          <Art name="shape-31" className="absolute left-[5.09px] top-[1.91px]" />
          <Art name="logo-mark-3" className="absolute left-[17.18px] top-[9.55px] text-text-on-action" />
          <p className="absolute left-[8.91px] w-[38.18px] top-[26.09px] h-[11.45px] text-center text-[8.27px] font-semibold leading-[11.45px] text-text-on-action">
            طالب
          </p>
          <div className="absolute left-[8.91px] w-[33.09px] top-[40.73px] h-[11.45px] bg-surface-brand-strong rounded-[2.55px] overflow-hidden">
            <p className="absolute left-[0.64px] w-[26.73px] top-[0.64px] h-[10.18px] text-center text-[7px] font-semibold leading-[10.18px] text-text-on-action">
              معسكر
            </p>
          </div>
          <div className="absolute left-[35.64px] w-[15.27px] top-[38.82px] h-[15.27px] bg-surface-brand-soft rounded-full outline-[0.95px] outline-solid -outline-offset-[0.95px] outline-art-light-violet" />
          <Art name="award-9" className="absolute left-[38.82px] top-[42px] text-text-action" />
        </div>
      </div>
    </Screen>
  );
}
