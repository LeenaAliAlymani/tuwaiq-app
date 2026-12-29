/** 65-iOS-HomeWidget-SmallMedium — Figma 171:4186 */
import { Art, MountainProgress, Screen, Symbol, img } from '../ui';

export default function Screen65IosHomewidgetSmallmedium() {
  return (
    <Screen name="65-ios-homewidget-smallmedium" minHeight={397} size="device" className="bg-surface-brand-strong">
      <div className="absolute inset-x-0 inset-y-0 flex flex-col items-center overflow-hidden" dir="ltr">
        <div
          className="absolute inset-x-0 inset-y-0 bleed-media"
          style={{ background: `url(${img('ios-wallpaper')}) center / cover no-repeat` }}
        />
        <div className="relative w-full min-h-[60.61px] shrink-0 flex justify-center items-center pt-[2.93px] pr-[7.82px] pl-[7.82px]">
          <div className="relative flex-1 min-w-0 h-[12.71px] flex justify-center items-center">
            <p className="shrink-0 text-center whitespace-nowrap font-system text-[17.27px] font-semibold leading-[21.51px] text-[#ffffff]">
              9:41
            </p>
          </div>
          <div className="relative shrink-0 self-stretch flex gap-[9.78px] items-start pt-[10.75px]">
            <div className="relative w-[92.87px] shrink-0 h-[35.85px] bg-[#000000] rounded-full" />
          </div>
          <Art name="levels" className="relative flex-1 min-w-0 text-[#ffffff]" />
        </div>
        <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16.94px] items-start pt-[421.35px] pr-[29.33px] pl-[29.33px]">
          <div className="relative w-full shrink-0 flex justify-between items-start">
            <div className="relative w-[62.57px] shrink-0 flex flex-col gap-[4.89px] items-center">
              <div
                className="relative w-[62.57px] h-[62.57px] shrink-0 overflow-hidden"
                style={{ background: `url(${img('app-facetime')}) center / cover no-repeat` }}
              />
              <div className="relative w-[62.57px] h-[13.69px] shrink-0">
                <p className="absolute left-[-8.8px] w-[80.16px] top-[0px] bottom-[0px] text-center truncate font-system text-[11.73px] font-medium text-[#ffffff]">
                  FaceTime
                </p>
              </div>
            </div>
            <div className="relative w-[62.57px] shrink-0 flex flex-col gap-[4.89px] items-center">
              <div
                className="relative w-[62.57px] h-[62.57px] shrink-0 overflow-hidden"
                style={{ background: `url(${img('app-calendar')}) center / cover no-repeat` }}
              />
              <div className="relative w-[62.57px] h-[13.69px] shrink-0">
                <p className="absolute left-[-8.8px] w-[80.16px] top-[0px] bottom-[0px] text-center truncate font-system text-[11.73px] font-medium text-[#ffffff]">
                  Calendar
                </p>
              </div>
            </div>
            <div className="relative w-[62.57px] shrink-0 flex flex-col gap-[4.89px] items-center">
              <div
                className="relative w-[62.57px] h-[62.57px] shrink-0 overflow-hidden"
                style={{ background: `url(${img('app-photos')}) center / cover no-repeat` }}
              />
              <div className="relative w-[62.57px] h-[13.69px] shrink-0">
                <p className="absolute left-[-8.8px] w-[80.16px] top-[0px] bottom-[0px] text-center truncate font-system text-[11.73px] font-medium text-[#ffffff]">
                  Photos
                </p>
              </div>
            </div>
            <div className="relative w-[62.57px] shrink-0 flex flex-col gap-[4.89px] items-center">
              <div
                className="relative w-[62.57px] h-[62.57px] shrink-0 overflow-hidden"
                style={{ background: `url(${img('app-camera')}) center / cover no-repeat` }}
              />
              <div className="relative w-[62.57px] h-[13.69px] shrink-0">
                <p className="absolute left-[-8.8px] w-[80.16px] top-[0px] bottom-[0px] text-center truncate font-system text-[11.73px] font-medium text-[#ffffff]">
                  Camera
                </p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex justify-between items-start">
            <div className="relative w-[62.57px] shrink-0 flex flex-col gap-[4.89px] items-center">
              <div
                className="relative w-[62.57px] h-[62.57px] shrink-0 overflow-hidden"
                style={{ background: `url(${img('app-mail')}) center / cover no-repeat` }}
              />
              <div className="relative w-[62.57px] h-[13.69px] shrink-0">
                <p className="absolute left-[-8.8px] w-[80.16px] top-[0px] bottom-[0px] text-center truncate font-system text-[11.73px] font-medium text-[#ffffff]">
                  Mail
                </p>
              </div>
            </div>
            <div className="relative w-[62.57px] shrink-0 flex flex-col gap-[4.89px] items-center">
              <div
                className="relative w-[62.57px] h-[62.57px] shrink-0 overflow-hidden"
                style={{ background: `url(${img('app-clock')}) center / cover no-repeat` }}
              />
              <div className="relative w-[62.57px] h-[13.69px] shrink-0">
                <p className="absolute left-[-8.8px] w-[80.16px] top-[0px] bottom-[0px] text-center truncate font-system text-[11.73px] font-medium text-[#ffffff]">
                  Clock
                </p>
              </div>
            </div>
            <div className="relative w-[62.57px] shrink-0 flex flex-col gap-[4.89px] items-center">
              <div
                className="relative w-[62.57px] h-[62.57px] shrink-0 overflow-hidden"
                style={{ background: `url(${img('app-reminders')}) center / cover no-repeat` }}
              />
              <div className="relative w-[62.57px] h-[13.69px] shrink-0">
                <p className="absolute left-[-8.8px] w-[80.16px] top-[0px] bottom-[0px] text-center truncate font-system text-[11.73px] font-medium text-[#ffffff]">
                  Reminders
                </p>
              </div>
            </div>
            <div className="relative w-[62.57px] shrink-0 flex flex-col gap-[4.89px] items-center">
              <div
                className="relative w-[62.57px] h-[62.57px] shrink-0 overflow-hidden"
                style={{ background: `url(${img('app-maps')}) center / cover no-repeat` }}
              />
              <div className="relative w-[62.57px] h-[13.69px] shrink-0">
                <p className="absolute left-[-8.8px] w-[80.16px] top-[0px] bottom-[0px] text-center truncate font-system text-[11.73px] font-medium text-[#ffffff]">
                  Maps
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative h-[29.33px] shrink-0 flex gap-[1.96px] items-start pt-[6.84px] pb-[6.84px] pr-[11.73px] pl-[11.73px] rounded-full overflow-hidden">
          <div className="absolute left-[0px] w-[75px] top-[0px] bottom-[0.33px]">
            <div
              className="absolute left-[0px] w-[75px] top-[0px] bottom-[0px] bg-[#99999954] rounded-full backdrop-blur-[12px] overflow-hidden"
              style={{ boxShadow: '0px 7.820895671844482px 14.66px 0px #00000005' }}
            />
          </div>
          <span className="shrink-0 grid place-items-center text-[#ffffff]">
            <Symbol name="search" size={12.14} />
          </span>
          <p className="shrink-0 relative text-center whitespace-nowrap font-system text-[11.24px] font-semibold leading-[15.64px] text-[#ffffff]">
            Search
          </p>
        </div>
        <div className="relative w-full shrink-0 flex justify-center items-center pt-[19.55px] pb-[16.62px] pr-[16.62px] pl-[16.62px]">
          <div className="relative flex-1 min-w-0 flex justify-between items-center pt-[19.55px] pb-[18.57px] pr-[18.57px] pl-[18.57px]">
            <div className="absolute inset-x-0 top-[0px] bottom-[-0.31px]">
              <div
                className="absolute inset-x-0 top-[0px] bottom-[0px] bg-[#99999954] rounded-[37.15px] backdrop-blur-[12px] overflow-hidden"
                style={{ boxShadow: '0px 7.820895671844482px 14.66px 0px #00000005' }}
              />
            </div>
            <div className="relative w-[62.57px] shrink-0 h-[62.57px] flex flex-col gap-[4.89px] items-center">
              <div
                className="relative w-[62.57px] h-[62.57px] shrink-0 overflow-hidden"
                style={{ background: `url(${img('app-phone')}) center / cover no-repeat` }}
              />
            </div>
            <div className="relative w-[62.57px] shrink-0 h-[62.57px] flex flex-col gap-[4.89px] items-center">
              <div
                className="relative w-[62.57px] h-[62.57px] shrink-0 overflow-hidden"
                style={{ background: `url(${img('app-safari')}) center / cover no-repeat` }}
              />
            </div>
            <div className="relative w-[62.57px] shrink-0 h-[62.57px] flex flex-col gap-[4.89px] items-center">
              <div
                className="relative w-[62.57px] h-[62.57px] shrink-0 overflow-hidden"
                style={{ background: `url(${img('app-messages')}) center / cover no-repeat` }}
              />
            </div>
            <div className="relative w-[62.57px] shrink-0 h-[62.57px] flex flex-col gap-[4.89px] items-center">
              <div
                className="relative w-[62.57px] h-[62.57px] shrink-0 overflow-hidden"
                style={{ background: `url(${img('app-music')}) center / cover no-repeat` }}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[25px] right-[25px] top-[calc(88px+var(--dt))] min-h-[167px] flex flex-col justify-between items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[22px]">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
              معسكر تصميم تجربة المستخدم
            </p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">أنجزت 80%، باقي 11 يومًا</p>
          </div>
          <Art name="mountain-24" className="relative text-icon-default" />
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">80%</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">الإنجاز</p>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">9:00 ص</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">القاعة 3</p>
          </div>
          <MountainProgress className="relative w-[145px] shrink-0 h-[64px]" percent={80} size="small" />
        </div>
      </div>
      <div className="absolute left-[25px] w-[158px] top-[calc(278px+var(--dt))] min-h-[158px] flex flex-col gap-[8px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[22px]">
        <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center">
          <Art name="mountain-20" className="relative text-icon-default" />
          <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">معسكري</p>
        </div>
        <p className="w-full shrink-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">80%</p>
        <MountainProgress className="relative w-[126px] h-[55.61px] shrink-0" percent={80} size="small" />
      </div>
      <div className="absolute right-[32.43px] w-[62.57px] top-[calc(280px+var(--dt))] flex flex-col gap-[4.89px] items-center">
        <div
          className="relative w-[62.57px] h-[62.57px] shrink-0 overflow-hidden"
          style={{ background: `url(${img('app-appstore')}) center / cover no-repeat` }}
        />
        <div className="relative w-[62.57px] h-[13.69px] shrink-0">
          <p className="absolute left-[-8.8px] w-[80.16px] top-[0px] bottom-[0px] text-center truncate font-system text-[11.73px] font-medium text-[#ffffff]">
            App Store
          </p>
        </div>
      </div>
      <Art name="logo-mark-63" className="absolute right-[123px] top-[calc(280px+var(--dt))]" />
      <p className="absolute right-[114.5px] w-[80px] top-[calc(348px+var(--dt))] h-[16px] text-center font-system text-[12px] font-medium text-[#ffffff]">
        Tuwaiq
      </p>
    </Screen>
  );
}
